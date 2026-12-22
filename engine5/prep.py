"""img/*.png -> web/a/*.png editorial cut-outs: matte (isnet) -> scissor contour -> B/W halftone photo -> white sticker rim; + *_s.png silhouette for shadows.
prep.json: {name:{cut:[x0,y0,x1,y1] fractions kept, color:bool, H:px, rim:px}}"""
import json,os,sys,numpy as np,cv2
from PIL import Image
from rembg import new_session,remove
C=json.load(open('prep.json')); os.makedirs('web/a',exist_ok=True); S=None
def half(gray,p=5,ang=45):
    h,w=gray.shape; yy,xx=np.mgrid[0:h,0:w].astype(np.float32); a=np.deg2rad(ang)
    u=(xx*np.cos(a)+yy*np.sin(a))*np.pi/p; v=(-xx*np.sin(a)+yy*np.cos(a))*np.pi/p
    s=(np.cos(u)*np.cos(v)+1)/2; return np.clip((gray-(1-s))*4+.5,0,1)
only=set(sys.argv[1:])
for n,c in C.items():
    f=f'img/{n}.png'
    if not os.path.exists(f) or (only and n not in only) or (not only and os.path.exists(f'web/a/{n}.png')): continue
    im=Image.open(f).convert('RGB')
    if c.get('full'): im.save(f'web/a/{n}.jpg',quality=92); g=np.asarray(im.convert('L'),np.float32)/255; g=np.clip((g-.04)*1.25,0,1); Image.fromarray((np.clip(.7*g+.3*half(g),0,1)*255).astype('uint8')).save(f'web/a/{n}.png'); continue
    S=S or new_session('isnet-general-use')
    m=np.asarray(remove(im,session=S,only_mask=True),np.float32)/255
    H,W=m.shape; x0,y0,x1,y1=c.get('cut',[0,0,1,1]); k=np.zeros_like(m); k[int(y0*H):int(y1*H),int(x0*W):int(x1*W)]=1; m*=k
    sc=c.get('H',1100)/H; rgb=cv2.resize(np.asarray(im),None,fx=sc,fy=sc,interpolation=cv2.INTER_CUBIC); m=cv2.resize(m,None,fx=sc,fy=sc,interpolation=cv2.INTER_CUBIC)
    P=40; rgb=cv2.copyMakeBorder(rgb,P,P,P,P,cv2.BORDER_REPLICATE); m=np.clip(cv2.copyMakeBorder(m,P,P,P,P,cv2.BORDER_CONSTANT,value=0),0,1)
    b=(m>.5).astype('uint8'); r=c.get('rim',9)
    num,lab,st,_=cv2.connectedComponentsWithStats(b); big=st[1:,4].max() if num>1 else 0
    for i in range(1,num):
        if st[i,4]<big*c.get('keep',.02): b[lab==i]=0
    m*=cv2.dilate(b,np.ones((5,5)))
    d=cv2.dilate(b,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)))
    cs,_=cv2.findContours(d,cv2.RETR_EXTERNAL if c.get('solid',True) else cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); rim=np.zeros((*b.shape,),'uint8')
    cv2.fillPoly(rim,[cv2.approxPolyDP(q,c.get('eps',3.2),True) for q in cs],255,lineType=cv2.LINE_AA)
    rgbf=rgb.astype(np.float32)/255
    if c.get('color'): out=np.clip((rgbf-.5)*1.12+.5,0,1)
    else:
        g=cv2.cvtColor(rgb,cv2.COLOR_RGB2GRAY).astype(np.float32)/255; v=g[b>0]; lo,hi=np.percentile(v,[1,98.5]); g=np.clip((g-lo)/(hi-lo+1e-6),0,1)
        g=cv2.addWeighted(g,1.5,cv2.GaussianBlur(g,(0,0),3),-.5,0); g=np.clip(g,0,1)**.92; g=.04+.92*np.clip(.66*g+.34*half(np.clip(g,0.04,.96)),0,1); out=np.repeat(g[...,None],3,2)
    paper=np.full_like(out,.965); a=m[...,None]; col=out*a+paper*(1-a); al=np.maximum(rim,(m*255).astype('uint8'))
    ys,xs=np.nonzero(al>8); Y0,Y1,X0,X1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    A=np.dstack([(col*255).astype('uint8'),al])[Y0:Y1,X0:X1]; Image.fromarray(A).save(f'web/a/{n}.png')
    s=np.zeros_like(A); s[...,3]=cv2.GaussianBlur(al[Y0:Y1,X0:X1],(0,0),4); Image.fromarray(s).save(f'web/a/{n}_s.png')
    print(n,A.shape[1],A.shape[0],'crop',X0-P,Y0-P,'scale',round(sc,3))

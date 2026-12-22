import numpy as np,cv2
rng=np.random.default_rng(3); W,H=1180,2020
n=sum(cv2.resize(rng.standard_normal((H//s+2,W//s+2)).astype('f4'),(W,H),interpolation=cv2.INTER_CUBIC)*a for s,a in [(1,.012),(3,.012),(40,.01),(260,.012)])
fib=np.zeros((H,W),'f4')
for i in range(900):
    x,y=int(rng.integers(0,W)),int(rng.integers(0,H));a=rng.uniform(0,6.3);l=rng.uniform(10,40); cv2.line(fib,(x,y),(int(x+l*np.cos(a)),int(y+l*np.sin(a))),float(rng.uniform(-.05,.03)),1,cv2.LINE_AA)
fold=np.zeros((H,W),'f4')
for y in (H//3,2*H//3): yy=np.arange(H)-y; fold+=(-.05*np.exp(-(yy/3.)**2)+.03*np.exp(-((yy-8)/9.)**2))[:,None]
xx=np.arange(W)-W//2; fold+=(-.05*np.exp(-(xx/3.)**2)+.03*np.exp(-((xx-8)/9.)**2))[None]
t=np.clip(.955+n+fib+fold*.8,0,1); cv2.imwrite('web/a/paper.jpg',(t*255).astype('u1'),[1,90])
yy,xx=np.mgrid[0:1920,0:1080].astype('f4'); p=13; u=(xx+yy)*np.pi/(p*1.414); v=(yy-xx)*np.pi/(p*1.414); s=(np.cos(u)*np.cos(v)+1)/2
g=np.clip((yy-900)/1020,0,1)*.62; a=np.clip((g-(1-s))*6,0,1); im=np.zeros((1920,1080,4),'u1'); im[...,3]=(a*255); cv2.imwrite('web/a/dots.png',im)

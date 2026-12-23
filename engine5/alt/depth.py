import glob,os,numpy as np,cv2,torch
from PIL import Image
from transformers import pipeline
p=pipeline('depth-estimation',model='depth-anything/Depth-Anything-V2-Small-hf')
for f in sorted(glob.glob('img/*.png')):
    n=os.path.basename(f)[:-4]; im=Image.open(f).convert('RGB')
    if os.path.exists(f'web/a/{n}_d.png'): continue
    d=np.asarray(p(im)['depth'],np.float32); d=(d-d.min())/(d.max()-d.min()+1e-6); d=cv2.GaussianBlur(cv2.dilate(d,np.ones((9,9))),(0,0),5); cv2.imwrite(f'web/a/{n}_d.png',(d*255).astype('u1'))
    a=cv2.cvtColor(np.asarray(im),cv2.COLOR_RGB2BGR); a=cv2.resize(a,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_LANCZOS4); b=cv2.GaussianBlur(a,(0,0),2.2); a=cv2.addWeighted(a,1.45,b,-.45,0); cv2.imwrite(f'web/a/{n}.jpg',a,[1,93]); print(n)

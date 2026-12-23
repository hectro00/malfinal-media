import glob,sys
from PIL import Image
d=sys.argv[1];n=int(sys.argv[2]) if len(sys.argv)>2 else 7
f=sorted(glob.glob(d+'/*.jpg'));w,h=300,533;S=Image.new('RGB',(w*n,h*((len(f)+n-1)//n)))
for i,p in enumerate(f):S.paste(Image.open(p).resize((w,h)),((i%n)*w,(i//n)*h))
S.save(d+'.jpg',quality=88)

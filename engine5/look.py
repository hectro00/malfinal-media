import sys
from PIL import Image
ns=sys.argv[2:]; W=0; ims=[]
for n in ns:
    i=Image.open(f'web/a/{n}.png').convert('RGBA'); i=i.resize((int(i.width*600/i.height),600)); ims.append(i); W+=i.width+20
o=Image.new('RGB',(W,600),(230,60,40)); x=0
for i in ims: o.paste(i,(x,0),i); x+=i.width+20
o.save(sys.argv[1])

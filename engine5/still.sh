F=$(python3 -c "import sys;print(','.join(str(int(float(x)*30)) for x in sys.argv[1:]))" "$@"); rm -rf st; node render.mjs st $F 540 8811 2>&1 | grep -E "ERR|noword|missing"; python3 - <<'P'
import glob
from PIL import Image
f=sorted(glob.glob('st/*.jpg'));w,h=300,533;S=Image.new('RGB',(w*7,h*((len(f)+6)//7)))
for i,p in enumerate(f):S.paste(Image.open(p).resize((w,h)),((i%7)*w,(i//7)*h))
S.save('s.jpg',quality=88)
P

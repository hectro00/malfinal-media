# run inside work/NNN after prep.py: lists every texture for the page loader
python3 -c "import os,json;json.dump(sorted(f for f in os.listdir('web/a') if f.endswith(('.png','.jpg'))),open('web/assets.json','w'))"

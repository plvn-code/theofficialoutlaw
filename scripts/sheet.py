"""Contact sheet of all images in a dir, 8 per row, labelled with filename stem. usage: sheet.py <dir> <out_prefix>"""
import os, sys
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
W, H, COLS, PER = 180, 240, 8, 40
files = sorted(f for f in os.listdir(d) if f.endswith('.jpg'))
order = [l.split('\t')[0] for l in open(os.path.join(d, 'list.tsv'))]
files = [f for f in order if f in files]
for k in range(0, len(files), PER):
    chunk = files[k:k+PER]; rows = (len(chunk)+COLS-1)//COLS
    S = Image.new('RGB', (COLS*W, rows*(H+16)), 'white'); dr = ImageDraw.Draw(S)
    for i, f in enumerate(chunk):
        x, y = (i % COLS)*W, (i//COLS)*(H+16)
        im = Image.open(os.path.join(d, f)).convert('RGB'); im.thumbnail((W-4, H))
        S.paste(im, (x+(W-im.width)//2, y))
        dr.text((x+3, y+H+2), f[:-4], fill='black')
    S.save(f'{out}_{k//PER:02d}.jpg', quality=80)
print(len(files))

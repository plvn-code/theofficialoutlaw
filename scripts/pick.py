"""Labelled sheet (label on top) of given files. usage: pick.py out.jpg f1 f2 ... (stems in ~/Desktop/_raw_outlaw)"""
import os, sys
from PIL import Image, ImageDraw
D = os.path.expanduser('~/Desktop/_raw_outlaw'); W, H, COLS = 300, 380, 5
out, fs = sys.argv[1], sys.argv[2:]
rows = (len(fs)+COLS-1)//COLS
S = Image.new('RGB', (COLS*W, rows*(H+22)), 'white'); dr = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    x, y = (i % COLS)*W, (i//COLS)*(H+22)
    dr.rectangle([x, y, x+W, y+20], fill='yellow'); dr.text((x+4, y+4), f, fill='black')
    im = Image.open(f'{D}/{f}.jpg').convert('RGB'); im.thumbnail((W-6, H))
    S.paste(im, (x+(W-im.width)//2, y+22))
S.save(out, quality=82)

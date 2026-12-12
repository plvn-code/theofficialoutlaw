import sys
from PIL import Image
f, n, step, w = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
im = Image.open(f); i = 0
for y in range(0, im.height, step):
    c = im.crop((0, y, im.width, min(im.height, y + step)))
    if im.width > w: c = c.resize((w, int(c.height * w / im.width)))
    c.save(f'/tmp/{n}{i}.png'); i += 1
print(i)

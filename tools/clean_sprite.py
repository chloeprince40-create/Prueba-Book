import sys
from collections import deque
from PIL import Image, ImageFilter

def clean(path):
    im = Image.open(path).convert('RGBA')
    w, h = im.size
    a = im.getchannel('A')
    px = a.load()
    seen = bytearray(w * h)
    best = []
    for y0 in range(h):
        for x0 in range(w):
            i0 = y0 * w + x0
            if seen[i0] or px[x0, y0] < 128:
                continue
            q = deque([(x0, y0)])
            seen[i0] = 1
            comp = []
            while q:
                x, y = q.pop()
                comp.append((x, y))
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        j = ny * w + nx
                        if not seen[j] and px[nx, ny] >= 128:
                            seen[j] = 1
                            q.append((nx, ny))
            if len(comp) > len(best):
                best = comp
    keep = Image.new('L', (w, h), 0)
    kp = keep.load()
    for x, y in best:
        kp[x, y] = 255
    keep = keep.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.5))
    im.putalpha(keep)
    bbox = (min(p[0] for p in best), min(p[1] for p in best),
            max(p[0] for p in best) + 1, max(p[1] for p in best) + 1)
    if bbox:
        im = im.crop(bbox)
    W, H = 880, 1184
    sc = min((W - 20) / im.width, (H - 10) / im.height)
    im = im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc))), Image.LANCZOS)
    out = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    out.alpha_composite(im, ((W - im.width) // 2, H - im.height - 5))
    out.save(path, 'PNG', optimize=True)
    print(path, len(best))

for p in sys.argv[1:]:
    clean(p)

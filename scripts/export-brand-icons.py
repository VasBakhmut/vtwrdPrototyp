"""Export the approved linear VT monogram at browser and listing sizes."""
from pathlib import Path
from PIL import Image, ImageDraw
public = Path(__file__).resolve().parents[1] / 'public'
scale = 4
canvas = Image.new('RGB', (512*scale, 512*scale), '#3f453a')
draw = ImageDraw.Draw(canvas)
for points in [[(105,122),(207,374),(307,122)],[(194,122),(414,122)],[(317,122),(317,422)]]:
    draw.line([(x*scale,y*scale) for x,y in points], fill='#f3f2ef', width=18*scale)
for name, size in [('brand/vt-logo-512.png',512),('brand/vt-logo-1024.png',1024),('favicon-96.png',96),('apple-touch-icon.png',180),('icon-192.png',192)]:
    canvas.resize((size,size), Image.Resampling.LANCZOS).save(public/name)
canvas.resize((256,256),Image.Resampling.LANCZOS).save(public/'favicon.ico', sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])
print('Exported PNG sizes 96/180/192/512/1024 and multi-size ICO.')

"""Build the paint map for the built-in Ioniq 5 image.

Output: an opaque RGB image the size of the car picture.
  R : smoothed brightness of the paint (the shading the card re-applies)
  G : how much of each pixel is body paint (0 = keep the original pixel)
Opaque on purpose: browsers premultiply alpha, which would blur R where the mask is faint.

    pip install opencv-python-headless pillow numpy
    python3 scripts/paintmap.py assets/ioniq5.webp assets/ioniq5-paint.webp

The mask thresholds and the wheel/lamp cut-outs below are tuned to assets/ioniq5.webp.
"""
import sys
import cv2
import numpy as np
from PIL import Image

im = np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32)
r, g, b, a = [im[..., i] for i in range(4)]
L = (r + g + b) / 3
tint = b - r


def ss(x, e0, e1):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


w = ss(L, 135, 170) * np.maximum(ss(tint, 7, 15), ss(L, 212, 232)) * (a / 255)
h, wd = L.shape
yy, xx = np.mgrid[0:h, 0:wd]
for cx, cy, rad in [(165, 262, 92), (830, 262, 92)]:
    w[(xx - cx) ** 2 + (yy - cy) ** 2 < rad ** 2] = 0
w[(xx > 918) & (yy > 161) & (yy < 189)] = 0   # headlight
w[(xx < 64) & (yy > 124) & (yy < 162)] = 0     # tail light
w[(r - b) > 35] = 0                             # anything red
w = cv2.medianBlur((w * 255).astype(np.uint8), 3)
w = cv2.GaussianBlur(w, (0, 0), 0.6)

luma = (0.299 * r + 0.587 * g + 0.114 * b).astype(np.uint8)
# edge-preserving smoothing: removes compression grain, keeps panel creases
shade = cv2.bilateralFilter(luma, 9, 18, 5)
shade = cv2.bilateralFilter(shade, 9, 14, 5)

shade = np.where(cv2.dilate(w, np.ones((5, 5), np.uint8)) > 0, shade, 0)  # unused outside the paint; compresses better
out = np.dstack([shade, w, np.zeros_like(w)]).astype(np.uint8)
Image.fromarray(out, 'RGB').save(sys.argv[2], 'WEBP', lossless=True, quality=100, method=6)
print('paint map', sys.argv[2])

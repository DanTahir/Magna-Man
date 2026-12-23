"""Pack the weathered-metal maps used on the city structures.

Sources (CC0, polyhaven.com): metal_plate_02, rusty_metal_02. Usage:
    python art/textures.py <folder with the 1k jpgs>
R is paint and wear relative to the mean, G is roughness, B is a rust mask.
"""
import sys
import cv2
import numpy as np

src = sys.argv[1].rstrip('/') + '/'
diff = cv2.imread(src + 'metal_plate_02_diff.jpg').astype(np.float32)
arm = cv2.imread(src + 'metal_plate_02_arm.jpg')
rust = cv2.imread(src + 'rusty_metal_02_diff.jpg').astype(np.float32)
luma = diff @ np.float32([0.11, 0.59, 0.3])
wear = np.clip(luma / luma.mean() * 118, 0, 255)
mask = np.clip((rust[..., 2] - rust[..., 0] - 18) * 2.1, 0, 255)
packed = np.dstack([mask, arm[..., 1], wear]).astype(np.uint8)
cv2.imwrite('public/textures/plate_wear_1k.jpg', packed, [cv2.IMWRITE_JPEG_QUALITY, 86])
normal = cv2.imread(src + 'metal_plate_02_nor_gl.jpg')
cv2.imwrite('public/textures/plate_nor_gl_1k.jpg', normal, [cv2.IMWRITE_JPEG_QUALITY, 88])

import cv2,glob,numpy as np
fs=sorted(glob.glob('st_*.jpg'));im=[cv2.resize(cv2.imread(f),(300,533),interpolation=cv2.INTER_AREA) for f in fs]
while len(im)%8:im.append(im[0]*0)
cv2.imwrite('sheet.jpg',np.vstack([np.hstack(im[k:k+8]) for k in range(0,len(im),8)]))

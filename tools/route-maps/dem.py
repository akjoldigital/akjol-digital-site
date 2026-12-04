import math, os, io, urllib.request, numpy as np
from PIL import Image
T=os.path.join(os.path.dirname(__file__),'tiles')
def lonlat2px(lon,lat,z):
    n=256*2**z; x=(lon+180)/360*n
    y=(1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n
    return x,y
def px2lonlat(x,y,z):
    n=256*2**z; lon=x/n*360-180
    lat=math.degrees(math.atan(math.sinh(math.pi*(1-2*y/n)))); return lon,lat
def tile(z,x,y):
    p=f'{T}/{z}_{x}_{y}.png'
    if not os.path.exists(p):
        u=f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
        open(p,'wb').write(urllib.request.urlopen(u,timeout=30).read())
    a=np.asarray(Image.open(p).convert('RGB')).astype(np.float64)
    return a[...,0]*256+a[...,1]+a[...,2]/256-32768
def grid(w,s,e,n,z):
    x0,y0=lonlat2px(w,n,z); x1,y1=lonlat2px(e,s,z)
    tx0,ty0,tx1,ty1=int(x0//256),int(y0//256),int(x1//256),int(y1//256)
    big=np.zeros(((ty1-ty0+1)*256,(tx1-tx0+1)*256))
    for ty in range(ty0,ty1+1):
        for tx in range(tx0,tx1+1):
            big[(ty-ty0)*256:(ty-ty0+1)*256,(tx-tx0)*256:(tx-tx0+1)*256]=tile(z,tx,ty)
    ox,oy=tx0*256,ty0*256
    sub=big[int(y0-oy):int(y1-oy),int(x0-ox):int(x1-ox)]
    return sub,(int(x0),int(y0))  # origin in global px

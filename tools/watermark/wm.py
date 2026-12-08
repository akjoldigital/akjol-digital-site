import sys,os,glob
from PIL import Image,ImageFilter,ImageDraw,ImageFont
src,dst=sys.argv[1],sys.argv[2]; os.makedirs(dst,exist_ok=True)
logo=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'logo-white.png')); logo=logo.crop(logo.getbbox())
font_path='/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
def mark(w):
    # logo + letter-spaced DEMO underneath, white on transparent
    lw=int(w); lh=int(logo.height*lw/logo.width)
    L=logo.resize((lw,lh),Image.LANCZOS)
    fs=max(12,int(lh*0.40)); f=ImageFont.truetype(font_path,fs)
    txt='D E M O'; tw=f.getbbox(txt)[2]
    gap=int(lh*0.04); H=lh+gap+fs+int(fs*0.3)
    m=Image.new('RGBA',(lw,H),(0,0,0,0)); m.alpha_composite(L,(0,0))
    ImageDraw.Draw(m).text(((lw-tw)//2,lh+gap),txt,font=f,fill=(255,255,255,255))
    return m
for p in sorted(glob.glob(os.path.join(src,'*.jpg'))):
    im=Image.open(p).convert('RGB')
    s=min(1.0,1600/max(im.size))
    if 'hero' in os.path.basename(p): s=min(1.0,1920/max(im.size))
    if s<1: im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    W,H=im.size
    mw=int(min(W*0.5,min(W,H)*0.62))  # big, but still whole when the site crops to square or 4:5
    m=mark(mw); a=m.split()[3]
    x=(W-m.width)//2; y=(H-m.height)//2
    # soft dark shadow so it reads on light skies, then semi-transparent white
    sh=Image.new('RGBA',m.size,(0,0,0,0)); sh.putalpha(a.point(lambda v:int(v*0.45)))
    pad=40; shc=Image.new('RGBA',(m.width+2*pad,m.height+2*pad),(0,0,0,0)); shc.alpha_composite(sh,(pad,pad))
    shc=shc.filter(ImageFilter.GaussianBlur(max(2,mw//120)))
    base=im.convert('RGBA'); base.alpha_composite(shc,(x-pad,y-pad+max(1,mw//300)))
    wm=m.copy(); wm.putalpha(a.point(lambda v:int(v*0.55)))
    base.alpha_composite(wm,(x,y))
    base.convert('RGB').save(os.path.join(dst,os.path.basename(p)),'JPEG',quality=85,optimize=True,progressive=True)
print('done')

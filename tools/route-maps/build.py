import sys, json, math, dem, numpy as np
from PIL import Image
from scipy import ndimage as nd
from skimage import measure, graph, morphology

def chaikin(pts, it=2):
    for _ in range(it):
        if len(pts) < 3: break
        p = np.asarray(pts); q = 0.75*p[:-1]+0.25*p[1:]; r = 0.25*p[:-1]+0.75*p[1:]
        mid = np.empty((len(q)*2, 2)); mid[0::2] = q; mid[1::2] = r
        pts = np.vstack([p[:1], mid, p[-1:]])
    return np.asarray(pts)

def pathstr(pts, closed=False, nd_=1):
    f = lambda v: (('%.'+str(nd_)+'f') % v).rstrip('0').rstrip('.')
    s = 'M' + ' '.join(f(x)+','+f(y) for x, y in pts)
    return s + ('Z' if closed else '')

def build(spec, outdir):
    W, S, E, N = spec['bbox']; z = spec['zoom']
    g, o = dem.grid(W, S, E, N, z)
    g = nd.median_filter(g, 3)
    H0, W0 = g.shape
    OW = 1000.0; sc = OW / W0; OH = round(H0*sc)
    lat0 = (S+N)/2
    pxm = 156543.03392*math.cos(math.radians(lat0))/2**z  # metres per DEM px
    def ll(lon, lat):
        x, y = dem.lonlat2px(lon, lat, z); return x-o[0], y-o[1]
    # ---------- relief (hillshade masks) ----------
    own = 'base' not in spec
    gs = nd.gaussian_filter(g, 1.0)
    gy, gx = np.gradient(gs, pxm)
    slope = np.arctan(np.hypot(gx, gy)*1.6)
    asp = np.arctan2(-gx, gy)
    az, alt = math.radians(315), math.radians(42)
    hs = math.sin(alt)*np.cos(slope)+math.cos(alt)*np.sin(slope)*np.cos(az-asp)
    flat = math.sin(alt)
    shade = np.clip((flat-hs)/flat, 0, 1)**0.9
    light = np.clip((hs-flat)/(1-flat), 0, 1)
    RW = 1300; RH = round(H0*RW/W0)
    rs = lambda a: np.asarray(Image.fromarray((a*255).astype(np.uint8)).resize((RW, RH), Image.LANCZOS)).astype(float)/255
    sh, li = rs(shade), rs(light)
    v = np.clip(0.5 + 0.5*(li*0.85 - sh*0.95), 0, 1)
    if own: Image.fromarray((v*255).astype(np.uint8), 'L').save(f"{outdir}/{spec['id']}-relief.jpg", quality=80, optimize=True, progressive=True)
    # ---------- water ----------
    water = np.zeros_like(g, bool)
    for wl in spec.get('water', []):
        sx, sy = ll(wl['lon'], wl['lat']); lvl = wl['level']
        yy_, xx_ = np.ogrid[:H0, :W0]
        m = (g <= lvl) & ((yy_-sy)**2 + (xx_-sx)**2 <= (wl.get('km', 30)*1000/pxm)**2)
        lab, _ = nd.label(m); k = lab[int(sy), int(sx)]
        if k: water |= (lab == k)
    water = nd.binary_fill_holes(water)
    water = morphology.remove_small_objects(water, max_size=30)
    wpaths = []
    if water.any():
        ws = nd.gaussian_filter(water.astype(float), 1.2)
        pad = np.pad(ws, 1)
        for c in measure.find_contours(pad, 0.5):
            c = (c-1)[:, ::-1]*sc
            c = measure.approximate_polygon(c, 0.5)
            if len(c) > 4: wpaths.append(pathstr(c, True))
    # ---------- rivers (D8 flow accumulation) ----------
    rpaths = []
    if spec.get('rivers', True):
        f = 2 if W0 > 1300 else 1
        gg = nd.zoom(gs, 1/f, order=1) if f > 1 else gs.copy()
        wat = nd.zoom(water.astype(float), 1/f, order=0) > .5 if f > 1 else water
        seed = gg.copy(); seed[1:-1, 1:-1] = gg.max()
        filled = morphology.reconstruction(seed, gg, method='erosion')
        filled = filled + np.indices(filled.shape)[0]*1e-6  # tie-break
        h, w = filled.shape
        order = np.argsort(filled, axis=None)[::-1]
        acc = np.ones(h*w)
        offs = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
        F = filled
        best = np.full((h, w), -1); bdrop = np.zeros((h, w))
        P = np.pad(F, 1, constant_values=np.inf)
        for i, (dy, dx) in enumerate(offs):
            nb = P[1+dy:h+1+dy, 1+dx:w+1+dx]
            drop = (F-nb)/math.hypot(dy, dx)
            upd = drop > bdrop
            best[upd] = i; bdrop[upd] = drop[upd]
        down = np.full(h*w, -1)
        yy, xx = np.divmod(np.arange(h*w), w)
        b = best.ravel()
        ok = b >= 0
        dyv = np.array([o_[0] for o_ in offs]); dxv = np.array([o_[1] for o_ in offs])
        down[ok] = (yy[ok]+dyv[b[ok]])*w + (xx[ok]+dxv[b[ok]])
        for c in order:
            d = down[c]
            if d >= 0: acc[d] += acc[c]
        thr = spec.get('riverArea', 25e6) / (pxm*f)**2
        stream = (acc >= thr) & ~wat.ravel()
        up_stream = np.zeros(h*w, int)
        for c in np.nonzero(stream)[0]:
            d = down[c]
            if d >= 0 and stream[d]: up_stream[d] += 1
        heads = np.nonzero(stream & (up_stream == 0))[0]
        seen = np.zeros(h*w, bool)
        big = thr*12
        for hd in heads:
            line = []; c = hd
            while c >= 0 and stream[c]:
                line.append(c)
                if seen[c]: break
                seen[c] = True; c = down[c]
            if c >= 0 and not stream[c] and c not in line: line.append(c)
            if len(line) < 4: continue
            pts = np.array([[(l % w + .5)*f, (l//w + .5)*f] for l in line])*sc
            pts = chaikin(measure.approximate_polygon(pts, 0.4), 2)
            cls = 2 if acc[line[-1]] >= big else 1
            rpaths.append((cls, pathstr(pts)))
    # ---------- contours ----------
    iv = spec.get('interval', 100); idx = spec.get('index', 500)
    gc = nd.gaussian_filter(g, 1.6)
    paths_minor, paths_major = [], []
    for lvl in range(int(math.ceil(gc.min()/iv)*iv), int(gc.max()), iv):
        for c in measure.find_contours(gc, lvl):
            if len(c) < 12: continue
            c = c[:, ::-1]*sc
            c = measure.approximate_polygon(c, 0.5)
            if len(c) < 4: continue
            (paths_major if lvl % idx == 0 else paths_minor).append(pathstr(c))
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {OW:.0f} {OH}" width="{OW:.0f}" height="{OH}">'
           f'<path fill="none" stroke="#000" stroke-width=".8" d="{" ".join(paths_minor)}"/>'
           f'<path fill="none" stroke="#000" stroke-width="1.6" d="{" ".join(paths_major)}"/></svg>')
    if own: open(f"{outdir}/{spec['id']}-contours.svg", 'w').write(svg)
    # ---------- routes ----------
    s = np.hypot(gx, gy)
    cost = 1 + (s/spec.get('slopeK', 0.16))**2
    tpi = gs - nd.gaussian_filter(gs, 600/pxm)
    cost *= 1 + np.clip(tpi, 0, None)/spec.get('tpiK', 120)
    cost[water] = 400
    cost[nd.binary_dilation(water, iterations=2) & ~water] *= 1.0
    mcp = graph.MCP_Geometric(cost)
    legs = []
    for leg in spec['legs']:
        pts = []
        for p in leg['via']:
            x, y = ll(*p[:2]); r = int((p[2] if len(p) > 2 else 350)/pxm)
            if r > 0:
                y0, y1, x0, x1 = max(0, int(y)-r), min(H0, int(y)+r+1), max(0, int(x)-r), min(W0, int(x)+r+1)
                win = gs[y0:y1, x0:x1].copy(); win[water[y0:y1, x0:x1]] = 1e9
                yy_, xx_ = np.ogrid[y0:y1, x0:x1]; win[(yy_-y)**2+(xx_-x)**2 > r*r] = 1e9
                iy, ix = np.unravel_index(np.argmin(win), win.shape); x, y = x0+ix, y0+iy
            pts.append((x, y))
        full = []
        for a, b in zip(pts[:-1], pts[1:]):
            st = (int(round(a[1])), int(round(a[0]))); en = (int(round(b[1])), int(round(b[0])))
            costs, tb = mcp.find_costs([st], [en])
            tr = mcp.traceback(en)
            if full: tr = tr[1:]
            full += tr
        arr = np.array(full, float)  # (row,col)
        xy = arr[:, ::-1]
        xy_s = chaikin(measure.approximate_polygon(xy, 1.2), 3)
        # stats on dense resampled path
        seg = np.hypot(*np.diff(xy_s, axis=0).T)
        dist = np.concatenate([[0], np.cumsum(seg)])*pxm
        step = 30.0
        dd = np.arange(0, dist[-1], step); dd = np.append(dd, dist[-1])
        xs = np.interp(dd, dist, xy_s[:, 0]); ys = np.interp(dd, dist, xy_s[:, 1])
        ele = nd.map_coordinates(gs, [ys, xs], order=1)
        es = nd.uniform_filter1d(ele, 7)
        d_e = np.diff(es)
        up = d_e[d_e > 0].sum(); dn = -d_e[d_e < 0].sum()
        im = int(np.argmax(es))
        legs.append(dict(day=leg['day'], km=round(dist[-1]/1000, 1), up=int(round(up/10)*10), down=int(round(dn/10)*10),
                         maxEle=int(round(ele[im]/10)*10), path=pathstr(xy_s*sc),
                         hi=[round(xs[im]*sc, 1), round(ys[im]*sc, 1)], prof=(dd/1000, ele),
                         start=[round(xs[0]*sc, 1), round(ys[0]*sc, 1)], end=[round(xs[-1]*sc, 1), round(ys[-1]*sc, 1)],
                         eleStart=int(round(ele[0]/10)*10), eleEnd=int(round(ele[-1]/10)*10)))
    # profile across all legs
    prof = []; off = 0.0
    for L in legs:
        kms, ele = L.pop('prof')
        n = max(8, int(60*L['km']/max(1, sum(l['km'] for l in legs))*3))
        ii = np.linspace(0, len(kms)-1, n).astype(int)
        eles = nd.uniform_filter1d(ele, 5)
        prof.append([[round(off+kms[i], 2), int(eles[i])] for i in ii]); off += kms[-1]
    labels = []
    for lb in spec.get('labels', []):
        x, y = ll(lb['lon'], lb['lat'])
        if 'at' in lb:  # anchor to a leg end: [legIndex, 'start'|'end']
            L = legs[lb['at'][0]]; x, y = [v/sc for v in L[lb['at'][1]]]
        d = dict(lb); d.pop('lon'); d.pop('lat'); d.pop('at', None); d['x'] = round(x*sc, 1); d['y'] = round(y*sc, 1)
        if d.get('ele') == 'auto': d['ele'] = int(round(gs[int(y), int(x)]/10)*10)
        labels.append(d)
    # scale bar: nice km length ~ 18% width
    km_per_unit = pxm/sc/1000
    target = OW*0.16*km_per_unit
    nice = min([1, 2, 5, 10, 20], key=lambda v: abs(v-target))
    out = dict(id=spec['id'], w=int(OW), h=OH, base=f"assets/maps/{spec.get('base', spec['id'])}",
               water=' '.join(wpaths), rivers=[[c, p] for c, p in rpaths],
               legs=legs, profile=prof, labels=labels,
               scale=dict(km=nice, px=round(nice/km_per_unit, 1)))
    return out

if __name__ == '__main__':
    specs = json.load(open(sys.argv[1])); outdir = sys.argv[2]
    res = {}
    for sp in specs:
        if len(sys.argv) > 3 and sp['id'] not in sys.argv[3:]: continue
        r = build(sp, outdir); res[sp['id']] = r
        print(sp['id'], r['w'], r['h'], [(l['day'], l['km'], l['up'], l['down'], l['maxEle']) for l in r['legs']])
    json.dump(res, open(f'{outdir}/../geo-{"-".join(sys.argv[3:]) or "all"}.json', 'w'))

import json,sys
geo={}
for f in sys.argv[2:]: geo.update(json.load(open(f)))
for k,v in geo.items():
    open(f"{sys.argv[1]}/{k}.js",'w').write("/* Route map geometry made from SRTM terrain data (AWS Terrain Tiles). Generated file. */\n(window.AKROUTES = window.AKROUTES || {})[" + json.dumps(k) + "] = " + json.dumps(v,separators=(',',':'),ensure_ascii=False) + ";\n")

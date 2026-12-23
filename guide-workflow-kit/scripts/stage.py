# usage: stage.py <dist page dir> <out dir>  -> copies page + own assets with relative paths
import re,sys,os,shutil,json
page,S=sys.argv[1],sys.argv[2]
os.chdir('/home/user/sdar-v2/dist'); shutil.rmtree(S,ignore_errors=True); os.makedirs(S)
h=open(page+'/index.html').read()
refs=set(re.findall(r'(?<=["\'( ,;])/((?:images|_astro|fonts)/[^"\x27\s),?&]+)',h))
todo=[r for r in refs if r.endswith('.js')]
while todo:
    js=open(todo.pop()).read()
    for m in re.findall(r'["\']\./([A-Za-z0-9_.\-]+\.js)["\']',js)+[x[7:] for x in re.findall(r'["\']/?(_astro/[A-Za-z0-9_.\-]+\.js)["\']',js)]:
        p='_astro/'+m
        if p not in refs: refs.add(p); todo.append(p)
files=[]
for r in sorted(refs):
    if not os.path.exists(r): print('missing',r); continue
    out=r.replace('_astro/','astro/',1); os.makedirs(os.path.join(S,os.path.dirname(out)),exist_ok=True)
    if r.endswith('.js'):
        open(os.path.join(S,out),'w').write(re.sub(r'(["\'])/?_astro/',r'\1astro/',open(r).read()))
    else: shutil.copy(r,os.path.join(S,out))
    files.append(out)
h=re.sub(r'(?<=["\'( ,;])/((?:images|fonts)/)',r'\1',h); h=re.sub(r'(?<=["\'( ,;])/_astro/','astro/',h)
h=re.sub(r'(<title>[^<]*</title>)',r'\1<meta name="claude:search" content="Preview of an interactive appliance parts diagram guide: a photo cutaway with clickable parts, step-by-step walk-throughs, symptom chips and a six-months-without-cleaning comparison mode.">',h,1)
open(os.path.join(S,'index.html'),'w').write(h); files.append('index.html')
print(json.dumps([{'as':f,'path':os.path.join(S,f)} for f in files]))

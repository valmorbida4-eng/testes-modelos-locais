from PIL import Image,ImageDraw
import glob,json,os,sys
D=[json.load(open(p,encoding='utf8')) for p in glob.glob('[0-9]*.json')]
D.sort(key=lambda r:r['id'])
def painel(ids,m='',w=235,k=5):
 h=int(w*(844/390 if m else 760/1100))
 im=Image.new('RGB',(k*w,(h+18)*((len(ids)+k-1)//k)),'#ddd')
 for i,id in enumerate(ids):
  p=str(id)+m+'.jpg'
  x=i%k*w;y=i//k*(h+18)
  if os.path.exists(p):im.paste(Image.open(p).resize((w,h)),(x,y+18))
  ImageDraw.Draw(im).text((x,y),str(id),fill='black')
 im.save('painel'+m+'.jpg',quality=90)
ids=[r['id'] for r in D if r.get('draw') and r['id']>=int(sys.argv[1])]
print(len(D),[(r['id'],r['file'].split('/')[-1],r.get('pass'),r.get('queue'),r.get('overflow')) for r in D if r['id'] in ids])
if ids:painel(ids)
mobile=[i for i in ids if os.path.exists(str(i)+'m.jpg')]
if mobile:painel(mobile,'m',120,8)


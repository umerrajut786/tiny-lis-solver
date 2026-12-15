from bisect import*
import os
I=os.getenv('I','/input');O=os.getenv('O','/output')
for n in os.listdir(I):
 d=map(int,open(I+'/'+n).read().split());o=''
 for _ in range(next(d)):
  t=[]
  for x in[next(d)for _ in range(next(d))]:
   i=bisect_left(t,x);t[i:i+1]=[x]
  o+=str(len(t))+'\n'
 open(O+'/'+n[:-3]+'.out','w').write(o)

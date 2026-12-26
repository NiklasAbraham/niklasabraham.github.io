import re,sys
t=open(sys.argv[1]).read().split('## Refs')[0]
i=t.find(sys.argv[2]) if len(sys.argv)>2 else 0
t=re.sub(r'<?https?://[^\s>)]*>?','',t[i:]); t=re.sub(r'\[([^\]]{45})[^\]]*\]',r'[\1]',t); print(t[:int(sys.argv[3]) if len(sys.argv)>3 else 29000])

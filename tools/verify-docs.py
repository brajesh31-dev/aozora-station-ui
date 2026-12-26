#!/usr/bin/env python3
import pathlib,json,re,sys
from urllib.parse import unquote
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
m=json.loads((root/'package.json').read_text());dirs=[x for x in m['files'] if (root/x/'package.json').is_file()]
assert len(dirs)==len(set(dirs))==8
docs=[root/f for f in ['README.md','DESIGN.md','SECURITY.md','CONTRIBUTING.md','SUPPORT.md','CHANGELOG.md','CODE_OF_CONDUCT.md','.github/pull_request_template.md']]+sorted((root/'docs').glob('*.md'))+[root/d/'README.md' for d in dirs]
count=0
for f in docs:
 assert f.is_file(),f
 s=re.sub(r'(?ms)^\s*```.*?^\s*```\s*$','',f.read_text())
 for target in re.findall(r'\]\(([^)\s]+)\)',s):
  if re.match(r'^(https?://|mailto:|#)',target):continue
  p=(f.parent/unquote(target.split('#',1)[0])).resolve();assert p==root or root in p.parents,(f,target);assert p.exists(),(f,target);count+=1
for d in dirs:
 p=json.loads((root/d/'package.json').read_text()); assert p['name']=='@brajesh31-dev/aozora-'+d and p['license']=='MIT'
 assert (root/'types'/f'{d}.d.ts').is_file() and (root/'fixtures'/f'{d}.json').is_file()
print(f'Verified {len(docs)} maintained documents, {count} relative links, eight original component packages, event declarations and fixtures.')

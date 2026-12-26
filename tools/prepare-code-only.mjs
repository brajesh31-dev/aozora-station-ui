import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const [rootArg,outArg,scope,channel,sha,requested='all']=process.argv.slice(2);
assert.ok(rootArg&&outArg&&/^[0-9a-f]{40}$/.test(sha??''),'Usage: node tools/prepare-code-only.mjs SOURCE NEW_OUTPUT SCOPE npm|github SHA [all|umbrella|slug]');
assert.ok(['brajesh31','brajesh31-dev'].includes(scope));assert.ok(channel==='npm'||(channel==='github'&&scope==='brajesh31-dev'));
const root=path.resolve(rootArg),out=path.resolve(outArg);assert.ok(!fs.existsSync(out),'Output must not already exist');
const read=p=>fs.readFileSync(path.join(root,p)),json=p=>JSON.parse(read(p)),digest=(bytes,kind='sha256')=>crypto.createHash(kind).update(bytes).digest('hex');
const {version,controls,held}=json('distribution/code-only-roster.json'),original=json('package.json');
const dirs=original.files.filter(d=>fs.existsSync(path.join(root,d,'package.json')));
assert.equal(dirs.length,8);assert.equal(controls.length,8);assert.deepEqual(Object.keys(held),[]);
assert.deepEqual([...controls.map(c=>c.slug),...Object.keys(held)].sort(),[...dirs].sort());
assert.equal(new Set(controls.map(c=>c.slug)).size,8);assert.equal(version,original.version);
const license=read('LICENSE');assert.match(license.toString(),/Copyright \(c\) 2026 Brajesh Kumar/);
for(const c of controls){
 assert.match(c.slug,/^[a-z][a-z0-9-]+$/);const p=json(c.slug+'/package.json');
 assert.equal(p.name,'@brajesh31-dev/aozora-'+c.slug);assert.equal(p.version,version);assert.equal(p.license,'MIT');assert.equal(p.description,c.description);
 assert.deepEqual(read(c.slug+'/LICENSE'),license);for(const k of ['dependencies','optionalDependencies','peerDependencies'])assert.equal(Object.keys(p[k]??{}).length,0);
 assert.deepEqual(c.files.map(f=>f.path).sort(),[c.slug+'/'+c.slug+'.js',c.slug+'/'+c.slug+'.css','types/'+c.slug+'.d.ts'].sort());
 for(const f of c.files){
  const bytes=read(f.path);assert.equal(digest(bytes),f.sha256,f.path+' source changed');
  const text=bytes.toString('utf8');const inspected=text.replaceAll('http://www.w3.org/2000/svg','');assert.ok(!/(?:<image\b|data:(?:image|audio|video)|\bfetch\s*\(|https?:\/\/|\.(?:webp|svg|jpg|jpeg)|AudioContext|new Audio\s*\()/i.test(inspected)&&(!f.path.endsWith('.css')||!/url\s*\(/i.test(text)),f.path+' embeds or needs external media');
  if(f.path.endsWith('.js')){assert.ok(!/\bimport\s*(?:\(|[^;\n]*?from\s*)['"]/.test(text),f.path+' unexpected imports');}
 }
}
const registry=channel==='github'?'https://npm.pkg.github.com':'https://registry.npmjs.org';
const ids=requested==='all'?['umbrella',...controls.map(c=>c.slug)]:[requested];assert.ok(ids.every(i=>i==='umbrella'||controls.some(c=>c.slug===i)));
const packageName=slug=>'@'+scope+'/aozora-'+(slug==='umbrella'?'station-ui':slug);
fs.mkdirSync(out,{recursive:true});
function copy(source,dest,pkg){
 const stat=fs.lstatSync(path.join(root,source));assert.ok(stat.isFile()&&!stat.isSymbolicLink());
 const target=path.join(pkg,dest);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,read(source));
}
function dest(c,f,umbrella){return f.startsWith('types/')?'types/'+c.slug+'.d.ts':umbrella?f:path.basename(f);}
for(const id of ids){
 const umbrella=id==='umbrella',selected=umbrella?controls:controls.filter(c=>c.slug===id),dir=path.join(out,id),pkg=path.join(dir,'package');fs.mkdirSync(pkg,{recursive:true});
 const srcMap={};for(const c of selected)for(const f of c.files){const target=dest(c,f.path,umbrella);srcMap[target]=f.path;copy(f.path,target,pkg);}
 fs.writeFileSync(path.join(pkg,'LICENSE'),license);
 const name=packageName(id),exports={};
 for(const c of selected){const prefix=umbrella?'./'+c.slug:'.',base=umbrella?'./'+c.slug+'/':'./';exports[prefix]={types:'./types/'+c.slug+'.d.ts',import:base+c.slug+'.js',default:base+c.slug+'.js'};exports[umbrella?prefix+'/style.css':'./style.css']=base+c.slug+'.css';}
 const manifest={name,version,type:'module',description:umbrella?'Eight original Aozora Station UI code-only railway controls':selected[0].description,license:'MIT',author:'Brajesh Kumar',repository:{type:'git',url:'git+https://github.com/brajesh31-dev/aozora-station-ui.git'},homepage:'https://brajesh31-dev.github.io/aozora-station-ui/',exports,files:Object.keys(srcMap).concat(['README.md','LICENSE','NOTICE.md']),publishConfig:{registry,access:'public',tag:'preview'}};
 fs.writeFileSync(path.join(pkg,'package.json'),JSON.stringify(manifest,null,2)+'\n');
 const lines=['# '+(umbrella?'Aozora Station UI — Original Code-only Controls':selected[0].name+' — Aozora Station UI'),'','Original MIT browser JavaScript/CSS and independently authored TypeScript event detail declarations. The illustrated repository contains eight complete manga-print demos. This code-only preview contains eight eligible original runtimes. No standalone demo HTML, gallery art, audio, recorded media, fonts or third-party material is shipped. The Postcard export reads its consumer-supplied same-origin image from the documented DOM, not a bundled gallery illustration.','','[Exact source](https://github.com/brajesh31-dev/aozora-station-ui/tree/'+sha+') · [Distribution guide](https://github.com/brajesh31-dev/aozora-station-ui/blob/'+sha+'/docs/DISTRIBUTION.md) · [Live gallery](https://brajesh31-dev.github.io/aozora-station-ui/)','','## Integration','','Install only after confirming the version is actually available in the intended registry.','','```sh','npm install '+name+'@'+version,'```','','These are browser-side modules that enhance existing source-specific light DOM; they do not register custom elements or expose a reusable runtime mount function. Load the JS once after the exact documented root markup exists, import the CSS with a compatible bundler or stylesheet loader, and provide your own legally usable imagery if markup calls for illustration. They are independent single-page enhancements; duplicate fixed IDs are not supported. TypeScript exports are event-detail types only, not runtime exports. Listen for the actual bubbling CustomEvent before initialization if the initial snapshot matters. Fictional railway calculations and local export do not reserve real seats or issue real tickets.','','## Runtime entry points',''];
 for(const c of selected){const spec=umbrella?name+'/'+c.slug:name;lines.push('### '+c.name,'',c.description,'','```js','import "'+spec+'";','// In a bundler that supports CSS imports:','import "'+spec+'/style.css";','```','','Read the [existing component guide](https://github.com/brajesh31-dev/aozora-station-ui/blob/'+sha+'/'+c.slug+'/README.md), [source-specific markup](https://github.com/brajesh31-dev/aozora-station-ui/blob/'+sha+'/'+c.slug+'/index.html) and [actual event detail](https://github.com/brajesh31-dev/aozora-station-ui/blob/'+sha+'/types/'+c.slug+'.d.ts). [Standalone original demo](https://brajesh31-dev.github.io/aozora-station-ui/'+c.slug+'/).','');}
 lines.push(channel==='npm'?'Prepared for a future official staged submission only; not public npm publication.':'Intended for GitHub Packages and an exact named prerelease.','');
 fs.writeFileSync(path.join(pkg,'README.md'),lines.join('\n'));
 fs.writeFileSync(path.join(pkg,'NOTICE.md'),['# Original code-only archive','','MIT covers included original software and declared event detail types. The original gallery illustrations and demo HTML remain separately in the source repository. Neither those visual assets nor audio, external media, fonts, third-party material or reference rights are included or relicensed through this archive. This archive is not a complete gallery mirror. The Postcard demo artwork is not included; consuming markup must supply an authorized same-origin image for its actual PNG export.',''].join('\n'));
 const pack=JSON.parse(execFileSync('npm',['pack','--offline','--ignore-scripts','--json','--pack-destination',dir,'--cache',path.join(out,'.npm-cache')],{cwd:pkg,encoding:'utf8'}))[0];
 const names=[...Object.keys(srcMap),'package.json','README.md','LICENSE','NOTICE.md'].sort();assert.deepEqual(pack.files.map(f=>f.path).sort(),names);
 const archive=path.join(dir,pack.filename),archiveBytes=fs.readFileSync(archive);assert.equal(digest(archiveBytes,'sha1'),pack.shasum);
 assert.deepEqual(execFileSync('tar',['-tzf',archive],{encoding:'utf8'}).trim().split('\n').sort(),names.map(n=>'package/'+n).sort());
 const fileHashes=Object.fromEntries(names.map(n=>{const bytes=fs.readFileSync(path.join(pkg,n));assert.ok(execFileSync('tar',['-xOf',archive,'package/'+n]).equals(bytes));if(srcMap[n])assert.ok(read(srcMap[n]).equals(bytes));return[n,digest(bytes)];}));
 const evidence={sourceCommit:sha,name,version,id,scope,channel,archive:pack.filename,sha256:digest(archiveBytes),shasum:pack.shasum,integrity:pack.integrity,originalSourceFiles:srcMap,files:fileHashes,controls:selected.map(c=>c.slug)};
 for(const [file,value] of Object.entries({'evidence.json':JSON.stringify(evidence,null,2)+'\n','sha256.txt':evidence.sha256+'  '+pack.filename+'\n','pack.json':JSON.stringify(pack,null,2)+'\n'}))fs.writeFileSync(path.join(dir,file),value);
 console.log(name+'@'+version+' '+names.length+' files '+evidence.sha256);
}
if(requested==='all'){
 const consumer=path.join(out,'consumer');fs.mkdirSync(consumer);fs.writeFileSync(path.join(consumer,'package.json'),'{"private":true,"type":"module"}\n');
 const archives=ids.map(id=>{const dir=path.join(out,id);return path.join(dir,JSON.parse(fs.readFileSync(path.join(dir,'evidence.json'))).archive)});
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--cache',path.join(out,'.npm-cache'),...archives],{cwd:consumer,stdio:'pipe'});
 let checked=0;for(const c of controls)for(const id of ['umbrella',c.slug]){const p=path.join(consumer,'node_modules',packageName(id)),m=JSON.parse(fs.readFileSync(path.join(p,'package.json'))),e=m.exports[id==='umbrella'?'./'+c.slug:'.'];for(const f of c.files){const target=dest(c,f.path,id==='umbrella');assert.ok(fs.readFileSync(path.join(p,target)).equals(read(f.path)));checked++;}assert.ok(fs.statSync(path.join(p,e.import)).isFile()&&fs.statSync(path.join(p,e.types)).isFile());}
 console.log('Verified '+ids.length+' offline installations and '+checked+' installed original runtime/style/type bytes; no registry publication.');
}

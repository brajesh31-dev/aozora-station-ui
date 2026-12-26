'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.argv[2]||'.'),out=path.resolve(process.argv[3]||'_site');
assert.notEqual(root,out);assert.ok(!fs.existsSync(out),'New build directory required');
const base='https://brajesh31-dev.github.io/aozora-station-ui/';
const manifest=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
const dirs=manifest.files.filter(d=>fs.existsSync(path.join(root,d,'package.json')));
assert.equal(dirs.length,8);assert.equal(new Set(dirs).size,8);assert.ok(dirs.every(d=>/^[a-z][a-z0-9-]+$/.test(d)));
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pages=[{file:'index.html',route:'',title:'Aozora Station UI — Coastal Railway Manga',desc:'Explore eight original coastal railway manga controls for fictional seat reservations, timetables, connection planning, routes, luggage allocation, departure time, fares and postcard export.',image:'art/seaside-station-cover.webp'}];
for(const d of dirs){
 const html=read(d+'/index.html'),title=html.match(/<title>([^<]+)<\/title>/i)?.[1],p=JSON.parse(read(d+'/package.json')),image=html.match(/<img[^>]+src=["']([^"']+\.webp)["']/i)?.[1];assert.ok(title&&p.description&&image);
 assert.ok(fs.existsSync(path.join(root,d,image)));
 pages.push({file:d+'/index.html',route:d+'/',title,desc:p.description,image:d+'/'+image});
}
fs.mkdirSync(out,{recursive:true});
for(const file of manifest.files)fs.cpSync(path.join(root,file),path.join(out,file),{recursive:true});
for(const p of pages){
 const html=read(p.file),url=base+p.route,img=base+p.image;assert.ok(!/<link[^>]*rel=["']canonical["']/i.test(html));const existingDescription=/<meta[^>]*name=["']description["']/i.test(html);assert.equal(existingDescription,p.file==='index.html');
 const meta=[`<link rel="canonical" href="${url}">`,...(existingDescription?[]:[`<meta name="description" content="${esc(p.desc)}">`]),`<meta property="og:type" content="website">`,`<meta property="og:site_name" content="Aozora Station UI">`,`<meta property="og:title" content="${esc(p.title)}">`,`<meta property="og:description" content="${esc(p.desc)}">`,`<meta property="og:url" content="${url}">`,`<meta property="og:image" content="${img}">`,`<meta name="twitter:card" content="summary_large_image">`,`<meta name="twitter:title" content="${esc(p.title)}">`,`<meta name="twitter:description" content="${esc(p.desc)}">`,`<meta name="twitter:image" content="${img}">`].join('\n');
 const generated=html.replace(/<\/head>/i,meta+'\n</head>');assert.equal(generated.replace(meta+'\n',''),html);fs.writeFileSync(path.join(out,p.file),generated);
 assert.ok(generated.includes('rel="canonical" href="'+url+'"')&&generated.includes('property="og:url" content="'+url+'"'));
}
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+base+p.route+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
fs.writeFileSync(path.join(out,'404.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Aozora Station UI</title></head><body><main><h1>Page not found</h1><p><a href="/aozora-station-ui/">Return to the Coastal Railway Manga gallery</a></p></main></body></html>\n');
console.log('Verified nine canonical routes, source-preserved markup, sitemap, robots and social metadata.');

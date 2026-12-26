'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fixtureRoot = path.resolve(__dirname,'../fixtures');
const sourceRoot = fs.realpathSync(process.env.AOZORA_SOURCE_ROOT || path.resolve(__dirname,'..'));
const expectedSlugs = ['departure-clock','fare-ticket','journey-postcard','luggage-rack','route-scrubber','seat-planner','timetable-board','transfer-planner'];
const consumerInput = process.env.AOZORA_CONSUMER_ROOT;
const packageForm = process.env.AOZORA_PACKAGE_FORM;
assert.equal(Boolean(consumerInput),Boolean(packageForm),'Set AOZORA_CONSUMER_ROOT and AOZORA_PACKAGE_FORM together');
if(packageForm)assert.ok(['umbrella','individual'].includes(packageForm),'AOZORA_PACKAGE_FORM must be umbrella or individual');
const consumerRoot = consumerInput ? fs.realpathSync(consumerInput) : null;
const testedSlugs = expectedSlugs;
const fixtures = testedSlugs.map(slug => {
  const f = JSON.parse(fs.readFileSync(path.join(fixtureRoot,slug+'.json'),'utf8'));
  assert.equal(f.slug,slug);
  assert.match(f.targetId,/^[a-z-]+$/);
  assert.match(f.event,/^aozora-[a-z-]+-change$/);
  assert.equal(f.bubbles,true);
  assert.equal(f.composed,false);
  assert.equal(f.cancelable,false);
  assert.ok(f.initial===null || (f.initial && typeof f.initial==='object'));
  if(f.initial===null)assert.ok(Array.isArray(f.initialDom)&&f.initialDom.length>0);
  if(f.initialPermittedPrefix)assert.ok(Array.isArray(f.initialPermittedPrefix)&&f.initialPermittedPrefix.length>0);
  assert.ok(Array.isArray(f.steps) && f.steps.length>0);
  for (const s of f.steps) {
    assert.ok(['click','press','fill','check','uncheck','select'].includes(s.action));
    assert.ok(typeof s.selector==='string' && s.selector);
    assert.ok(s.expect===null || (s.expect && typeof s.expect==='object'));
    if (['press','fill','select'].includes(s.action)) assert.equal(typeof s.value,'string');
  }
  return f;
});
const mime = {'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.webp':'image/webp'};
// In installed-package mode, only the source demo's HTML and artwork are served
// from sourceRoot. Each script and stylesheet comes from the exact installed package.
const installedResources = new Map();
const sourceMarkup = new Map();
function containedFile(root,relative) {
  const filename=fs.realpathSync(path.resolve(root,relative));
  assert.ok(filename.startsWith(root+path.sep),'Fixture path escapes its authorized root: '+relative);
  assert.ok(fs.statSync(filename).isFile(),'Not a regular file: '+relative);
  return filename;
}
if (packageForm) {
  for (const slug of testedSlugs) {
    const packageName=packageForm==='umbrella'?'aozora-station-ui':'aozora-'+slug;
    const packageDir=path.join('node_modules','@brajesh31-dev',packageName);
    const manifest=JSON.parse(fs.readFileSync(containedFile(consumerRoot,path.join(packageDir,'package.json')),'utf8'));
    assert.equal(manifest.name,'@brajesh31-dev/'+packageName);
    let html=fs.readFileSync(containedFile(sourceRoot,path.join(slug,'index.html')),'utf8');
    for (const [extension,attr] of [['js','src'],['css','href']]) {
      const file=slug+'.'+extension;
      const relative=path.join(packageDir,...(packageForm==='umbrella'?[slug,file]:[file]));
      const filename=containedFile(consumerRoot,relative);
      const url='/installed/'+slug+'/'+file;
      installedResources.set(url,{filename,body:fs.readFileSync(filename)});
      const before=attr+'="'+file+'"';
      assert.equal(html.split(before).length,2,'Expected exactly one fixture asset reference: '+before);
      html=html.replace(before,attr+'="'+url+'"');
    }
    sourceMarkup.set('/'+slug+'/index.html',html);
  }
}
const server = http.createServer((req,res) => {
  try {
    const url = new URL(req.url,'http://localhost');
    const requestPath=decodeURIComponent(url.pathname);
    if (packageForm) {
      if(installedResources.has(requestPath)){
        const resource=installedResources.get(requestPath);
        res.setHeader('Content-Type',mime[path.extname(resource.filename)]);
        res.end(resource.body);
        return;
      }
      if(sourceMarkup.has(requestPath)){
        res.setHeader('Content-Type',mime['.html']);
        res.end(sourceMarkup.get(requestPath));
        return;
      }
      // Never let a demo silently fall back to source JS/CSS in installed-package mode.
      if(!testedSlugs.some(slug=>requestPath.startsWith('/'+slug+'/assets/')) || path.extname(requestPath)!=='.webp')throw Error('not an allowed source artwork fixture');
    }
    const filename = fs.realpathSync(path.resolve(sourceRoot,'.'+requestPath));
    if (!filename.startsWith(sourceRoot+path.sep) || !fs.statSync(filename).isFile()) throw Error('not found');
    res.setHeader('Content-Type',mime[path.extname(filename)] || 'application/octet-stream');
    res.end(fs.readFileSync(filename));
  } catch { res.writeHead(404); res.end(); }
});
async function checkSnapshot(page,fixture,expected,offset,label) {
  if(expected===null){
    // These setup actions are synchronous and emit no state event (e.g. form drafts).
    // Flush a browser task before affirming the event count has not changed.
    await page.evaluate(()=>new Promise(resolve=>setTimeout(resolve,0)));
    assert.equal(await page.evaluate(()=>window.__aozoraEvents.length),offset,label+': no event expected');
    return offset;
  }
  await page.waitForFunction(index => window.__aozoraEvents.length > index,offset);
  const events = await page.evaluate(index => window.__aozoraEvents.slice(index),offset);
  assert.equal(events.length,1,label+': expected exactly one captured event');
  assert.deepEqual(events[0],{
    type:fixture.event,targetId:fixture.targetId,bubbles:fixture.bubbles,
    composed:fixture.composed,cancelable:fixture.cancelable,
    custom:true,currentTargetIsDocument:true,eventPhase:3,detail:expected
  },label);
  return offset+1;
}
async function checkInitial(page,fixture) {
  if(!fixture.initialPermittedPrefix)return checkSnapshot(page,fixture,fixture.initial,0,fixture.slug+' initial');
  // The postcard's deferred script can run before or after artwork load.
  // Wait for the loaded artwork state, then validate every emitted initial event
  // rather than assuming the browser always dispatches exactly one initial event.
  await page.waitForFunction(()=>window.__aozoraEvents.some(e=>e.detail.ready===true));
  const events=await page.evaluate(()=>window.__aozoraEvents);
  assert.ok(events.length===1||events.length===2,fixture.slug+': unexpected initialization event count');
  const base={type:fixture.event,targetId:fixture.targetId,bubbles:fixture.bubbles,
    composed:fixture.composed,cancelable:fixture.cancelable,custom:true,
    currentTargetIsDocument:true,eventPhase:3};
  if(events.length===2)assert.ok(fixture.initialPermittedPrefix.some(detail=>{
    try{assert.deepEqual(events[0],{...base,detail});return true;}catch{return false;}
  }),fixture.slug+': unexpected artwork-loading event');
  assert.deepEqual(events.at(-1),{...base,detail:fixture.initial},fixture.slug+' settled initial');
  return events.length;
}
async function main() {
  if(process.argv.includes('--validate-only')){
    console.log(fixtures.length+' valid fixtures; '+installedResources.size+' installed JS/CSS resource paths preflighted; browser not run.');
    return;
  }
  await new Promise((resolve,reject) => { server.once('error',reject);server.listen(0,'127.0.0.1',resolve); });
  let browser;
  try {
    browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
    let count=0;
    for (const fixture of fixtures) {
      const context = await browser.newContext({viewport:{width:930,height:900},reducedMotion:'reduce'});
      try {
        await context.addInitScript(({eventName})=>{
          // Only test logic/state: make native audio creation impossible before any control script.
          for (const key of ['AudioContext','webkitAudioContext']) {
            Object.defineProperty(window,key,{value:undefined,writable:false,configurable:false});
          }
          window.__aozoraEvents=[];
          document.addEventListener(eventName,e=>{
            window.__aozoraEvents.push({type:e.type,targetId:e.target.id,bubbles:e.bubbles,composed:e.composed,cancelable:e.cancelable,
              custom:e instanceof CustomEvent,currentTargetIsDocument:e.currentTarget===document,eventPhase:e.eventPhase,
              detail:structuredClone(e.detail)});
          });
        },{eventName:fixture.event});
        const page=await context.newPage();
        const errors=[];
        const loaded=new Map();
        page.on('response',r=>{
          const pathname=new URL(r.url()).pathname;
          if(installedResources.has(pathname))loaded.set(pathname,r);
        });
        page.on('pageerror',err=>errors.push(String(err)));
        page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
        // No remote requests are needed for source demos or contract verification.
        await page.route('**/*',route=>{
          const u=new URL(route.request().url());
          return u.origin==='http://127.0.0.1:'+server.address().port?route.continue():route.abort();
        });
        await page.goto('http://127.0.0.1:'+server.address().port+'/'+fixture.slug+'/index.html');
        assert.equal(await page.evaluate(()=>typeof window.AudioContext),'undefined');
        if(packageForm){
          for(const extension of ['js','css']){
            const url='/installed/'+fixture.slug+'/'+fixture.slug+'.'+extension;
            const response=loaded.get(url);
            assert.ok(response,fixture.slug+': installed '+extension+' not requested');
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),installedResources.get(url).body,fixture.slug+': installed bytes differ');
          }
          const actualUrls=await page.evaluate(()=>({
            scripts:[...document.scripts].map(el=>new URL(el.src).pathname),
            sheets:[...document.styleSheets].map(sheet=>new URL(sheet.href).pathname)
          }));
          assert.ok(actualUrls.scripts.includes('/installed/'+fixture.slug+'/'+fixture.slug+'.js'));
          assert.ok(actualUrls.sheets.includes('/installed/'+fixture.slug+'/'+fixture.slug+'.css'));
          assert.ok(!actualUrls.scripts.some(url=>url.startsWith('/'+fixture.slug+'/')));
          assert.ok(!actualUrls.sheets.some(url=>url.startsWith('/'+fixture.slug+'/')));
        }
        
        let offset=await checkInitial(page,fixture);
        count+=offset;
        for(const state of fixture.initialDom||[]){
          const locator=page.locator(state.selector);
          if('value' in state)assert.equal(await locator.evaluate(el=>el.value),state.value);
          if('text' in state)assert.equal(await locator.textContent(),state.text);
        }
        for(const [i,step] of fixture.steps.entries()){
          const locator=page.locator(step.selector);
          if(step.action==='click')await locator.click();
          else if(step.action==='press')await locator.press(step.value);
          else if(step.action==='fill')await locator.fill(step.value);
          else if(step.action==='check')await locator.check();
          else if(step.action==='uncheck')await locator.uncheck();
          else if(step.action==='select')await locator.selectOption(step.value);
          offset=await checkSnapshot(page,fixture,step.expect,offset,fixture.slug+' action '+(i+1));
          if(step.expect!==null)count++;
        }
        assert.deepEqual(errors,[]);
        console.log(fixture.slug+': '+offset+' exact bubbling DOM event snapshots passed');
      }finally{await context.close();}
    }
    console.log(fixtures.length+' '+(packageForm?'installed '+packageForm+' package demos':'source demos')+', '+count+' exact event snapshots passed; audio unavailable during all tests.');
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
}
main().catch(error=>{console.error(error);process.exitCode=1});

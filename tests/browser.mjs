// Run after building and serving the static site. SITE can point at Pages.
import assert from 'node:assert/strict';
import {chromium,firefox,webkit} from 'playwright';
import {projects} from '../src/data/projects.ts';

const base=process.env.SITE??'http://127.0.0.1:4322';
const engine=process.env.BROWSER??'chromium';
const browser=await ({chromium,firefox,webkit})[engine].launch(engine==='chromium'?{
  headless:true,channel:process.env.CHROME_CHANNEL??'chrome',args:['--enable-unsafe-swiftshader']
}:{headless:true});
const errors=[];
const open=async(opts={})=>{
 const page=await browser.newPage({viewport:{width:1366,height:800},reducedMotion:'reduce',...opts});
 page.setDefaultTimeout(20000);
 page.on('pageerror',e=>errors.push(e.message.slice(0,180)));
 page.on('response',r=>{if(r.status()>=400&&r.status()!==416)errors.push(r.status()+' '+r.url())});
 return page;
};
const code=(page,fn)=>page.evaluate(fn);
const checkImage=async (el,ending)=>{
 await el.waitFor({state:'visible'});
 assert.ok(await el.evaluate(async(e,ending)=>{await e.decode();return e.complete&&e.naturalWidth>0&&e.currentSrc.endsWith(ending)},ending),ending);
};
const activate=async(p,what)=>p.locator(what).first().click();
const play=async(p,sel)=>{
 const video=p.locator(sel).first();
 await video.scrollIntoViewIfNeeded();
 await video.evaluate(v=>{v.muted=true;v.playsInline=true;return v.play()});
 await p.waitForFunction(s=>document.querySelector(s).currentTime>.09,sel);
 const result=await video.evaluate(v=>{v.pause();return [v.videoWidth,v.videoHeight,v.duration]});
 assert.ok(result.every(a=>a>0&&Number.isFinite(a)),JSON.stringify(result));
 return result;
};
try{
 const p=await open();
 await p.goto(base+'/');
 assert.equal(await p.title(),'Julius Do — Mechanical Engineering');
 await p.waitForTimeout(310);
 assert.equal(await code(p,()=>performance.getEntriesByType('resource').filter(r=>/\.mp4|\.glb/.test(r.name)).length),0,'unexpected 3D or MP4 preload');
 await activate(p,'.marker-a .point');
 assert.ok(await p.locator('#hint-a').isVisible());
 await p.keyboard.press('Escape');assert.ok(!await p.locator('#hint-a').isVisible());
 await activate(p,'#explode');await checkImage(p.locator('#moving'),'/60.webp');
 await activate(p,'#explode');await checkImage(p.locator('#poster'),'/0.webp');
 const rig=await p.locator('#mechanism').boundingBox();
 const start=[rig.x+rig.width*.18,rig.y+rig.height*.57];
 await p.mouse.move(...start);await p.mouse.down();await p.mouse.move(start[0]+rig.width*.26,start[1],{steps:7});await p.mouse.up();
 assert.ok(Number(await p.locator('#travel').inputValue())>=30);
 await p.locator('#travel').press('Home');
 await p.locator('#travel').press('ArrowRight');
 await checkImage(p.locator('#moving'),'/1.webp');
 await activate(p,'.cta .primary');
 await p.waitForURL('**/#work');
 assert.equal(await p.locator('.card:visible').count(),projects.length);
 await activate(p,'[data-mode="index"]');
 for(const topic of ['Robotics','Aerospace','Fabrication','Electronics','Simulation']){
  await activate(p,'[data-topic="'+topic+'"]');
  assert.equal(await p.locator('.card:visible').count(),projects.filter(x=>x.disciplines.includes(topic)).length);
 }
 await p.reload();
 await p.locator('.work.compact').waitFor();
 assert.equal(await p.locator('.card:visible').count(),projects.filter(x=>x.disciplines.includes('Simulation')).length);
 await activate(p,'[data-topic="All work"]');await activate(p,'[data-mode="gallery"]');
 console.log('PASS hero, markers, motion, drag and filtering');
 for(const movie of ['hyokai','machines','squidbit']){
  await activate(p,'a.preview[data-film="'+movie+'"]');
  const id='dialog#'+movie+' video';
  const dims=await play(p,id);
  console.log('PASS',movie,dims);
  await p.keyboard.press('Escape');
  assert.equal(await p.locator(id).isVisible(),false);
 }
 await p.goto(base+'/work/hopper/');
 for(const side of ['ground','power','reverse','face']){
  await activate(p,'[data-src$="pcb-'+side+'.webp"]');
  await checkImage(p.locator('figure.board img'),'pcb-'+side+'.webp');
 }
 await activate(p,'a.zoom');await checkImage(p.locator('#enlarged'),'hopper.webp');
 await p.keyboard.press('ArrowRight');await checkImage(p.locator('#enlarged'),'hopper-exploded.webp');
 await p.keyboard.press('Escape');
 await p.goto(base+'/work/photothermal/');
 const initial=parseFloat(await p.locator('#error').textContent());
 await p.locator('#resolution').press('End');
 assert.ok(parseFloat(await p.locator('#error').textContent())<initial);
 const peak=await p.locator('#t-max').textContent();
 await p.locator('#k').press('End');assert.notEqual(await p.locator('#t-max').textContent(),peak);
 await p.goto(base+'/work/igvc-2027/');
 for(const key of ['structure','pod','enclosure','payload','stop']){
  await activate(p,'button[data-key="'+key+'"]');
  assert.equal(await p.locator('.map').getAttribute('data-focus'),key);
 }
 await p.goto(base+'/work/igvc-suspension/');
 await activate(p,'[data-step="60"]');await checkImage(p.locator('img[src="/motion/60.webp"]'),'/60.webp');
 console.log('PASS PCB, lightbox, mesh convergence, interactive diagrams');
 for(const project of projects){
  const clips=project.parts.flatMap(s=>s.gallery??[]).filter(m=>m.video);
  if(!clips.length)continue;
  await p.goto(base+'/work/'+project.slug+'/');
  for(const m of clips)console.log('PASS',m.file,await play(p,'video[src="/media/'+m.file+'.mp4"]'));
 }
 const mobile=await open({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'no-preference'});
 const intro=new Set();
 mobile.on('request',req=>{
   const path=new URL(req.url()).pathname;
   if(path.startsWith('/motion/'))intro.add(path);
 });
 await mobile.goto(base+'/');
 await mobile.waitForFunction(()=>document.querySelector('#travel').valueAsNumber>0);
 await mobile.waitForFunction(()=>document.querySelector('#travel').valueAsNumber===0);
 assert.deepEqual(intro,new Set(['/motion/small.webp',...Array.from({length:8},(_,i)=>'/motion/compact/'+(i+1)*2+'.webp')]));
 console.log('PASS mobile intro loads only its 8 compact animation frames');
 await mobile.emulateMedia({reducedMotion:'reduce'});
 await mobile.goto(base+'/#playground');
 await mobile.waitForFunction(()=>Math.abs(document.querySelector('#playground').getBoundingClientRect().top)<90);
 await mobile.goto(base+'/?view=index#work');
 await mobile.locator('.work.compact').waitFor();
 assert.equal(await mobile.locator('.card:visible').count(),projects.length);
 await mobile.goto(base+'/');
 await activate(mobile,'.menu');
 assert.equal(await mobile.locator('#primary').isVisible(),true);
 await activate(mobile,'#primary a[href="/about/"]');
 await mobile.waitForURL('**/about/');
 for(const file of ['Julius-Do-Resume.pdf','Julius-Do-Selected-Work.pdf']){
  const link=mobile.locator('.hello a[download][href="/'+file+'"]');
  assert.ok(await link.isVisible());
  const pdf=await mobile.request.get(base+'/'+file);
  assert.ok(pdf.ok()&&(await pdf.body()).subarray(0,4).toString()==='%PDF');
 }
 console.log('PASS mobile navigation and PDF downloads');
 const fallback=await open({viewport:{width:375,height:812}});
 await fallback.addInitScript(()=>{
  const init=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(mode,...args){
    if(mode==='webgl2')return null;
    return init.call(this,mode,...args);
  };
 });
 await fallback.goto(base+'/work/squid/');
 await activate(fallback,'.open3d');
 await fallback.locator('.viewer.fallback').waitFor();
 await activate(fallback,'.separate');await checkImage(fallback.locator('.still img'),'squid-exploded.webp');
 await activate(fallback,'.join');await checkImage(fallback.locator('.still img'),'squid.webp');
 console.log('PASS static fallback');
 assert.deepEqual(errors,[]);
 console.log(engine,'passed all checks');
}finally{await browser.close()}

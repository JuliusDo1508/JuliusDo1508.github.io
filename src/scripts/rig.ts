// Each frame is an offline render of a single, jointed assembly.
// Render the selected frame only once its alpha channel and colour have decoded.
const byId = <T extends HTMLElement>(s:string) => document.getElementById(s) as T;
const rig=byId('rig'), model=byId('mechanism'), base=byId<HTMLImageElement>('poster');
const sequence=byId<HTMLImageElement>('moving'), travel=byId<HTMLInputElement>('travel');
const play=byId<HTMLButtonElement>('play'), explode=byId<HTMLButtonElement>('explode');
const markers=[...model.querySelectorAll<HTMLButtonElement>('.point')];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const saving=(navigator as Navigator & {connection?:{saveData?:boolean,effectiveType?:string}}).connection;
const manualOnly=motion.matches || saving?.saveData || /2g/.test(saving?.effectiveType??'');
const cache=new Map<number,Promise<HTMLImageElement>>();
let frame=0, actual=0, active=0, animation=0, manual=false, inView=true, played=false;
const getFrame=(n:number)=>{
  if(!cache.has(n)){
    const im=new Image();
    const compact=innerWidth<=760&&n%2===0&&n>0&&n<=16;
    im.src='/motion/'+(compact?'compact/':'')+n+'.webp';
    cache.set(n,im.decode().then(()=>im).catch(()=>{cache.delete(n);return base}));
    // Bound decoded surfaces on phones. Evicted frames remain in the HTTP cache.
    if(cache.size>10)cache.delete(cache.keys().next().value!);
  }
  return cache.get(n)!;
};
function annotate(open?:HTMLButtonElement){
  for(const marker of markers) {
    const show=open===marker;
    marker.setAttribute('aria-expanded',String(show));
    byId(marker.getAttribute('aria-controls')!).hidden=!show;
  }
}
function update(n:number){
  frame=n;
  travel.value=String(n);
  travel.style.setProperty('--travel',n*100/60+'%');
  const value=n===0?'Assembled':n===60?'Exploded':n<=24?'Wheel travel':'Separating components';
  travel.setAttribute('aria-valuetext',value+' · '+n+' of 60');
  const separated=n>30;
  explode.setAttribute('aria-pressed',String(separated));
  explode.querySelector('span')!.textContent=separated?'Assemble':'Explode';
  rig.classList.toggle('moved',n>0);
  if(n!==0)annotate();
}
async function show(n:number){
  const id=++active;
  update(n);
  const im=n===0?base:await getFrame(n);
  if(id!==active)return;
  if(im!==base)sequence.src=im.src;
  sequence.hidden=im===base;
  base.hidden=!sequence.hidden;
  actual=n;
}
function pause(){
  ++animation;
  play.classList.remove('playing');
  play.title='Play suspension motion';
  play.setAttribute('aria-label',play.title);
}
async function move(to:number,automatic=false,explicitPlayback=false){
  pause();
  const token=animation;
  if(motion.matches && !automatic&&!explicitPlayback){await show(to);return}
  const dir=to>frame?1:-1;
  const step=automatic?2:1;
  const start=frame;
  play.classList.add('playing');
  play.title='Pause suspension motion';
  play.setAttribute('aria-label',play.title);
  // Only fetch frames on this leg. The short intro turns around at frame 16.
  const ahead=(n:number)=>{
    if(n>0 && n<=60 && (to-n)*dir>=0)void getFrame(n);
  };
  for(let n=1;n<=4;n++)ahead(start+n*dir*step);
  while(token===animation && frame!==to && inView){
    const n=dir===1?Math.min(frame+step,to):Math.max(frame-step,to);
    ahead(n+4*dir*step);
    const time=performance.now();
    await show(n);
    await new Promise(resolve=>setTimeout(resolve,Math.max(0,(automatic?84:33)-(performance.now()-time))));
  }
  if(token!==animation)return;
  if(automatic && frame>0 && inView)void move(0,true);
  else pause();
}
function engage(){manual=true;pause()}
function toggle(){
  const on=play.classList.contains('playing');
  engage();
  if(!on)void move(frame===60?0:60,false,true);
}
play.addEventListener('click',toggle);
explode.addEventListener('click',()=>{engage();void move(frame>30?0:60)});
travel.addEventListener('input',()=>{engage();void show(Number(travel.value))});
travel.addEventListener('pointerdown',engage);
let drag:{x:number,first:number,id:number}|null=null;
model.addEventListener('pointerdown',e=>{
  if(!e.isPrimary || e.button!==0 || (e.target as HTMLElement).closest('.marker'))return;
  engage();drag={x:e.clientX,first:actual,id:e.pointerId};
  model.setPointerCapture(e.pointerId);
});
model.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const n=Math.round(drag.first+(e.clientX-drag.x)*128/model.clientWidth);
  const clamped=Math.max(0,Math.min(60,n));
  if(clamped!==frame)void show(clamped);
});
model.addEventListener('lostpointercapture',()=>{drag=null});
for(const marker of markers)marker.addEventListener('click',()=>{
  engage();
  annotate(marker.getAttribute('aria-expanded')==='true'?undefined:marker);
});
document.addEventListener('click',e=>{if(!(e.target as HTMLElement).closest('.marker'))annotate()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')annotate()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(!manual)void show(0)}});
const observer=new IntersectionObserver(entries=>{
  inView=entries[0].isIntersecting;
  if(!inView){pause();if(!manual)void show(0)}
  else if(!manualOnly && !played){
    played=true;
    setTimeout(()=>{if(inView&&!manual&&!document.hidden&&!motion.matches)void move(16,true)},1650);
  }
},{threshold:.18});
observer.observe(rig);
update(0);

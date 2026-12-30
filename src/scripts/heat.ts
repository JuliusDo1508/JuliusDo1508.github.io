// Dimensionless, steady 1-D conduction in three layers. This is a teaching
// example, independent of the original 2025–26 photothermal research.
export const sizes = [8, 16, 32, 64, 128];
export const referenceCells = 2048;
const source = (x:number) => Math.exp(-120 * (x-.46)**2);
export function solve(n:number, kMid:number, q=source){
 if(!Number.isInteger(n)||n<4||n%4!==0||!Number.isFinite(kMid)||kMid<=0)throw new RangeError('Invalid mesh or conductivity');
 const h=1/n;
 const k=Array.from({length:n},(_,i)=>i<n/4?1:i<3*n/4?kMid:1.2);
 // Cell-centred finite volumes. The half-cell resistance at each fixed
 // boundary is h/(2k). Interior faces use two half resistances in series.
 const face=Array.from({length:n+1},(_,i)=>2/(h*((i>0?1/k[i-1]:0)+(i<n?1/k[i]:0))));
 const diagonal=k.map((_,i)=>face[i]+face[i+1]);
 const rhs=k.map((_,i)=>q((i+.5)*h)*h);
 const input=rhs.reduce((a,b)=>a+b,0);
 for(let i=1;i<n;i++){
   const ratio=face[i]/diagonal[i-1];
   diagonal[i]-=face[i]*ratio;
   rhs[i]+=rhs[i-1]*ratio;
 }
 const t=new Array<number>(n);
 for(let i=n-1;i>=0;i--)t[i]=(rhs[i]+face[i+1]*(t[i+1]??0))/diagonal[i];
 return {t,input,out:face[0]*t[0]+face[n]*t[n-1],peak:Math.max(...t)};
}
export function sample(t:number[],x:number){
 const u=x*t.length-.5;
 const i=Math.floor(u);
 if(u<0)return t[0]*2*x*t.length;
 if(i>=t.length-1)return t.at(-1)!*2*(1-x)*t.length;
 return t[i]+(t[i+1]-t[i])*(u-i);
}
export function compare(n:number,mid:number){
 const run=solve(n,mid);
 const ref=solve(referenceCells,mid);
 let delta=0;
 for(let i=0;i<ref.t.length;i++){
   const x=(i+.5)/ref.t.length;
   delta=Math.max(delta,Math.abs(ref.t[i]-sample(run.t,x)));
 }
 return {run,ref,error:100*delta/ref.peak};
}

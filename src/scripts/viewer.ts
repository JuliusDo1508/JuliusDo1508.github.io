import {
  Scene, WebGLRenderer, PerspectiveCamera, ACESFilmicToneMapping, PMREMGenerator,
  DirectionalLight, Vector3, Box3, HemisphereLight, Spherical
} from 'three';
import type {Object3D, Mesh, MeshStandardMaterial} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const angles:Record<string,number[]>={
  spinner:[-.85,.68,1],hopper:[1,.43,.52],srt:[.74,.67,1],
  cam:[.54,.5,1],squid:[.44,.21,1],tilt:[.54,.76,1],scr:[-1,.5,.82]
};
export async function createViewer(surface:HTMLElement,name:string){
 const model=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('/models/'+name+'.glb');
 const canvas=document.createElement('canvas');
 canvas.setAttribute('aria-label','3D model. Use arrow keys to rotate, plus and minus to zoom.');
 canvas.tabIndex=0;
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(!gl)throw new Error('WebGL2 unavailable');
 const renderer=new WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(1.8,window.devicePixelRatio));
 renderer.toneMapping=ACESFilmicToneMapping;
 renderer.toneMappingExposure=.86;
 const scene=new Scene();
 const camera=new PerspectiveCamera(33,1,1,4500);
 const pmrem=new PMREMGenerator(renderer);
 const room=new RoomEnvironment();
 const lightMap=pmrem.fromScene(room,.04);
 scene.environment=lightMap.texture;
 scene.environmentIntensity=.63;
 room.dispose();
 pmrem.dispose();
 const key=new DirectionalLight(0xfff2df,2.4);
 key.position.set(-3,5,4);
 const rim=new DirectionalLight(0xff9a57,2.9);
 rim.position.set(3,3,-2);
 const front=new DirectionalLight(0xf3f6ff,.74);
 front.position.set(2,1,5);
 scene.add(key,rim,front,new HemisphereLight(0xffffff,0x977e6d,.25));
 const root=model.scene;
 scene.add(root);
 const offsets:{node:Object3D,home:Vector3,delta:Vector3}[]=[];
 root.traverse(node=>{
   const mesh=node as Mesh;
   if(mesh.isMesh){
     // The exported procedural shader's roughness texture is unavailable in glTF.
     for(const raw of [mesh.material].flat()){
       const m=raw as MeshStandardMaterial;
       m.roughness=/steel|alloy|titanium|copper|brass/i.test(m.name)?.26:/foam|rubber/i.test(m.name)?.64:.39;
     }
   }
   const v=node.userData.explode;
   // Offsets in the source assembly are Z-up, the exported scene is Y-up.
   if(Array.isArray(v))offsets.push({node,home:node.position.clone(),delta:new Vector3(v[0],v[2],-v[1])});
 });
 const control=new OrbitControls(camera,canvas);
 control.enableDamping=false;
 control.enablePan=false;
 control.rotateSpeed=.72;
 control.zoomSpeed=.85;
 const aim=new Vector3().fromArray(angles[name]??[1,.7,1]).normalize();
 const box=new Box3(),center=new Vector3(),extent=new Vector3();
 function place(split:number){
   for(const {node,home,delta} of offsets)node.position.copy(home).addScaledVector(delta,split);
   root.updateMatrixWorld(true);
 }
 const redraw=()=>renderer.render(scene,camera);
 const fps=()=>Math.tan(camera.fov*Math.PI/360)*Math.min(camera.aspect,1);
 function frameScene(){
   box.setFromObject(root);
   box.getCenter(center);box.getSize(extent);
   const radius=extent.length()*.5;
   const gain:Record<string,number>={srt:.91,spinner:.77,tilt:.68,squid:.93,hopper:.94,cam:.92};
   const distance=radius/fps()*(gain[name]??.91)*(camera.aspect<.82&&['squid','hopper','cam'].includes(name)?.87:1);
   control.target.copy(center);
   camera.position.copy(center).addScaledVector(aim,distance);
   control.minDistance=radius*.55;
   control.maxDistance=distance*3.5;
   control.update();
 }
 let distance=0;
 const resize=()=>{
   const w=surface.clientWidth,h=surface.clientHeight;
   if(!w||!h)return;
   const old=fps();
   camera.aspect=w/h;
   camera.updateProjectionMatrix();
   renderer.setSize(w,h,false);
   if(!distance){frameScene();distance=camera.position.distanceTo(control.target)}
   else {
     const ratio=old/fps();
     camera.position.sub(control.target).multiplyScalar(ratio).add(control.target);
     control.maxDistance*=ratio;
     control.update();
   }
   redraw();
 };
 function explode(t:number) {
   const direction=camera.position.clone().sub(control.target);
   box.setFromObject(root);
   const before=box.getSize(extent).length();
   place(t);
   box.setFromObject(root);box.getCenter(center);
   const delta=box.getSize(extent).length()/before;
   control.target.copy(center);
   camera.position.copy(center).addScaledVector(direction,delta);
   control.update();redraw();
 }
 function step(key:string){
   const pose=new Spherical().setFromVector3(camera.position.clone().sub(control.target));
   if(key==='ArrowUp')pose.phi-=.14;
   if(key==='ArrowDown')pose.phi+=.14;
   if(key==='ArrowLeft')pose.theta-=.16;
   if(key==='ArrowRight')pose.theta+=.16;
   if(key==='+'||key==='=')pose.radius*=.84;
   if(key==='-')pose.radius/=.84;
   camera.position.setFromSpherical(pose.makeSafe()).add(control.target);
   control.update();
 }
 canvas.onkeydown=e=>{
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','=','-'].includes(e.key)){
   e.preventDefault();step(e.key);
  }
 };
 control.addEventListener('change',redraw);
 surface.append(canvas);
 resize();
 const ro=new ResizeObserver(resize);ro.observe(surface);
 return {
   explode,step,resize,
   reset(){place(0);frameScene();redraw()},
   dispose(){
     ro.disconnect();control.dispose();lightMap.dispose();
     root.traverse(n=>{const m=n as Mesh;if(m.isMesh){m.geometry.dispose();for(const material of [m.material].flat())material.dispose()}});
     renderer.dispose();renderer.forceContextLoss();canvas.remove();
   }
 };
}

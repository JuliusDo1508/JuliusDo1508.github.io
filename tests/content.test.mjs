import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {projects,chapters,seasons,coverUrl,numberOf,urlOf} from '../src/data/projects.ts';
const check=path=>assert.ok(fs.existsSync('public'+path)&&fs.statSync('public'+path).size>20,'Missing '+path);
test('Project index and local links have valid destinations',()=>{
 assert.equal(seasons.length,chapters.length);
 assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length);
 for(const [i,p] of projects.entries()){
   assert.equal(Number(numberOf(p)),i+1);
   assert.ok(p.parts.length>0&&p.disciplines.length>0);
   for(const [,src] of p.sources??[])if(src.startsWith('/'))assert.ok(projects.some(t=>urlOf(t)===src));
 }
});
test('Case studies have the required media, alternate views and link previews',()=>{
 for(const p of projects){
   if(p.type!=='thermal'){check(coverUrl(p));check(coverUrl(p,true))}
   check('/share/'+p.slug+'.jpg');
   if(p.model){
     check('/models/'+p.model+'.glb');
     check('/media/'+p.model+'.webp');
     if(p.model!=='cam')check('/media/'+p.model+'-exploded.webp');
   }
   for(const {gallery} of p.parts)for(const m of gallery??[]){
     assert.ok(m.alt&&m.caption);
     check('/media/'+m.file+(m.video?'.mp4':'.webp'));
     if(m.video)check('/media/'+m.file+'-poster.webp');
   }
 }
});
test('Every sequence frame, movie, scene guide and résumé is present',()=>{
 for(let i=0;i<=60;i++)check('/motion/'+i+'.webp');
 for(const id of ['hyokai','machines','squidbit']){
  check('/media/'+id+'.mp4');check('/media/'+id+'-cover.webp');check('/media/'+id+'.vtt');
 }
 for(const side of ['face','ground','power','reverse'])check('/media/pcb-'+side+'.webp');
 check('/social.jpg');check('/Julius-Do-Resume.pdf');check('/Julius-Do-Selected-Work.pdf');
});
test('Public media have web formats, descriptive filenames, and fit the hosting limits',()=>{
 for(const name of fs.readdirSync('public',{recursive:true})){
   const stats=fs.statSync('public/'+name);
   if(!stats.isFile())continue;
   assert.match(name,/\.(jpg|webp|txt|svg|mp4|vtt|pdf|glb)$/i);
   assert.doesNotMatch(name,/IMG_\d+|DSC_\d+|^~\$/i);
   assert.ok(stats.size<100*1024*1024);
 }
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {setupTourPlayback} from '../assets/js/tour.mjs';
function fixture(reduced=false) {
  let callback, visibility, motionChange;
  const video = {plays:0, pauses:0, muted:false, play(){this.plays++; return Promise.resolve();}, pause(){this.pauses++;}};
  const motion = {matches:reduced, addEventListener(_,fn){motionChange=fn;}};
  const doc={hidden:false,addEventListener(_,fn){visibility=fn;}};
  const env={document:doc,matchMedia:()=>motion,IntersectionObserver:class {constructor(fn,opts){callback=fn; assert.deepEqual(opts.threshold,[0,0.35]);} observe(target){assert.equal(target,video);}}};
  setupTourPlayback(video,env);
  return {video,doc,motion,visibility,motionChange,scroll:ratio=>callback([{target:video,isIntersecting:ratio>0,intersectionRatio:ratio}])};
}
test('autoplay waits until video is visible and pauses when scrolled away',()=>{
  const f=fixture(); assert.equal(f.video.plays,0);
  f.scroll(0.1); assert.equal(f.video.plays,0);
  f.scroll(0.5); assert.equal(f.video.plays,1); assert.equal(f.video.muted,true);
  f.scroll(0.7); assert.equal(f.video.plays,1);
  f.scroll(0); assert.equal(f.video.pauses,1);
  f.scroll(0.5); assert.equal(f.video.plays,2);
});
test('reduced motion and hidden tabs suppress autoplay',()=>{
  const f=fixture(true); f.scroll(0.5); assert.equal(f.video.plays,0);
  f.motion.matches=false; f.motionChange(); assert.equal(f.video.plays,1);
  f.doc.hidden=true; f.visibility(); assert.equal(f.video.pauses,1);
  f.doc.hidden=false; f.visibility(); assert.equal(f.video.plays,2);
});

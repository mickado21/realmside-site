/* Live, scenery-only camera. No game boot, controls, account or save access.
   Used by the home page and the /play/ gate: assets load from this script's own folder, and a page that is about to be
   replaced (the gate opening the game) calls window.__rsHeroStop() to end the loop and free the WebGL context. */
(async function(){
 const canvas=document.getElementById('heroCamera'),hero=document.getElementById('top');
 if(!canvas||!hero||navigator.connection?.saveData)return;
 const base=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*([?#].*)?$/,'');
 let renderer,frame=0,visible=true,disposed=false;
 window.__rsHeroStop=()=>{disposed=true;cancelAnimationFrame(frame);frame=0;try{if(renderer){renderer.dispose();renderer.forceContextLoss()}}catch(e){}};
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const load=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)});
 try{
  // Let the page content paint before building the valley.
  await new Promise(resolve=>setTimeout(resolve,250));
  await load(base+'three.min.js');if(disposed)return;
  renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power'});
  renderer.setPixelRatio(1);
  await load(base+'world-scenery.js?v=dec11-trees');if(disposed)return;
  const scene=new THREE.Scene(),builder=buildRealmsideScenery(THREE,scene);
  let step=builder.next();while(!step.done){await new Promise(resolve=>setTimeout(resolve,0));if(disposed)return;step=builder.next()}
  const world=step.value;
  const camera=new THREE.PerspectiveCamera(43,1,.1,1600);
  // Original in-game menu viewpoint: village in front, castle against the sunset.
  const target=new THREE.Vector3(119,14,-55),base=new THREE.Vector3(90,15,105);
  // Distant scenery for this one viewpoint: the game's own valley rim at its true height, with the
  // homepage mountain ranges (world.home) in place of the game's full alpine ring, which would wall in the view.
  const [farMassif,midMassif]=world.backdrop;farMassif.visible=midMassif.visible=false;
  // Sunset low on the right of the logo; the key light grazes in from that side so roofs, trees and ridges catch it.
  const sunDirection=new THREE.Vector3(.5,.1,-.86).normalize(),lightDirection=new THREE.Vector3(.86,.42,.1).normalize();
  world.sun.target.position.set(120,6,-20);world.sun.position.copy(world.sun.target.position).addScaledVector(lightDirection,120);
  world.sun.color.set('#ffb26a');world.sun.intensity=.92;
  world.hemi.color.set('#e6c6a8');world.hemi.groundColor.set('#4a5634');world.hemi.intensity=.7;
  world.skyU.uSun.value.copy(sunDirection);
  scene.fog.color.set('#d9a08c');scene.fog.near=160;scene.fog.far=1100;
  world.environment.haze.value.copy(scene.fog.color).lerp(new THREE.Color('#86b4dc'),.45);
  world.environment.hazeFol.value.copy(world.environment.haze.value).lerp(new THREE.Color('#2f5a46'),.62);
  if(world.castleLook)for(const [material] of world.castleLook)material.color.set('#ab7e5d');
  world.skyU.uDrift.value=0;
  world.U.fps.value=30;
  const pipeline=buildRealmsideMenuPipeline(THREE,renderer,scene,camera,world);
  if(/[?&]scenedebug/.test(location.search))window.__home={THREE,scene,world,camera,base,target,pipeline,renderer};
  // Portrait screens get a wider lens so the valley, river and village still frame the content.
  const resize=()=>{const r=hero.getBoundingClientRect(),a=r.width/Math.max(1,r.height);camera.fov=a<.8?58:a<1.2?50:43;pipeline.resize(Math.ceil(r.width),Math.ceil(r.height))};
  resize();const ro=new ResizeObserver(resize);ro.observe(hero);
  let elapsed=0,last=0,lastDraw=0,drawn=false;
  function draw(t){
   frame=0;if(disposed||document.hidden||!visible)return;
   if(!motion.matches&&t-lastDraw<1000/30){frame=requestAnimationFrame(draw);return}
   lastDraw=t;const dt=Math.min((t-last)/1000,.1);last=t;
   if(!motion.matches)elapsed+=dt;
   camera.position.copy(base);camera.position.x+=motion.matches?0:Math.sin(elapsed*.025)*.6;
   camera.lookAt(target);world.U.time.value=elapsed;world.skyU.uDrift.value=1.4+elapsed*.004;world.home.update(elapsed);
   pipeline.render();
   if(!drawn){drawn=true;canvas.classList.add('on')}
   if(!motion.matches)frame=requestAnimationFrame(draw);
  }
  function resume(){if(!frame&&!document.hidden&&visible){last=performance.now();frame=requestAnimationFrame(draw)}}
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)resume();else{cancelAnimationFrame(frame);frame=0}});io.observe(hero);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else resume()});
  motion.addEventListener('change',resume);
  // Resize should also refresh the single frame used for reduced motion.
  new ResizeObserver(resume).observe(hero);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();disposed=true;cancelAnimationFrame(frame);canvas.classList.remove('on')});
  resume();
 }catch(error){if(renderer)renderer.dispose();console.warn('Live scenery unavailable; using the still image.',error)}
})();

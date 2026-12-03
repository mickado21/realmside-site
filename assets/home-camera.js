/* Live, scenery-only camera. No game boot, controls, account or save access. */
(async function(){
 const canvas=document.getElementById('heroCamera'),hero=document.getElementById('top');
 if(!canvas||!hero||navigator.connection?.saveData)return;
 let renderer,frame=0,visible=true,disposed=false;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const load=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)});
 try{
  // Let the page content paint before building the valley.
  await new Promise(resolve=>setTimeout(resolve,250));
  await load('assets/three.min.js');
  renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power'});
  renderer.setPixelRatio(1);
  await load('assets/world-scenery.js?v=sunset-menu-1');
  const scene=new THREE.Scene(),builder=buildRealmsideScenery(THREE,scene);
  let step=builder.next();while(!step.done){await new Promise(resolve=>setTimeout(resolve,0));step=builder.next()}
  const world=step.value;
  const camera=new THREE.PerspectiveCamera(48,1,.1,1600);
  // Original in-game menu viewpoint: village in front, castle against the sunset.
  const target=new THREE.Vector3(106,14,-55),base=new THREE.Vector3(90,15,105);
  // Scenery presentation only: rolling distant hills, without moving playable buildings.
  for(const mesh of world.backdrop)mesh.scale.y*=.2;
  const sunDirection=new THREE.Vector3(-.9,.06,.38).normalize();
  world.sun.target.position.set(136,12,-60);world.sun.position.copy(world.sun.target.position).addScaledVector(sunDirection,80);
  world.sun.color.set('#ffb46a');world.sun.intensity=.81;
  world.hemi.color.set('#dec69e');world.hemi.groundColor.set('#5d5d37');world.hemi.intensity=.63;
  world.skyU.uTop.value.set('#395eaa');world.skyU.uHor.value.set('#f8b474');
  world.skyU.uCL.value.set('#ffe0a0');world.skyU.uCD.value.set('#a06a70');
  world.skyU.uSun.value.copy(sunDirection);world.skyU.uCover.value=.18;
  scene.fog.color.set('#efba90');scene.fog.near=120;scene.fog.far=980;
  world.environment.haze.value.copy(scene.fog.color).lerp(new THREE.Color('#86b4dc'),.45);
  world.environment.hazeFol.value.copy(world.environment.haze.value).lerp(new THREE.Color('#2f5a46'),.62);
  if(world.castleLook)for(const [material] of world.castleLook)material.color.set('#ab7e5d');
  world.skyU.uDrift.value=1.4;
  world.U.fps.value=30;
  const pipeline=buildRealmsideMenuPipeline(THREE,renderer,scene,camera,world);
  const resize=()=>{const r=hero.getBoundingClientRect();pipeline.resize(Math.ceil(r.width),Math.ceil(r.height))};
  resize();const ro=new ResizeObserver(resize);ro.observe(hero);
  let elapsed=0,last=0,lastDraw=0,drawn=false;
  function draw(t){
   frame=0;if(disposed||document.hidden||!visible)return;
   if(!motion.matches&&t-lastDraw<1000/30){frame=requestAnimationFrame(draw);return}
   lastDraw=t;const dt=Math.min((t-last)/1000,.1);last=t;
   if(!motion.matches)elapsed+=dt;
   camera.position.copy(base);camera.position.x+=motion.matches?0:Math.sin(elapsed*.025)*.6;
   camera.lookAt(target);world.U.time.value=elapsed;world.skyU.uDrift.value=1.4+elapsed*.001;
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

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
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  renderer.outputEncoding=THREE.sRGBEncoding;
  await load('assets/world-scenery.js');
  const scene=new THREE.Scene(),builder=buildRealmsideScenery(THREE,scene);
  let step=builder.next();while(!step.done){await new Promise(resolve=>setTimeout(resolve,0));step=builder.next()}
  const world=step.value;
  const camera=new THREE.PerspectiveCamera(43,1,.5,2000);
  // Across Briarwick toward Dawnspire: actual game coordinates, not a recreation.
  const target=new THREE.Vector3(137,21,-57),base=new THREE.Vector3(43,36,163);
  world.sun.position.set(-90,150,50);world.sun.target.position.set(140,0,-70);
  world.sun.color.set('#ffe1a8');world.sun.intensity=1.12;
  world.hemi.color.set('#c4d9e8');world.hemi.groundColor.set('#788253');world.hemi.intensity=.85;
  world.skyU.uTop.value.set('#657b9e');world.skyU.uHor.value.set('#f6cd96');
  world.skyU.uCL.value.set('#fff0ce');world.skyU.uCD.value.set('#9a9a9d');
  world.skyU.uSun.value.set(-.5,.4,-.6).normalize();world.skyU.uCover.value=.25;
  scene.fog.color.set('#c9c6b4');scene.fog.near=230;scene.fog.far=1100;
  world.U.fps.value=30;
  const resize=()=>{const r=hero.getBoundingClientRect();renderer.setSize(Math.ceil(r.width),Math.ceil(r.height),false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix()};
  resize();const ro=new ResizeObserver(resize);ro.observe(hero);
  let elapsed=0,last=0,lastDraw=0,drawn=false;
  function draw(t){
   frame=0;if(disposed||document.hidden||!visible)return;
   if(!motion.matches&&t-lastDraw<1000/30){frame=requestAnimationFrame(draw);return}
   lastDraw=t;const dt=Math.min((t-last)/1000,.1);last=t;
   if(!motion.matches)elapsed+=dt;
   camera.position.copy(base);camera.position.x+=motion.matches?0:Math.sin(elapsed*.035)*3;
   camera.lookAt(target);world.U.time.value=elapsed;world.skyU.uDrift.value=elapsed*.001;
   renderer.render(scene,camera);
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

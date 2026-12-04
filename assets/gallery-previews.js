/* Small silent previews; the enlarged player always receives the original-quality source. */
(()=>{
 const videos=[...document.querySelectorAll('#gallery video[data-preview-src]')];
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const dialog=document.getElementById('lb');
 const inView=new Set();let suspended=false;
 function pauseAll(){for(const video of videos)video.pause()}
 function update(){
  const blocked=suspended||document.hidden||dialog.open||motion.matches||navigator.connection?.saveData;
  for(const video of videos){
   if(blocked||!inView.has(video)){video.pause();continue}
   video.muted=true;video.defaultMuted=true;
   if(!video.getAttribute('src'))video.src=video.dataset.previewSrc;
   if(video.paused)video.play().catch(()=>{});
  }
 }
 window.RealmsideGalleryPreviews={
  pause(){suspended=true;pauseAll()},
  resume(){suspended=false;update()}
 };
 // Unsupported browsers keep the poster and the accessible click-to-open player.
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){if(entry.isIntersecting&&entry.intersectionRatio>=.25)inView.add(entry.target);else inView.delete(entry.target)}
   update();
  },{threshold:[0,.25]});
  for(const video of videos)observer.observe(video);
 }
 document.addEventListener('visibilitychange',update);
 motion.addEventListener('change',update);
 navigator.connection?.addEventListener?.('change',update);
 addEventListener('pagehide',pauseAll);
})();


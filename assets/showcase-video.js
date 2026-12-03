/* Original-quality showcase streaming; loaded only when a visitor opens footage. */
(()=>{
 let current=null,library=null;
 const loadLibrary=()=>library||(library=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='assets/hls.light.min.js';
  script.onload=resolve;script.onerror=()=>{library=null;reject(new Error('Video player could not load'))};document.head.append(script);
 }));
 function stop(){
  if(!current)return;
  const session=current;current=null;
  if(session.hls)session.hls.destroy();
  session.video.pause();session.video.removeAttribute('src');session.video.load();
 }
 function showError(session){
  if(current!==session||!session.video.isConnected)return;
  let message=session.video.parentElement.querySelector('.video-error');
  if(!message){message=document.createElement('p');message.className='video-error';message.setAttribute('role','alert');session.video.after(message)}
  message.textContent='The footage could not load. Please close it and try again.';
 }
 async function play(video,source){
  stop();const session={video,hls:null};current=session;
  video.addEventListener('error',()=>showError(session),{once:true});
  try{
   if(!source.endsWith('.m3u8')||video.canPlayType('application/vnd.apple.mpegurl')){
    video.src=source;video.play().catch(()=>{});return;
   }
   await loadLibrary();if(current!==session)return;
   if(!window.Hls||!Hls.isSupported())throw new Error('Streaming is unavailable');
   const hls=session.hls=new Hls({maxBufferLength:12,maxMaxBufferLength:24,backBufferLength:8});
   hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)showError(session)});
   hls.on(Hls.Events.MANIFEST_PARSED,()=>{if(current===session)video.play().catch(()=>{})});
   hls.loadSource(source);hls.attachMedia(video);
  }catch(error){showError(session)}
 }
 window.RealmsideShowcaseVideo={play,stop};
})();

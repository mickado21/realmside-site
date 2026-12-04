/* Realmside scenery only: generated from the game's actual valley builders. */
function* buildRealmsideScenery(THREE,scene){
const U={time:{value:0},fps:{value:24}};
const ENV={windNear:{value:16},windFar:{value:80},windAmp:{value:1},atmo:{value:new THREE.Vector3(90,650,.32)},atmoFar:{value:new THREE.Vector3(120,820,.55)},haze:{value:new THREE.Color('#9db7cc')},hazeFol:{value:new THREE.Color('#4c7466')},fgrade:{value:new THREE.Vector3(30,140,.88)},fDeep:{value:new THREE.Color('#1c3a32')},fLight:{value:new THREE.Color('#355d4d')},folAmt:{value:new THREE.Vector2(.22,.38)},grassDist:{value:1}};
/* ================= utilities ================= */
let seed=7;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+(b-a)*rnd();
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vnoise=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y);let fx=x-ix,fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=hash(ix,iy),b=hash(ix+1,iy),c=hash(ix,iy+1),d=hash(ix+1,iy+1);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy};
const fbm=(x,y)=>{let v=0,a=.5;for(let i=0;i<4;i++){v+=a*vnoise(x,y);x*=2.03;y*=2.03;a*=.5}return v};
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const C=h=>new THREE.Color(h);


yield;
/* ================= palette (extracted from the reference + accents) ================= */
const PAL=['#2c4a49','#3f6b5a','#7aa6c8','#05100d','#1f110f','#042916','#212029','#4a1918','#15380b','#053c22','#183558','#433435','#155222','#294f0a','#1d4384','#712c28','#514354','#2f6828','#2e6266','#44710f','#196ac0','#bb3c1b','#885540','#6b677c','#4874b1','#369346','#699031','#3886f0','#2f99b0','#ab7e5d','#f27325','#84a3bb','#c7af7d','#97d8f0','#e0ecf8',
 '#7cc23a','#b8e05a','#f6d340','#e05a8a','#7a4fb0','#ffffff','#e8b090','#c07850','#f8a050','#5c3a26','#a0603a','#c4d4ea','#a86850','#7a4636','#5aa83a','#8cc84a','#2a4a7a','#3a2030','#f4d0a8','#56708a'];
const TPM=28;// world texels per metre — environment and character share this density


yield;
/* ================= stepped toon lighting ================= */
const GRAD=new THREE.DataTexture(new Uint8Array([112,178,255]),3,1,THREE.LuminanceFormat);GRAD.minFilter=GRAD.magFilter=THREE.NearestFilter;GRAD.needsUpdate=true;
const GRADC=new THREE.DataTexture(new Uint8Array([150,205,255]),3,1,THREE.LuminanceFormat);GRADC.minFilter=GRADC.magFilter=THREE.NearestFilter;GRADC.needsUpdate=true;
const hemi=new THREE.HemisphereLight('#b4d8f4','#6a7a4c',.74);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff2cf',.95);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:180});sun.shadow.bias=-.0012;sun.shadow.normalBias=.02;
scene.add(sun,sun.target);let sunAng=40;
scene.fog=new THREE.Fog('#a9d4ee',120,980);


yield;
/* ================= hand-placed pixel textures ================= */
function ptex(n,draw){const cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 const P=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(((x%n)+n)%n,((y%n)+n)%n,w,h)};draw(g,n,P);
 const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;return t}
const T={
 grass:ptex(64,(g,n,P)=>{P(0,0,'#2f6828',n,n);
  for(let i=0;i<70;i++){const x=rr(0,n)|0,y=rr(0,n)|0;for(let k=0;k<9;k++)P(x+(rr(-3,3)|0),y+(rr(-2,2)|0),'#369346')}
  for(let i=0;i<260;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#369346',1,2);P(x,y,'#699031')}
  for(let i=0;i<90;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#7cc23a');P(x+1,y+1,'#294f0a')}
  for(let i=0;i<60;i++)P(rr(0,n)|0,rr(0,n)|0,'#155222',1,2);
  for(let i=0;i<9;i++){const x=rr(0,n)|0,y=rr(0,n)|0,c=['#f6d340','#e0ecf8','#7a4fb0'][i%3];P(x,y,c);P(x,y+1,'#155222')}}),
 dirt:ptex(64,(g,n,P)=>{P(0,0,'#885540',n,n);
  for(let i=0;i<300;i++)P(rr(0,n)|0,rr(0,n)|0,'#ab7e5d',rr(1,3)|0,1);
  for(let i=0;i<120;i++)P(rr(0,n)|0,rr(0,n)|0,'#5c3a26');
  for(let i=0;i<26;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#c7af7d',2,1);P(x,y+1,'#514354',2,1)}}),
 bark:ptex(32,(g,n,P)=>{P(0,0,'#5c3a26',n,n);for(let x=0;x<n;x+=3){const o=rr(0,n)|0;for(let y=0;y<n;y++)if(vnoise(x*.7,y*.15)>.45)P(x,y+o,'#1f110f')}
  for(let i=0;i<50;i++)P(rr(0,n)|0,rr(0,n)|0,'#885540',1,rr(1,4)|0);for(let i=0;i<20;i++)P(rr(0,n)|0,rr(0,n)|0,'#294f0a',2,1)}),
 leaf:ptex(32,(g,n,P)=>{P(0,0,'#155222',n,n);
  for(let i=0;i<46;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#2f6828',3,2);P(x+1,y-1,'#369346',2,1);P(x+3,y+1,'#042916')}
  for(let i=0;i<24;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#699031',2,1);P(x+1,y-1,'#7cc23a')}
  for(let i=0;i<20;i++)P(rr(0,n)|0,rr(0,n)|0,'#042916',2,1)}),
 pine:ptex(32,(g,n,P)=>{P(0,0,'#053c22',n,n);for(let y=0;y<n;y+=3)for(let x=0;x<n;x+=2)if(hash(x,y)>.35)P(x+(y%2),y,hash(y,x)>.6?'#2f6828':'#155222',2,1)}),
 stone:ptex(32,(g,n,P)=>{P(0,0,'#6b677c',n,n);for(let i=0;i<60;i++)P(rr(0,n)|0,rr(0,n)|0,'#84a3bb',rr(1,3)|0,1);
  for(let i=0;i<8;i++){let x=rr(0,n)|0,y=rr(0,n)|0;for(let k=0;k<7;k++){P(x,y,'#433435');x+=rr(-1,2)|0;y+=1}}
  for(let i=0;i<14;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#44710f',3,2);P(x+1,y,'#699031')}}),
 rune:ptex(32,(g,n,P)=>{P(0,0,'#6b677c',n,n);for(let i=0;i<40;i++)P(rr(0,n)|0,rr(0,n)|0,'#84a3bb',2,1);
  for(let a=0;a<14;a+=.12){const r=a*1.05;P(16+Math.cos(a)*r|0,16+Math.sin(a)*r|0,'#433435')}}),
 wood:ptex(32,(g,n,P)=>{P(0,0,'#885540',n,n);for(let y=0;y<n;y+=8){P(0,y,'#4a1918',n,1);for(let x=0;x<n;x++)if(hash(x,y)>.8)P(x,y+3,'#ab7e5d',3,1)}for(let i=0;i<20;i++)P(rr(0,n)|0,rr(0,n)|0,'#5c3a26',2,1)}),
 roof:ptex(32,(g,n,P)=>{P(0,0,'#f27325',n,n);for(let y=0;y<n;y+=5){P(0,y+4,'#bb3c1b',n,1);for(let x=(y/5%2)*3;x<n;x+=6){P(x,y,'#bb3c1b',1,4);P(x+1,y,'#f8a050',3,1)}}}),
 plaster:ptex(32,(g,n,P)=>{P(0,0,'#c7af7d',n,n);for(let i=0;i<50;i++)P(rr(0,n)|0,rr(0,n)|0,'#ab7e5d');for(let i=0;i<12;i++)P(rr(0,n)|0,rr(0,n)|0,'#e0ecf8',2,1)}),
};
function cardTex(n,draw){const t=ptex(n,(g,nn,P)=>{g.clearRect(0,0,nn,nn);draw(g,nn,P)});t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return t}
// Calmer stone for distance: the bright blue flecks shimmered and turned to noise in the low-res render. Repaint
// with the same palette but softer, larger flecks (hash-based, so the seeded world generator is not disturbed).
{const cv=T.stone.image,g=cv.getContext('2d'),n=cv.width;const px=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(((x%n)+n)%n,((y%n)+n)%n,w,h)};
 px(0,0,'#6b677c',n,n);for(let r=0;r<n/4;r++)for(let c=-1;c<n/8;c++){const x=c*8+(r%2)*4,y=r*4,k=hash(c+3,r+5);px(x,y,k<.33?'#716d82':k<.66?'#66627a':'#6e6a80',8,4)}
 for(let i=0;i<14;i++){px(Math.floor(hash(i,1)*n),Math.floor(hash(i,2)*n),'#7d8aa2',2,1)}
 for(let i=0;i<6;i++){let x=Math.floor(hash(i,3)*n),y=Math.floor(hash(i,4)*n);for(let k=0;k<5;k++){px(x,y,'#4f4652');x+=hash(i,k)<.5?0:1;y+=1}}
 for(let i=0;i<10;i++){const x=Math.floor(hash(i,7)*n),y=Math.floor(hash(i,8)*n);px(x,y,'#44710f',3,2);px(x+1,y,'#699031')}
 T.stone.needsUpdate=true}
const CT={
 grass:cardTex(32,(g,n,P)=>{for(let i=0;i<22;i++){const x=rr(1,n-1)|0,h=rr(6,18)|0,lean=rr(-.3,.3);for(let y=0;y<h;y++){const xx=x+Math.round(lean*y);P(xx,n-1-y,y>h-2?'#8cc84a':y>h*.5?'#369346':'#2f6828')}}}),
 tall:cardTex(32,(g,n,P)=>{for(let i=0;i<14;i++){const x=rr(2,n-2)|0,h=rr(16,30)|0,lean=rr(-.25,.25);for(let y=0;y<h;y++){const xx=x+Math.round(lean*y*y/h);P(xx,n-1-y,y>h-3?'#8cc84a':y>h*.6?'#5aa83a':'#2f6828')}}}),
 flower:cardTex(32,(g,n,P)=>{for(let i=0;i<10;i++){const x=rr(1,n-1)|0,h=rr(5,12)|0;for(let y=0;y<h;y++)P(x,n-1-y,'#2f6828')}
  for(let i=0;i<5;i++){const x=rr(3,n-3)|0,h=rr(8,16)|0,c=['#f6d340','#e0ecf8','#e05a8a','#7a4fb0','#f27325'][i%5];for(let y=0;y<h;y++)P(x,n-1-y,'#294f0a');const y=n-1-h;P(x-1,y,c,3,1);P(x,y-1,c);P(x,y+1,c);P(x,y,'#f8a050')}}),
 leafCard:cardTex(32,(g,n,P)=>{for(let i=0;i<70;i++){const a=rr(0,6.28),r=Math.sqrt(rnd())*14,x=16+Math.cos(a)*r|0,y=16+Math.sin(a)*r|0;P(x,y,r>10?'#369346':'#2f6828',2,2);if(rnd()<.3)P(x,y,'#699031')}}),
};


yield;
/* ================= materials: toon + world-space pixel textures ================= */
function pmat(o={}){
 const mode=o.mode||'world';
 const m=new THREE.MeshToonMaterial({color:o.color||'#ffffff',gradientMap:GRAD,map:o.tex||null,alphaTest:o.alphaTest||0,side:o.side||THREE.FrontSide,vertexColors:!!o.vc});
 const fol=!!(o.tree||o.frond||o.wind||o.fol);const key=JSON.stringify([mode,o.wind||0,!!o.terrain,!!o.tex,!!o.tree,!!o.frond,o.fade||0,o.fadeIn||0,o.fadeOut||0,fol,'env5']);m.customProgramCacheKey=()=>key;
 m.onBeforeCompile=sh=>{
  sh.uniforms.uTime=U.time;sh.uniforms.uDen={value:o.tex&&o.tex.image?TPM/o.tex.image.width:1};
  if(o.terrain){sh.uniforms.tDirt={value:o.terrain};sh.uniforms.uDenD={value:TPM/o.terrain.image.width};sh.uniforms.tRock={value:o.rock};sh.uniforms.uDenR={value:TPM/o.rock.image.width}}
  sh.uniforms.uFps=U.fps;sh.uniforms.uWindNear=ENV.windNear;sh.uniforms.uWindFar=ENV.windFar;sh.uniforms.uWindAmp=ENV.windAmp;sh.uniforms.uAtmo=ENV.atmo;sh.uniforms.uHaze=fol?ENV.hazeFol:ENV.haze;sh.uniforms.uFol=ENV.folAmt;sh.uniforms.uFG=ENV.fgrade;sh.uniforms.uFD=ENV.fDeep;sh.uniforms.uFL=ENV.fLight;sh.uniforms.uGrassDist=ENV.grassDist;
  let vs='uniform float uTime;uniform float uFps;uniform float uWindNear,uWindFar,uWindAmp,uGrassDist;varying vec3 vTP;varying vec3 vTN;\n'+(o.terrain?'attribute vec2 aMask;varying vec2 vMask;\n':'')+(o.tree?'attribute vec3 aBase;\n':'')+sh.vertexShader;
  vs=vs.replace('#include <begin_vertex>',`#include <begin_vertex>
  ${o.fadeIn||o.fadeOut?`{vec3 qp=modelMatrix[3].xyz;
  #ifdef USE_INSTANCING
  qp+=instanceMatrix[3].xyz;
  #endif
  float qd=distance(qp,cameraPosition);float qk=1.;
  ${o.fadeOut?`qk*=1.-smoothstep(${o.fadeOut[0].toFixed(1)},${o.fadeOut[1].toFixed(1)},qd);`:''}
  ${o.fadeIn?`qk*=smoothstep(${o.fadeIn[0].toFixed(1)},${o.fadeIn[1].toFixed(1)},qd);`:''}
  transformed*=qk;}`:''}
  ${o.wind?`{vec3 ip=modelMatrix[3].xyz;
  #ifdef USE_INSTANCING
  ip+=instanceMatrix[3].xyz;
  #endif
  float cd=distance(ip,cameraPosition);float wl=uWindAmp*(1.-smoothstep(uWindNear,uWindFar,cd));
  ${o.fade?`{float fd=${o.fade.toFixed(1)}*uGrassDist;transformed*=1.-smoothstep(fd*.6,fd*.95,cd);}`:''}
  float wt=floor(uTime*uFps)/uFps;float h=max(position.y,0.)*wl;
  transformed.x+=sin(wt*1.7+ip.x*.35+ip.z*.25)*${o.wind.toFixed(3)}*h;transformed.z+=cos(wt*1.3+ip.z*.4)*${(o.wind*.5).toFixed(3)}*h;}`:''}
  ${o.frond?`{vec3 fp=modelMatrix[3].xyz;
  #ifdef USE_INSTANCING
  fp+=instanceMatrix[3].xyz;
  #endif
  float fl=uWindAmp*(1.-smoothstep(uWindNear*.8,uWindFar*.7,distance(fp,cameraPosition)));
  float wt=floor(uTime*uFps)/uFps;float tip=clamp(position.x,0.,1.);transformed.y+=(sin(wt*3.3+aBase.z*3.+position.x*2.5)*.11*tip*tip+cos(wt*5.1+aBase.z)*.03*tip)*fl;}`:''}`);
  if(o.tree)vs=vs.replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  mvPosition=instanceMatrix*mvPosition;
  #endif
  {float wt=floor(uTime*uFps)/uFps;float hh=clamp((mvPosition.y-aBase.x)/aBase.y,0.,1.);hh*=hh;
   hh*=uWindAmp*(1.-smoothstep(uWindNear*1.3,uWindFar*1.25,distance((modelMatrix*vec4(mvPosition.xyz,1.)).xz,cameraPosition.xz)));
   mvPosition.x+=(sin(wt*1.25+aBase.z)+.4*sin(wt*2.9+aBase.z*2.))*.2*hh;mvPosition.z+=cos(wt*1.02+aBase.z*1.7)*.14*hh;}
  mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;/*PV*/`);
  vs=vs.replace(o.tree?'/*PV*/':'#include <project_vertex>',`${o.tree?'':'#include <project_vertex>'}
  ${mode==='local'?'vTP=position;vTN=objectNormal;':`{vec4 tw=vec4(transformed,1.);vec3 tn=objectNormal;
  #ifdef USE_INSTANCING
  tw=instanceMatrix*tw;tn=mat3(instanceMatrix)*tn;
  #endif
  tw=modelMatrix*tw;vTP=tw.xyz;vTN=mat3(modelMatrix)*tn;}`}
  ${o.terrain?'vMask=aMask;':''}`);
  let fs='uniform float uDen;uniform vec3 uAtmo;uniform vec3 uHaze;uniform vec2 uFol;uniform vec3 uFG;uniform vec3 uFD;uniform vec3 uFL;varying vec3 vTP;varying vec3 vTN;\n'+(o.terrain?'uniform sampler2D tDirt,tRock;uniform float uDenD,uDenR;varying vec2 vMask;\n':'')+sh.fragmentShader;
  if(mode!=='uv'&&o.tex)fs=fs.replace('#include <map_fragment>',`{vec3 an=abs(normalize(vTN));vec2 tuv=(an.y>an.x&&an.y>an.z)?vTP.xz:((an.x>an.z)?vTP.zy:vTP.xy);
  vec4 texelColor=texture2D(map,tuv*uDen);
  ${o.terrain?`float hn=fract(sin(dot(floor(vTP.xz*${TPM}.),vec2(12.9898,78.233)))*43758.5453);if(vMask.y+(hn-.5)*.5>.5)texelColor=texture2D(tRock,tuv*uDenR);else if(vMask.x+(hn-.5)*.45>.5)texelColor=texture2D(tDirt,tuv*uDenD);`:''}
  diffuseColor*=texelColor;}`);
  // Atmospheric perspective: with distance, less saturation and contrast, softer shadows, a cool blue-grey cast.
  fs=fs.replace('#include <fog_fragment>',`{float ad=length(vViewPosition);float aa=smoothstep(uAtmo.x,uAtmo.y,ad)*uAtmo.z;
   vec3 col=gl_FragColor.rgb;float lum=dot(col,vec3(.299,.587,.114));
   ${(o.tree||o.frond||o.fol)?'{float ff=smoothstep(uFG.x,uFG.y,ad)*uFG.z;vec3 ramp=mix(uFD,uFL,smoothstep(.1,.38,lum))*clamp(lum*3.4,0.,1.);col=mix(col,ramp,ff);lum=dot(col,vec3(.299,.587,.114));}':''}
   ${fol?'col=mix(col,vec3(lum),aa*uFol.x);col=mix(col,uHaze*(.75+.6*lum),aa*uFol.y);':'col=mix(col,vec3(lum),aa*.3);col=mix(col,uHaze*(.7+.5*lum),aa*.42);'}gl_FragColor.rgb=col;}
  #include <fog_fragment>`);
  sh.vertexShader=vs;sh.fragmentShader=fs};
 return m}
const MAT={grass:null,bark:pmat({tex:T.bark}),leaf:pmat({tex:T.leaf}),pine:pmat({tex:T.pine}),stone:pmat({tex:T.stone}),rune:pmat({tex:T.rune}),
 wood:pmat({tex:T.wood}),roof:pmat({tex:T.roof}),plaster:pmat({tex:T.plaster}),dark:pmat({color:'#433435'}),win:pmat({color:'#1d4384'})};


yield;
/* =====================================================================
   OVERWORLD ATLAS DATA — generated by dev/tools/worldgen/bake.js (do not edit by hand)
   Regions, rivers, roads, bridges and every named location with a permanent id, region, status.
   ===================================================================== */
const WORLD_ATLAS={"regions":[{"id":"greenhaven","map":[132,176,96],"name":"Greenhaven Valley","x":0,"z":650,"s":2297,"E":24,"A":34,"M":0,"F":0.32,"tr":1,"tg":1,"tb":1,"wheat":0.04,"glow":0,"reed":0.04},{"id":"crownlands","map":[172,184,112],"name":"Crownlands","x":250,"z":-1650,"s":2345,"E":44,"A":40,"M":0,"F":0.16,"tr":1.02,"tg":1.03,"tb":0.96,"wheat":0.08,"glow":0,"reed":0},{"id":"whispering","map":[86,128,80],"name":"Whispering Woods","x":-2950,"z":-1900,"s":1849,"E":42,"A":52,"M":0,"F":1,"tr":0.9,"tg":1,"tb":0.92,"wheat":0,"glow":0,"reed":0},{"id":"silverwater","map":[128,168,138],"name":"Silverwater Basin","x":2450,"z":950,"s":2789,"E":20,"A":26,"M":0,"F":0.4,"tr":0.96,"tg":1.02,"tb":1.04,"wheat":0,"glow":0,"reed":0.18},{"id":"golden","map":[214,190,110],"name":"Golden Fields","x":-2700,"z":2600,"s":1244,"E":16,"A":12,"M":0,"F":0.06,"tr":1.16,"tg":1.06,"tb":0.78,"wheat":0.55,"glow":0,"reed":0},{"id":"ironridge","map":[150,138,128],"name":"Ironridge Mountains","x":3800,"z":-3500,"s":2238,"E":110,"A":60,"M":520,"F":0.22,"tr":0.94,"tg":0.95,"tb":0.98,"wheat":0,"glow":0,"reed":0},{"id":"highlands","map":[140,158,128],"name":"Northern Highlands","x":-1200,"z":-4800,"s":1831,"E":90,"A":85,"M":230,"F":0.42,"tr":0.95,"tg":1,"tb":1.02,"wheat":0,"glow":0,"reed":0},{"id":"westcoast","map":[190,180,140],"name":"Western Coast","x":-5050,"z":200,"s":1484,"E":20,"A":30,"M":0,"F":0.18,"tr":1.02,"tg":1,"tb":0.96,"wheat":0,"glow":0,"reed":0.05},{"id":"forgotten","map":[104,112,96],"name":"Forgotten Woodlands","x":2800,"z":-1300,"s":2929,"E":52,"A":55,"M":0,"F":0.92,"tr":0.78,"tg":0.84,"tb":0.86,"wheat":0,"glow":0,"reed":0},{"id":"eastern","map":[188,170,118],"name":"Eastern Frontier","x":5050,"z":1200,"s":2208,"E":32,"A":24,"M":0,"F":0.1,"tr":1.06,"tg":1.02,"tb":0.9,"wheat":0.12,"glow":0,"reed":0},{"id":"mistlands","map":[120,140,124],"name":"Mistlands","x":350,"z":4100,"s":1051,"E":3,"A":3,"M":0,"F":0.34,"tr":0.88,"tg":0.96,"tb":0.94,"wheat":0,"glow":0.1,"reed":0.5},{"id":"eldergrove","map":[118,160,160],"name":"Eldergrove","x":3400,"z":4050,"s":1304,"E":36,"A":40,"M":0,"F":0.72,"tr":0.92,"tg":1.04,"tb":1.06,"wheat":0,"glow":0.55,"reed":0}],"coast":{"x":-4750,"amp":1400},"lake":{"x":2450,"z":900,"r":600,"level":14,"region":3,"islands":[[2600,1010,55],[2250,780,28]]},"marsh":{"level":2.2,"region":10},"rivers":[{"id":"silverrun","name":"Silverrun","w":11,"pts":[[3400,-3080],[3280,-2960],[3280,-2720],[3120,-2520],[3120,-2160],[3040,-2080],[3040,-1880],[3080,-1840],[3080,-1680],[3000,-1600],[3000,-1480],[2960,-1440],[2960,-920],[3000,-840],[2840,-680],[2800,-560],[2680,-440],[2680,-320],[2440,-80],[2440,240],[2360,320]]},{"id":"silverwater-outflow","name":"Lowmere River","w":10,"pts":[[2320,1520],[2000,1520],[1960,1600],[1840,1720],[1840,1840],[1800,1880],[1760,1880],[1680,1960],[1560,1960],[1480,2040],[1400,2040],[1280,2160],[1200,2320],[1200,2400],[1120,2480],[1120,2600],[1080,2640],[1080,2880],[1000,2960],[1000,3040],[840,3200],[840,3280],[760,3360],[720,3360]]},{"id":"goldbrook","name":"Goldbrook","w":10,"pts":[[-880,4160],[-1680,4160],[-1720,4120],[-1800,4120],[-1840,4080],[-1920,4080],[-1960,4040],[-2160,4000],[-2320,3840],[-2440,3800],[-2720,3520],[-2840,3520],[-3000,3360],[-4480,3360],[-4520,3320],[-5080,3320]]},{"id":"frostwind","name":"Frostwind","w":10,"pts":[[-1400,-4280],[-1400,-4240],[-1480,-4200],[-1480,-4160],[-1600,-4080],[-1600,-3840],[-1760,-3680],[-1760,-3400],[-1920,-3280],[-1960,-3200],[-1960,-3120],[-2080,-3000],[-3000,-3000],[-3120,-3080],[-3240,-3080],[-3320,-2960],[-3400,-2960],[-3520,-2840],[-3680,-2760],[-3800,-2640],[-3880,-2640],[-3920,-2600],[-4000,-2640],[-4080,-2640],[-4320,-2520],[-4640,-2520],[-5000,-2160],[-5000,-1680]]},{"id":"crownbrook","name":"Crownbrook","w":7,"pts":[[360,-4000],[360,-3960],[480,-3840],[480,-3760],[760,-3480],[760,-3160],[800,-3120],[800,-3040],[760,-3000],[760,-2760],[720,-2720],[760,-2640],[760,-2280],[680,-2200],[680,-2160],[760,-2080],[760,-2000],[840,-1880],[840,-1760],[800,-1720],[800,-1520],[760,-1440],[680,-1360],[600,-1360],[560,-1320],[440,-1080],[440,-960],[280,-800],[280,-680],[80,-480],[80,-360]]}],"roads":[{"id":"kings-road-west","name":"King's Road","type":"king","pts":[[-4590,-300],[-4440,-440],[-4360,-440],[-4080,-720],[-4040,-720],[-4000,-760],[-3640,-760],[-3520,-880],[-3480,-880],[-3440,-920],[-3240,-920],[-3200,-960],[-3040,-960],[-3000,-1000],[-2880,-1000],[-2560,-1320],[-2520,-1320],[-2480,-1360],[-1520,-1360],[-1480,-1400],[-1200,-1400],[-1080,-1520],[-920,-1520],[-880,-1560],[-700,-1560],[-640,-1520],[-520,-1520],[80,-920],[320,-920],[402,-894]],"stops":["westport","crowns-rest","dawnspire-city"]},{"id":"kings-road-crown","name":"King's Road","type":"king","pts":[[402,-894],[400,-840],[360,-800],[360,-760],[280,-680],[240,-640],[200,-600],[160,-560],[120,-520],[80,-480],[80,-440],[-40,-320],[-62,-262]],"stops":["dawnspire-city"]},{"id":"kings-road-south","name":"King's Road","type":"king","pts":[[0,262],[0,360],[80,440],[85,838],[400,840],[520,720],[1840,710]],"stops":["golden-stag","silverwater"]},{"id":"kings-road-east","name":"King's Road","type":"king","pts":[[1840,710],[1840,680],[2160,360],[2440,360],[2480,320],[3040,320],[3080,360],[3440,360],[3560,480],[3600,480],[3720,600],[3760,600],[3840,680],[4000,680],[4050,700],[4080,720],[4160,720],[4200,760],[4280,760],[4400,880],[4520,880],[4560,920],[4720,920],[4745,900],[4800,920],[5200,920],[5240,960],[5405,950]],"stops":["silverwater","watchmans-rest","eastwatch","eastern-gate"]},{"id":"north-road","name":"North Road","type":"road","pts":[[402,-894],[360,-960],[360,-1000],[280,-1080],[280,-1280],[240,-1320],[240,-1520],[200,-1560],[200,-1640],[0,-1840],[0,-1880],[-300,-2170],[-320,-2200],[-320,-3560],[0,-3880],[40,-3880],[160,-4000],[120,-4040],[53,-4042],[-120,-4040],[-240,-3920],[-320,-3920],[-400,-4000],[-400,-4040],[-440,-4080],[-600,-4080],[-800,-4280],[-800,-4370]],"stops":["dawnspire-city","crown-watchtower","northpass","highwatch"]},{"id":"ironway","name":"Ironway","type":"road","pts":[[402,-894],[440,-880],[480,-920],[600,-960],[920,-1280],[1160,-1280],[1480,-1600],[1520,-1600],[2680,-2760],[2840,-2760],[2960,-2880],[3097,-2900],[3040,-2920],[3200,-2920],[3120,-3000],[3200,-3000],[3160,-3040],[3200,-3040],[3200,-3080],[3280,-3160],[3320,-3160],[3360,-3200],[3436,-3207]],"stops":["dawnspire-city","stonehaven","miners-refuge"]},{"id":"oak-road","name":"Oak Road","type":"road","pts":[[-700,-1560],[-880,-1560],[-920,-1520],[-1080,-1520],[-1200,-1400],[-1280,-1400],[-1320,-1360],[-1480,-1360],[-1520,-1320],[-1920,-1320],[-1970,-1300],[-2000,-1320],[-2160,-1320],[-2240,-1400],[-2400,-1400],[-2470,-1500],[-2520,-1480],[-2720,-1480],[-2760,-1440],[-2840,-1440],[-2960,-1320],[-3040,-1320],[-3200,-1160],[-3277,-1148]],"stops":["crowns-rest","green-lantern-inn","oakridge","timberfall-camp"]},{"id":"harvest-road","name":"Harvest Road","type":"road","pts":[[85,838],[-280,1200],[-320,1200],[-1881,2750],[-1960,2760],[-2000,2720],[-2080,2720],[-2120,2680],[-2160,2680],[-2440,2400],[-2600,2400],[-3000,2000],[-3000,1920],[-3040,1880],[-3040,1840],[-3100,1800],[-3160,1800],[-3200,1760],[-3360,1760],[-3400,1720],[-3640,1720],[-3680,1680],[-3880,1680],[-3960,1600],[-4000,1600],[-4040,1560],[-4360,1560],[-4440,1480],[-4520,1480],[-4697,1329],[-4680,1080],[-4640,1040],[-4640,1000],[-4520,800],[-4520,560],[-4560,520],[-4560,80],[-4600,40],[-4590,-300]],"stops":["golden-stag","rusty-plough","wheatfield","honeybrook","gullhaven","westport"]},{"id":"mist-road","name":"Mist Road","type":"road","pts":[[85,838],[200,960],[240,1080],[320,1160],[320,1200],[360,1240],[360,1560],[400,1600],[400,1760],[440,1800],[440,2000],[480,2040],[480,2480],[600,2600],[600,2920],[640,2960],[640,3000],[880,3240],[880,3320],[760,3440],[800,3480],[800,3520],[720,3600],[680,3600],[560,3720],[560,3760],[360,3920],[285,3850]],"stops":["golden-stag","mistwick"]},{"id":"elder-road","name":"Elder Road","type":"road","pts":[[1840,710],[1840,760],[1800,800],[1800,1000],[1840,1040],[1840,1240],[2040,1440],[2080,1440],[2160,1520],[2200,1520],[2240,1520],[2280,1520],[2320,1520],[2440,1520],[2720,1520],[2760,1480],[2840,1480],[3068,1258],[3080,1840],[3040,1880],[3040,3560],[3120,3640],[3139,3756]],"stops":["silverwater","reedshore","elderhaven"]},{"id":"hollow-road","name":"Hollow Road","type":"road","pts":[[1840,710],[1840,-120],[1880,-160],[1880,-200],[2160,-480],[2160,-560],[2240,-640],[2240,-1040],[2222,-1089],[2320,-1080],[2560,-840],[2640,-840],[2805,-699]],"stops":["silverwater","hollowbrook","broken-crown"]},{"id":"frontier-road","name":"Frontier Road","type":"road","pts":[[4745,900],[4760,960],[4840,1040],[4840,1400],[4880,1440],[4880,1920],[4920,1960],[4915,2100],[5160,2360],[5160,2440],[5300,2600]],"stops":["eastwatch","rangers-outpost","borderlands-camp"]},{"id":"farm-lane","name":"Farm Lane","type":"trail","pts":[[85,838],[80,800],[160,720],[170,380],[280,480],[320,480],[420,560]],"stops":["golden-stag","willowbrook","briarwick-farms"]},{"id":"field-lane","name":"Field Lane","type":"trail","pts":[[-2600,2400],[-3120,2920],[-3240,2920],[-3300,2950],[-3320,3000],[-3520,3200],[-3560,3200],[-3640,3280],[-3700,3300]],"stops":["wheatfield","suncrest-farm","shepherds-rest"]},{"id":"mill-lane","name":"Mill Lane","type":"trail","pts":[[-2600,2400],[-2520,2480],[-2520,2560],[-2280,2800],[-2280,2840],[-2150,2950],[-2160,3000],[-2120,3040],[-2120,3200],[-2080,3240],[-2080,3280],[-2000,3360],[-2000,3400]],"stops":["wheatfield","goldenwind-mill","old-granary"]}],"bridges":[{"road":"kings-road-west","x":383,"z":-900,"yaw":1.264,"w":7,"water":36.22},{"road":"kings-road-crown","x":289,"z":-689,"yaw":-0.785,"w":7,"water":36.22},{"road":"kings-road-crown","x":240,"z":-640,"yaw":-0.785,"w":7,"water":36.22},{"road":"kings-road-crown","x":200,"z":-600,"yaw":-0.785,"w":7,"water":36.22},{"road":"kings-road-crown","x":160,"z":-560,"yaw":-0.785,"w":7,"water":36.22},{"road":"kings-road-crown","x":120,"z":-520,"yaw":-0.785,"w":7,"water":36.22},{"road":"kings-road-crown","x":80,"z":-480,"yaw":0,"w":7,"water":36.22},{"road":"kings-road-crown","x":74,"z":-434,"yaw":-0.785,"w":7,"water":36.22},{"road":"mist-road","x":844,"z":3204,"yaw":0.785,"w":10,"water":1.36},{"road":"elder-road","x":2148,"z":1508,"yaw":0.785,"w":10,"water":14.62},{"road":"elder-road","x":2200,"z":1520,"yaw":1.571,"w":10,"water":14.62},{"road":"elder-road","x":2240,"z":1520,"yaw":1.571,"w":10,"water":14.62},{"road":"elder-road","x":2280,"z":1520,"yaw":1.571,"w":10,"water":14.62},{"road":"elder-road","x":2328,"z":1520,"yaw":1.571,"w":10,"water":14.62}],"locations":[{"id":"briarwick","name":"Briarwick","region":"greenhaven","kind":"village","x":136,"z":38,"status":"complete","desc":"The starting village: merchants, smithy, tavern and homes."},{"id":"gilded-goose","name":"The Gilded Goose","region":"greenhaven","kind":"tavern","x":136,"z":16,"status":"complete","desc":"Briarwick's stone tavern.","of":"briarwick"},{"id":"briarwick-smithy","name":"Briarwick Smithy","region":"greenhaven","kind":"workshop","x":160,"z":44,"status":"complete","desc":"Forge better axes and pickaxes here.","of":"briarwick"},{"id":"spawn-meadow","name":"Spawn Meadow","region":"greenhaven","kind":"meadow","x":0,"z":122,"status":"complete","desc":"Where every road begins."},{"id":"training-grounds","name":"Training Grounds","region":"greenhaven","kind":"arena","x":142,"z":122,"status":"complete","desc":"Practice dummies and targets."},{"id":"old-stone-bridge","name":"Old Stone Bridge","region":"greenhaven","kind":"bridge","x":61,"z":60,"status":"complete","desc":"The historic river crossing."},{"id":"old-mine","name":"The Old Mine","region":"greenhaven","kind":"mine","x":-126,"z":-176,"status":"complete","desc":"An abandoned shaft rich with ore."},{"id":"first-gate","name":"The First Gate","region":"greenhaven","kind":"gateway","x":0,"z":-152,"status":"complete","desc":"An ancient portal ring on the hill. It hums when no one listens."},{"id":"pinewood","name":"Pinewood Forest","region":"greenhaven","kind":"forest","x":-118,"z":20,"status":"complete","desc":"The quiet western woods of the valley."},{"id":"willow-pond","name":"Willow Pond","region":"greenhaven","kind":"pond","x":70,"z":322,"status":"exterior","desc":"A calm pond where the valley river comes to rest. Good for camping."},{"id":"willowbrook","name":"Willowbrook","region":"greenhaven","kind":"hamlet","x":170,"z":380,"status":"exterior","desc":"A small riverside hamlet beside Willow Pond.","style":"valley","n":6,"r":34},{"id":"golden-stag","name":"The Golden Stag","region":"greenhaven","kind":"tavern","x":85,"z":838,"status":"exterior","desc":"A welcoming inn on the south road.","style":"valley","r":20},{"id":"greenhaven-meadows","name":"Greenhaven Meadows","region":"greenhaven","kind":"meadow","x":-500,"z":900,"status":"exterior","desc":"Open countryside of rolling grass."},{"id":"briarwick-farms","name":"Briarwick Farms","region":"greenhaven","kind":"farm","x":420,"z":560,"status":"exterior","desc":"Fields and livestock that feed Briarwick.","style":"valley","r":40},{"id":"shepherds-hill","name":"Shepherd's Hill","region":"greenhaven","kind":"viewpoint","x":-603,"z":1443,"status":"exterior","desc":"A grassy summit with views across the valley."},{"id":"south-pass","name":"Southern Pass","region":"greenhaven","kind":"pass","x":0,"z":236,"status":"exterior","desc":"The valley's southern way out."},{"id":"north-pass","name":"Northern Pass","region":"greenhaven","kind":"pass","x":-62,"z":-236,"status":"exterior","desc":"The valley's northern way out, toward Dawnspire City."},{"id":"dawnspire-castle","name":"Dawnspire Castle","region":"crownlands","kind":"castle","x":142,"z":-116,"status":"complete","desc":"The royal castle above the valley."},{"id":"royal-archive","name":"Royal Archive","region":"crownlands","kind":"library","x":119,"z":-145,"status":"complete","desc":"Historical knowledge and realm research, inside the castle.","of":"dawnspire-castle"},{"id":"dawnspire-city","name":"Dawnspire City","region":"crownlands","kind":"city","x":402,"z":-894,"status":"exterior","desc":"The capital: walled districts below the castle's northern walls.","style":"royal","n":34,"r":120},{"id":"grand-bazaar","name":"Grand Bazaar","region":"crownlands","kind":"market","x":392,"z":-854,"status":"exterior","desc":"The capital's great market square.","of":"dawnspire-city"},{"id":"cathedral-of-dawn","name":"Cathedral of Dawn","region":"crownlands","kind":"cathedral","x":442,"z":-964,"status":"exterior","desc":"A soaring white cathedral.","of":"dawnspire-city"},{"id":"royal-academy","name":"Royal Academy","region":"crownlands","kind":"academy","x":322,"z":-964,"status":"exterior","desc":"Combat and magical education.","of":"dawnspire-city"},{"id":"kings-arena","name":"King's Arena","region":"crownlands","kind":"arena","x":540,"z":-960,"status":"exterior","desc":"Tournaments and competitions.","r":34},{"id":"royal-gardens","name":"Royal Gardens","region":"crownlands","kind":"garden","x":-37,"z":-893,"status":"exterior","desc":"Hedges, fountains and quiet paths.","r":40},{"id":"royal-vineyards","name":"Royal Vineyards","region":"crownlands","kind":"vineyard","x":705,"z":-1446,"status":"exterior","desc":"Terraced vines of the royal estates.","r":46},{"id":"crowns-rest","name":"Crown's Rest","region":"crownlands","kind":"tavern","x":-700,"z":-1560,"status":"exterior","desc":"A prestigious countryside inn.","style":"royal","r":22},{"id":"royal-catacombs","name":"Royal Catacombs","region":"crownlands","kind":"cave","x":380,"z":-1100,"status":"planned","desc":"Underground halls beneath the old crown."},{"id":"crown-watchtower","name":"Crown Watchtower","region":"crownlands","kind":"tower","x":-300,"z":-2170,"status":"exterior","desc":"A guard tower over the northern road.","r":16},{"id":"oakridge","name":"Oakridge","region":"whispering","kind":"village","x":-2470,"z":-1500,"status":"exterior","desc":"A woodworking and logging village.","style":"timber","n":10,"r":56},{"id":"woodland-workshop","name":"Woodland Workshop","region":"whispering","kind":"workshop","x":-2410,"z":-1540,"status":"planned","desc":"A master woodworker's workshop.","of":"oakridge"},{"id":"timberfall-camp","name":"Timberfall Camp","region":"whispering","kind":"camp","x":-3277,"z":-1148,"status":"exterior","desc":"An active logging settlement.","style":"timber","n":4,"r":30},{"id":"hunters-rest","name":"Hunter's Rest","region":"whispering","kind":"lodge","x":-3558,"z":-2442,"status":"exterior","desc":"A hunting lodge deep in the woods.","style":"timber","r":22},{"id":"elder-oak","name":"Elder Oak","region":"whispering","kind":"bigtree","x":-2855,"z":-2150,"status":"exterior","desc":"An enormous ancient tree.","r":24},{"id":"whispering-falls","name":"Whispering Falls","region":"whispering","kind":"falls","x":-3000,"z":-3000,"status":"exterior","desc":"A hidden waterfall on the Frostwind.","river":"frostwind","hidden":true,"riverIndex":12},{"id":"mossgrove","name":"Mossgrove","region":"whispering","kind":"grove","x":-2200,"z":-2300,"status":"exterior","desc":"Mushroom-rich woodland."},{"id":"fox-hollow","name":"Fox Hollow","region":"whispering","kind":"clearing","x":-3100,"z":-1000,"status":"exterior","desc":"A wildlife clearing."},{"id":"lost-cabin","name":"Lost Cabin","region":"whispering","kind":"ruin","x":-3900,"z":-1950,"status":"exterior","desc":"A mysterious abandoned cabin.","hidden":true,"r":14},{"id":"woodland-shrine","name":"Woodland Shrine","region":"whispering","kind":"shrine","x":-2600,"z":-2750,"status":"exterior","desc":"An ancient mossy shrine.","r":16},{"id":"green-lantern-inn","name":"Green Lantern Inn","region":"whispering","kind":"tavern","x":-1970,"z":-1300,"status":"exterior","desc":"A secluded forest tavern.","style":"timber","r":20},{"id":"silverwater","name":"Silverwater","region":"silverwater","kind":"town","x":1840,"z":710,"status":"exterior","desc":"The basin's fishing town on the lake's west shore.","style":"lakeside","n":16,"r":70},{"id":"fishermans-wharf","name":"Fisherman's Wharf","region":"silverwater","kind":"dock","x":1800,"z":690,"status":"exterior","desc":"Fishing supplies and mentorship.","of":"silverwater"},{"id":"drifting-lantern","name":"Drifting Lantern","region":"silverwater","kind":"tavern","x":1870,"z":760,"status":"exterior","desc":"A waterfront tavern.","of":"silverwater"},{"id":"silverwater-lake","name":"Silverwater Lake","region":"silverwater","kind":"lake","x":2450,"z":900,"status":"exterior","desc":"A wide freshwater lake."},{"id":"reedshore","name":"Reedshore","region":"silverwater","kind":"hamlet","x":3068,"z":1258,"status":"exterior","desc":"A small fishing hamlet among the reeds.","style":"lakeside","n":5,"r":30},{"id":"moonlit-island","name":"Moonlit Island","region":"silverwater","kind":"island","x":2600,"z":1010,"status":"exterior","desc":"A peaceful camping island."},{"id":"sunken-chapel","name":"Sunken Chapel","region":"silverwater","kind":"ruin","x":3058,"z":675,"status":"exterior","desc":"Ruins half under the water.","r":16},{"id":"silverwater-falls","name":"Silverwater Falls","region":"silverwater","kind":"falls","x":2360,"z":320,"status":"exterior","desc":"Where the Silverrun drops into the basin.","river":"silverrun","riverIndex":20},{"id":"boatbuilders-yard","name":"Boatbuilder's Yard","region":"silverwater","kind":"dock","x":2100,"z":1470,"status":"exterior","desc":"Boat construction and equipment.","r":22},{"id":"hidden-cove","name":"Hidden Cove","region":"silverwater","kind":"cove","x":2928,"z":465,"status":"exterior","desc":"A secluded inlet.","hidden":true},{"id":"wheatfield","name":"Wheatfield","region":"golden","kind":"village","x":-2600,"z":2400,"status":"exterior","desc":"The heart of the farming country.","style":"farm","n":11,"r":60},{"id":"harvest-square","name":"Harvest Square","region":"golden","kind":"market","x":-2600,"z":2400,"status":"exterior","desc":"Festivals and markets.","of":"wheatfield"},{"id":"master-chefs-kitchen","name":"Master Chef's Kitchen","region":"golden","kind":"workshop","x":-2640,"z":2360,"status":"planned","desc":"Cooking mentorship.","of":"wheatfield"},{"id":"suncrest-farm","name":"Suncrest Farm","region":"golden","kind":"farm","x":-3300,"z":2950,"status":"exterior","desc":"A large farming estate.","style":"farm","r":46},{"id":"goldenwind-mill","name":"Goldenwind Mill","region":"golden","kind":"windmill","x":-2150,"z":2950,"status":"exterior","desc":"A working windmill.","r":16},{"id":"applewood-orchard","name":"Applewood Orchard","region":"golden","kind":"orchard","x":-1890,"z":2200,"status":"exterior","desc":"Rows of fruit trees.","r":48},{"id":"honeybrook","name":"Honeybrook","region":"golden","kind":"hamlet","x":-3100,"z":1800,"status":"exterior","desc":"A beekeeping settlement.","style":"farm","n":5,"r":30},{"id":"old-granary","name":"Old Granary","region":"golden","kind":"granary","x":-2000,"z":3400,"status":"exterior","desc":"A historic grain store.","r":18},{"id":"shepherds-rest","name":"Shepherd's Rest","region":"golden","kind":"hamlet","x":-3700,"z":3300,"status":"exterior","desc":"A livestock community.","style":"farm","n":4,"r":30},{"id":"rusty-plough","name":"Rusty Plough","region":"golden","kind":"tavern","x":-1881,"z":2750,"status":"exterior","desc":"A countryside tavern.","style":"farm","r":20},{"id":"stonehaven","name":"Stonehaven","region":"ironridge","kind":"town","x":3097,"z":-2900,"status":"exterior","desc":"Mining and blacksmithing town.","style":"stone","n":15,"r":66},{"id":"deepforge","name":"Deepforge","region":"ironridge","kind":"workshop","x":3127,"z":-2860,"status":"planned","desc":"An advanced blacksmithing workshop.","of":"stonehaven"},{"id":"ironridge-quarry","name":"Ironridge Quarry","region":"ironridge","kind":"quarry","x":3762,"z":-3170,"status":"exterior","desc":"Major stone extraction.","r":40},{"id":"coppervein-caverns","name":"Coppervein Caverns","region":"ironridge","kind":"cave","x":3875,"z":-2699,"status":"planned","desc":"Mineral-rich caverns."},{"id":"ironheart-mine","name":"Ironheart Mine","region":"ironridge","kind":"mine","x":4178,"z":-2961,"status":"exterior","desc":"A deep mining complex.","r":20},{"id":"crystal-hollow","name":"Crystal Hollow","region":"ironridge","kind":"cave","x":4630,"z":-3900,"status":"planned","desc":"Crystal formations.","hidden":true},{"id":"stone-giants-pass","name":"Stone Giant's Pass","region":"ironridge","kind":"pass","x":3745,"z":-4122,"status":"exterior","desc":"A dangerous mountain trail."},{"id":"broken-bridge","name":"Broken Bridge","region":"ironridge","kind":"bridge","x":3280,"z":-2960,"status":"exterior","desc":"An abandoned crossing over the Silverrun.","river":"silverrun","riverIndex":1},{"id":"miners-refuge","name":"Miner's Refuge","region":"ironridge","kind":"tavern","x":3436,"z":-3207,"status":"exterior","desc":"A warm mountain inn.","style":"stone","r":20},{"id":"summit-watchtower","name":"Summit Watchtower","region":"ironridge","kind":"tower","x":4422,"z":-3500,"status":"exterior","desc":"A lookout on a high ridge.","r":14},{"id":"deep-below","name":"Deep Below","region":"ironridge","kind":"dungeon","x":4137,"z":-3275,"status":"planned","desc":"An extensive underground dungeon network."},{"id":"highwatch","name":"Highwatch","region":"highlands","kind":"fortress","x":-800,"z":-4370,"status":"exterior","desc":"A remote mountain fortress.","r":40},{"id":"northpass","name":"Northpass Village","region":"highlands","kind":"village","x":53,"z":-4042,"status":"exterior","desc":"A traveler settlement.","style":"highland","n":9,"r":50},{"id":"eagles-peak","name":"Eagle's Peak","region":"highlands","kind":"peak","x":-1478,"z":-5482,"status":"exterior","desc":"The highest accessible summit."},{"id":"cloudrest-lodge","name":"Cloudrest Lodge","region":"highlands","kind":"lodge","x":-1627,"z":-4151,"status":"exterior","desc":"An isolated mountain lodge.","style":"highland","r":20},{"id":"frostwind-pass","name":"Frostwind Pass","region":"highlands","kind":"pass","x":-2322,"z":-4745,"status":"exterior","desc":"A cold mountain route."},{"id":"giants-valley","name":"Giant's Valley","region":"highlands","kind":"valley","x":-285,"z":-5000,"status":"exterior","desc":"A secluded wilderness."},{"id":"highland-monastery","name":"Highland Monastery","region":"highlands","kind":"monastery","x":-1390,"z":-5199,"status":"exterior","desc":"A peaceful retreat.","r":30},{"id":"abandoned-fortress","name":"Abandoned Fortress","region":"highlands","kind":"ruin","x":650,"z":-4700,"status":"exterior","desc":"A former military stronghold.","r":34},{"id":"eagles-nest","name":"Eagle's Nest","region":"highlands","kind":"nest","x":-2823,"z":-5171,"status":"exterior","desc":"A rare wildlife habitat on the crags.","hidden":true},{"id":"skyfall-falls","name":"Skyfall Falls","region":"highlands","kind":"falls","x":-1400,"z":-4240,"status":"exterior","desc":"An enormous waterfall on the Frostwind.","river":"frostwind","riverIndex":1},{"id":"westport","name":"Westport","region":"westcoast","kind":"city","x":-4590,"z":-300,"status":"exterior","desc":"A major coastal trading city.","style":"coastal","n":28,"r":100},{"id":"westport-harbor","name":"Westport Harbor","region":"westcoast","kind":"dock","x":-4690,"z":-300,"status":"exterior","desc":"Large docks built for future ships.","of":"westport"},{"id":"salted-sail","name":"Salted Sail","region":"westcoast","kind":"tavern","x":-4570,"z":-250,"status":"exterior","desc":"A maritime tavern.","of":"westport"},{"id":"captains-guild","name":"Captain's Guild","region":"westcoast","kind":"guild","x":-4610,"z":-360,"status":"planned","desc":"Sailing equipment and knowledge.","of":"westport"},{"id":"gullhaven","name":"Gullhaven","region":"westcoast","kind":"village","x":-4697,"z":1329,"status":"exterior","desc":"A small fishing village.","style":"coastal","n":8,"r":46},{"id":"stormwatch-lighthouse","name":"Stormwatch Lighthouse","region":"westcoast","kind":"lighthouse","x":-4511,"z":748,"status":"exterior","desc":"A coastal landmark.","r":12},{"id":"smugglers-cove","name":"Smuggler's Cove","region":"westcoast","kind":"cove","x":-4575,"z":-1318,"status":"exterior","desc":"A hidden criminal settlement.","hidden":true,"style":"coastal","n":4,"r":26},{"id":"tidepool-beach","name":"Tidepool Beach","region":"westcoast","kind":"beach","x":-4512,"z":494,"status":"exterior","desc":"A peaceful shoreline."},{"id":"shipwreck-bay","name":"Shipwreck Bay","region":"westcoast","kind":"wreck","x":-4874,"z":2260,"status":"exterior","desc":"Wrecks on the rocks."},{"id":"forgotten-lighthouse","name":"Forgotten Lighthouse","region":"westcoast","kind":"lighthouse","x":-4804,"z":-2497,"status":"exterior","desc":"An abandoned lighthouse.","r":12,"ruined":true},{"id":"seabreak-cliffs","name":"Seabreak Cliffs","region":"westcoast","kind":"viewpoint","x":-4622,"z":-655,"status":"exterior","desc":"Scenic sea cliffs."},{"id":"hollowbrook","name":"Hollowbrook","region":"forgotten","kind":"village","x":2222,"z":-1089,"status":"exterior","desc":"A declining woodland settlement.","style":"ruined-light","n":8,"r":46},{"id":"forgotten-kingdom","name":"Forgotten Kingdom","region":"forgotten","kind":"ruin","x":3300,"z":-1550,"status":"exterior","desc":"Ruins of an ancient civilization.","r":60},{"id":"blackroot-forest","name":"Blackroot Forest","region":"forgotten","kind":"forest","x":3000,"z":-900,"status":"exterior","desc":"A dangerous woodland."},{"id":"abandoned-cathedral","name":"Abandoned Cathedral","region":"forgotten","kind":"cathedral","x":2578,"z":-1711,"status":"exterior","desc":"Overgrown religious ruins.","ruined":true,"r":30},{"id":"silent-village","name":"Silent Village","region":"forgotten","kind":"village","x":3740,"z":-1100,"status":"exterior","desc":"A deserted settlement.","style":"ruined","n":7,"r":40},{"id":"old-kings-tomb","name":"Old King's Tomb","region":"forgotten","kind":"tomb","x":3200,"z":-1950,"status":"planned","desc":"Burial chambers.","hidden":true},{"id":"wraithwood","name":"Wraithwood","region":"forgotten","kind":"forest","x":2200,"z":-1620,"status":"exterior","desc":"A supernatural woodland."},{"id":"forgotten-observatory","name":"Forgotten Observatory","region":"forgotten","kind":"observatory","x":4025,"z":-2175,"status":"exterior","desc":"An ancient astronomical structure.","r":16},{"id":"broken-crown","name":"Broken Crown","region":"forgotten","kind":"fortress","x":2805,"z":-699,"status":"exterior","desc":"A ruined fortress.","ruined":true,"r":36},{"id":"sealed-gateway","name":"Sealed Gateway","region":"forgotten","kind":"gateway","x":3950,"z":-1450,"status":"exterior","desc":"A mysterious realm portal, sealed.","hidden":true,"r":16},{"id":"eastwatch","name":"Eastwatch","region":"eastern","kind":"town","x":4745,"z":900,"status":"exterior","desc":"A fortified military town.","style":"fort","n":14,"r":66},{"id":"eastern-barracks","name":"Eastern Barracks","region":"eastern","kind":"barracks","x":4785,"z":860,"status":"exterior","desc":"Combat training.","of":"eastwatch"},{"id":"iron-arena","name":"Iron Arena","region":"eastern","kind":"arena","x":4500,"z":1150,"status":"exterior","desc":"Combat challenges.","r":30},{"id":"rangers-outpost","name":"Ranger's Outpost","region":"eastern","kind":"outpost","x":4915,"z":2100,"status":"exterior","desc":"Archery and tracking mentorship.","style":"fort","r":24},{"id":"bandits-ridge","name":"Bandit's Ridge","region":"eastern","kind":"camp","x":5323,"z":-111,"status":"exterior","desc":"A hostile settlement.","style":"fort","n":4,"r":28},{"id":"broken-shield-fort","name":"Broken Shield Fort","region":"eastern","kind":"fortress","x":5200,"z":1800,"status":"exterior","desc":"An abandoned fortress.","ruined":true,"r":34},{"id":"battlefields","name":"The Battlefields","region":"eastern","kind":"battlefield","x":4300,"z":1500,"status":"exterior","desc":"A historic battlefield."},{"id":"watchmans-rest","name":"Watchman's Rest","region":"eastern","kind":"tavern","x":4050,"z":700,"status":"exterior","desc":"A military roadside tavern.","style":"fort","r":20},{"id":"eastern-gate","name":"Eastern Gate","region":"eastern","kind":"gate","x":5405,"z":950,"status":"exterior","desc":"The major defensive entrance.","r":30},{"id":"borderlands-camp","name":"Borderlands Camp","region":"eastern","kind":"camp","x":5300,"z":2600,"status":"exterior","desc":"Military expeditions start here.","style":"fort","n":4,"r":26},{"id":"mistwick","name":"Mistwick","region":"mistlands","kind":"village","x":285,"z":3850,"status":"exterior","desc":"A raised wooden village on stilts.","style":"stilts","n":10,"r":52},{"id":"mossy-lantern","name":"Mossy Lantern","region":"mistlands","kind":"tavern","x":315,"z":3900,"status":"exterior","desc":"A marshland tavern.","of":"mistwick"},{"id":"lantern-marsh","name":"Lantern Marsh","region":"mistlands","kind":"marsh","x":750,"z":4300,"status":"exterior","desc":"Foggy wetlands."},{"id":"witchwood-cottage","name":"Witchwood Cottage","region":"mistlands","kind":"cottage","x":-270,"z":4200,"status":"exterior","desc":"Home of an alchemy mentor.","style":"stilts","r":16},{"id":"glowcap-grove","name":"Glowcap Grove","region":"mistlands","kind":"grove","x":900,"z":3800,"status":"exterior","desc":"Bioluminescent mushrooms."},{"id":"sinking-ruins","name":"Sinking Ruins","region":"mistlands","kind":"ruin","x":100,"z":4550,"status":"exterior","desc":"Structures slipping into the marsh.","r":22},{"id":"marshwater-crossing","name":"Marshwater Crossing","region":"mistlands","kind":"bridge","x":720,"z":3360,"status":"exterior","desc":"Wooden bridges over the Lowmere.","river":"silverwater-outflow","riverIndex":23},{"id":"herbalists-retreat","name":"Herbalist's Retreat","region":"mistlands","kind":"cottage","x":-550,"z":3700,"status":"exterior","desc":"Rare medicinal plants.","style":"stilts","r":16},{"id":"crooked-willow","name":"Crooked Willow","region":"mistlands","kind":"bigtree","x":470,"z":4600,"status":"exterior","desc":"An ancient twisted willow.","r":18},{"id":"wandering-flame","name":"Wandering Flame","region":"mistlands","kind":"wisp","x":1050,"z":4500,"status":"exterior","desc":"A rare magical phenomenon.","hidden":true},{"id":"elderhaven","name":"Elderhaven","region":"eldergrove","kind":"village","x":3139,"z":3756,"status":"exterior","desc":"A settlement around ancient trees.","style":"elven","n":9,"r":54},{"id":"grove-of-ancients","name":"Grove of the Ancients","region":"eldergrove","kind":"grove","x":3600,"z":4250,"status":"exterior","desc":"A sacred woodland."},{"id":"arcane-sanctuary","name":"Arcane Sanctuary","region":"eldergrove","kind":"sanctuary","x":3350,"z":3680,"status":"exterior","desc":"Advanced magical mentorship.","r":24},{"id":"moonwell","name":"Moonwell","region":"eldergrove","kind":"well","x":3042,"z":4258,"status":"exterior","desc":"A magical water source.","r":12},{"id":"living-tree","name":"Living Tree","region":"eldergrove","kind":"bigtree","x":3485,"z":4000,"status":"exterior","desc":"An enormous explorable tree.","r":28},{"id":"starfall-clearing","name":"Starfall Clearing","region":"eldergrove","kind":"clearing","x":3950,"z":3700,"status":"exterior","desc":"Where stars fall on clear nights."},{"id":"rune-circle","name":"Rune Circle","region":"eldergrove","kind":"stones","x":2995,"z":3750,"status":"exterior","desc":"A ritual site.","r":20},{"id":"enchanted-hollow","name":"Enchanted Hollow","region":"eldergrove","kind":"clearing","x":3700,"z":4550,"status":"exterior","desc":"Magical wildlife."},{"id":"forgotten-library","name":"Forgotten Library","region":"eldergrove","kind":"library","x":4085,"z":4200,"status":"exterior","desc":"Ancient knowledge.","r":22},{"id":"realm-nexus","name":"Realm Nexus","region":"eldergrove","kind":"gateway","x":3400,"z":4550,"status":"exterior","desc":"A complex connecting the realms (sealed for now).","r":28}]};

yield;
/* =====================================================================
   WORLD GENERATOR — deterministic, self-contained (also runs inside the streaming worker)
   Everything here must be pure: no THREE, no outer variables. The same source string is
   shipped to a Web Worker so terrain/vegetation are prepared off the main thread.
   The 12 regions blend into each other through soft, noise-warped borders; the sea lies west,
   mountain walls close the north, east and south edges, rivers run downhill to lakes, marsh and sea.
   ===================================================================== */
function WORLDGEN(seed,R){
 const S=seed|0;
 const h2=(x,y)=>{let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(S,982451653))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return(h>>>0)/4294967296};
 const vn=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y);let fx=x-ix,fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=h2(ix,iy),b=h2(ix+1,iy),c=h2(ix,iy+1),d=h2(ix+1,iy+1);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy};
 const fb=(x,y,o)=>{let v=0,a=.5,n=0;for(let i=0;i<o;i++){v+=a*vn(x,y);n+=a;x=x*2.03+17.1;y=y*2.03-9.7;a*=.5}return v/n};
 const rg=(x,y,o)=>{let v=0,a=.5,n=0;for(let i=0;i<o;i++){let q=1-Math.abs(vn(x,y)*2-1);q*=q;v+=a*q;n+=a;x=x*2.07+5.3;y=y*2.07+1.9;a*=.5}return v/n};
 const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
 const VB=R.valley,HALF=R.half,REG=R.regions,NR=REG.length;
 const vdist=(x,z)=>Math.hypot(Math.max(0,Math.abs(x)-VB),Math.max(0,Math.abs(z)-VB));
 // ---- regions: weighted, domain-warped Voronoi with soft blending (no square borders)
 const W=new Float32Array(NR);
 let rwx=NaN,rwz=NaN,rwb=0;   // memo: H, forest, waterAt and colouring all ask for the same point in a row
 function regionW(x,z){if(x===rwx&&z===rwz)return rwb;rwx=x;rwz=z;const wx=x+(fb(x/1600+3.1,z/1600-1.7,3)-.5)*1100,wz=z+(fb(x/1600-7.3,z/1600+5.9,3)-.5)*1100;let best=1e9,bi=0;
  for(let i=0;i<NR;i++){const r=REG[i],d=Math.hypot(wx-r.x,wz-r.z)/r.s;W[i]=d;if(d<best){best=d;bi=i}}
  let sum=0;for(let i=0;i<NR;i++){const w=Math.exp(-(W[i]-best)*9);W[i]=w;sum+=w}for(let i=0;i<NR;i++)W[i]/=sum;return rwb=bi}
 const regionAt=(x,z)=>REG[regionW(x,z)].id;
 const mix=k=>{let v=0;for(let i=0;i<NR;i++)v+=W[i]*REG[i][k];return v};
 // ---- coast, lake, marsh
 const C=R.coast,coastX=z=>C.x+(fb(z/1900+9.1,1.3,3)-.5)*C.amp;
 const cliffs=z=>ss(.56,.66,fb(z/1100-2.2,4.4,3));
 const L=R.lake,lakeR=(x,z)=>{const a=Math.atan2(z-L.z,x-L.x);return L.r*(.78+.44*fb(Math.cos(a)*1.6+4,Math.sin(a)*1.6-2,3))};
 const M=R.marsh;
 function landform(x,z,detail){
  regionW(x,z);const vd=vdist(x,z),near=ss(250,1500,vd);
  const E=mix('E'),A=mix('A'),Mt=mix('M')*near,wMarsh=W[M.region];
  const hills=fb(x/560-4.1,z/560+8.8,4)-.5,broad=fb(x/1500+1.7,z/1500-3.3,3);
  let h=E+A*hills*(.55+.9*broad);
  if(Mt>1){const r=rg(x/1250+2.2,z/1250-7.4,5);h+=Mt*(r*r*(.75+.5*broad))}
  if(detail)h+=(fb(x/60+.5,z/60-3.3,3)-.5)*4.5;
  // the north, east and south borders rise into impassable peaks; the west opens to the sea
  const e=Math.max(-z,x,z);if(e>HALF-560){const r=rg(x/900+5,z/900-2,4);h+=ss(HALF-560,HALF-60,e)*(430+r*260)}
  // marsh: flat wetland hovering around its water level with shallow pools
  if(wMarsh>.2)h+=(M.level+(fb(x/85+3,z/85-1,3)-.47)*3.2+(detail?(fb(x/14,z/14,2)-.5)*.5:0)-h)*ss(.25,.62,wMarsh);
  // lake basin with islands
  {const d=Math.hypot(x-L.x,z-L.z)-lakeR(x,z);if(d<260){const shore=L.level+.6+Math.max(0,d)*.07;let floor=L.level-1.4-6*ss(0,-260,d);
    for(const[ix,iz,ir]of L.islands){const di=Math.hypot(x-ix,z-iz);if(di<ir+40)floor=Math.max(floor,L.level+3.2-ss(ir*.5,ir+40,di)*(L.level+3.2-floor))}
    if(d<0)h=floor;else if(shore<h)h+=(shore-h)*(1-ss(0,260,d))}}
  // western sea: beaches, and cliffs in places
  {const d=x-coastX(z);if(d<420){const cl=cliffs(z),sea=-2-Math.min(14,Math.max(0,-d)*.045);
   if(d<0)h=sea;else{const cliffTop=Math.max(h,24+fb(z/300,7,2)*10),t=cl>.5?cliffTop:.6+d*.012,k=1-ss(0,cl>.5?16:240,d);h+=(t-h)*k}}}
  return h}
 // ---- handcrafted region data: settlement pads and roads keep the landscape walkable and consistent
 const sites=R.sites.map(s=>({...s,y:Math.max(s.minY??3,landform(s.x,s.z,false))}));
 // 256 m buckets so point queries only look at nearby segments / sites (keeps per-sample cost flat as the atlas grows)
 const GC=256,EMPTY=[],bucket=(items)=>{const m=new Map();for(const it of items)for(let j=Math.floor(it.z0/GC);j<=Math.floor(it.z1/GC);j++)for(let i=Math.floor(it.x0/GC);i<=Math.floor(it.x1/GC);i++){const k=i*4096+j;let b=m.get(k);if(!b)m.set(k,b=[]);b.push(it)}return m},
  cell=(m,x,z)=>m.get(Math.floor(x/GC)*4096+Math.floor(z/GC))||EMPTY;
 const segIndex=(polys,pad)=>bucket(polys.map((p,pi)=>{const segs=[];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];segs.push({pi,i,ax:a[0],az:a[1],bx:b[0],bz:b[1],x0:Math.min(a[0],b[0])-pad,x1:Math.max(a[0],b[0])+pad,z0:Math.min(a[1],b[1])-pad,z1:Math.max(a[1],b[1])+pad})}return segs}).flat());
 const roads=segIndex(R.roads.map(r=>r.pts||r),60);
 function nearSeg(idx,x,z){let m=1e9,best=null,bt=0;for(const s of cell(idx,x,z)){if(x<s.x0||x>s.x1||z<s.z0||z>s.z1)continue;const dx=s.bx-s.ax,dz=s.bz-s.az;let t=((x-s.ax)*dx+(z-s.az)*dz)/(dx*dx+dz*dz||1);t=t<0?0:t>1?1:t;const ex=s.ax+dx*t-x,ez=s.az+dz*t-z,d=Math.sqrt(ex*ex+ez*ez);if(d<m){m=d;best=s;bt=t}}return{d:m,s:best,t:bt}}
 const roadDist=(x,z)=>nearSeg(roads,x,z).d;
 const siteIdx=bucket(sites.map(s=>({...s,x0:s.x-s.r-70,x1:s.x+s.r+70,z0:s.z-s.r-70,z1:s.z+s.r+70})));
 function siteW(x,z){let w=0,y=0;for(const s of cell(siteIdx,x,z)){const d=Math.hypot(x-s.x,z-s.z);if(d>s.r+70)continue;const k=1-ss(s.r,s.r+70,d);if(k>w){w=k;y=s.y}}return[w,y]}
 // ---- rivers: beds only ever descend downstream; water sits 1.1 m above the bed
 const rivers=R.rivers.map(rv=>{const p=rv.pts,bed=[];let mn=1e9;for(const[x,z]of p){mn=Math.min(mn,landform(x,z,false)-2.8);bed.push(mn)}return{...rv,bed,water:bed.map(b=>b+1.1)}});
 const rsegs=segIndex(rivers.map(r=>r.pts),40);
 function riverAt(x,z){const q=nearSeg(rsegs,x,z);if(!q.s)return null;const rv=rivers[q.s.pi],i=q.s.i,t=q.t;return{d:q.d,bed:rv.bed[i]+(rv.bed[i+1]-rv.bed[i])*t,water:rv.water[i]+(rv.water[i+1]-rv.water[i])*t,w:rv.w||7}}
 function H(x,z){let h=landform(x,z,true);
  const rd=roadDist(x,z);if(rd<26){const k=(1-ss(3,26,rd))*.8;h+=(landform(x,z,false)-h)*k}
  const[w,y]=siteW(x,z);if(w>0)h+=(y-h)*w;
  const r=riverAt(x,z);if(r&&r.d<r.w+18){const bank=r.bed+(h-r.bed)*ss(r.w*.55,r.w+18,r.d);if(bank<h)h=bank}
  return h}
 // water surface at a point (sea, lake, marsh, river), or -1e9 where dry
 function waterAt(x,z){let w=-1e9;if(x<coastX(z)+500)w=0;if(Math.hypot(x-L.x,z-L.z)<L.r*1.3+80)w=Math.max(w,L.level);
  regionW(x,z);if(W[M.region]>.2)w=Math.max(w,M.level);const r=riverAt(x,z);if(r&&r.d<r.w+4)w=Math.max(w,r.water);return w}
 // ---- biomes
 function forest(x,z,h){regionW(x,z);const F=mix('F');return Math.min(1,F*(.35+1.1*ss(.38,.62,fb(x/640+3.3,z/640+5.1,4))))*(1-ss(170,300,h))}
 const steep=(x,z,e)=>{const a=H(x-e,z),b=H(x+e,z),c=H(x,z-e),d=H(x,z+e);return Math.hypot(b-a,d-c)/(2*e)};
 const REGMAP=REG.map(r=>r.map||[150,180,110]);
 return{H,landform,roadDist,siteW,forest,steep,vdist,sites,fb,h2,ss,regionW,regionAt,W,mix,waterAt,riverAt,rivers,coastX,lakeR,REGMAP,MARSH:M.region}}

/* Chunk data preparation (pure; worker + main thread). hFn gives terrain height; returns typed arrays. */
function PREP_CHUNK(G,hFn,i,j,size,segs){
 const step=size/segs,n=segs+1,B=segs+3,x0=i*size,z0=j*size;
 const hb=new Float32Array(B*B);for(let b=0;b<B;b++)for(let a=0;a<B;a++)hb[b*B+a]=hFn(x0+(a-1)*step,z0+(b-1)*step);
 const h=new Float32Array(n*n),nrm=new Float32Array(n*n*3),col=new Float32Array(n*n*3),mask=new Float32Array(n*n*2);
 const ss=G.ss;
 for(let b=0;b<n;b++)for(let a=0;a<n;a++){const k=b*n+a,x=x0+a*step,z=z0+b*step,hh=hb[(b+1)*B+a+1];h[k]=hh;
  const dx=hb[(b+1)*B+a+2]-hb[(b+1)*B+a],dz=hb[(b+2)*B+a+1]-hb[b*B+a+1];let nx=-dx,ny=2*step,nz=-dz;const L=Math.hypot(nx,ny,nz);nx/=L;ny/=L;nz/=L;nrm[k*3]=nx;nrm[k*3+1]=ny;nrm[k*3+2]=nz;
  G.regionW(x,z);const tr=G.mix('tr'),tg=G.mix('tg'),tb=G.mix('tb'),mw=G.W[G.MARSH];const rd=G.roadDist(x,z),fo=G.forest(x,z,hh),n1=G.fb(x*.06,z*.06,3);
  const sw0=G.siteW(x,z)[0],wl=G.waterAt(x,z),wet=wl>-1e8?ss(2.2,.3,hh-wl)*(1-ss(.15,.45,mw)*.85):0;
  let path=1-ss(2.2,4.2,rd);path=Math.max(path,sw0>.9?.55*ss(.45,.7,G.fb(x*.09,z*.09,2)):0,wet*.85);
  let rock=ss(.8,.64,ny);const snow=ss(330,410,hh+n1*40)*(1-sw0);rock=Math.max(rock,ss(280,350,hh+n1*50)*.85*ss(.97,.88,ny))*(1-sw0);
  mask[k*2]=path;mask[k*2+1]=rock;
  const v=.86+n1*.28;let r=v*tr,g=v*1.02*tg,bl=v*.95*tb;r*=1-fo*.24;g*=1-fo*.12;bl*=1-fo*.08;
  const alt=ss(60,180,hh)*.08;r+=alt;g+=alt*.6;bl+=alt*.9;
  if(wet>0){r+=(1.18-r)*wet*.7;g+=(1.08-g)*wet*.7;bl+=(.82-bl)*wet*.7}           // sand at shores
  if(snow>0){r+=(1.32-r)*snow;g+=(1.34-g)*snow;bl+=(1.38-bl)*snow}
  col[k*3]=r;col[k*3+1]=g;col[k*3+2]=bl}
 return{h,nrm,col,mask,n,step}}

/* Deterministic vegetation + props for a chunk. Returns flat arrays (worker-transferable).
   trees: x,y,z,scale,yaw,region  ·  rocks: x,y,z,scale,yaw  ·  grass: x,y,z,scale,yaw,type */
function PREP_VEG(G,hFn,i,j,size,density,grassOnly){
 const x0=i*size,z0=j*size;let s=(Math.imul(i,73856093)^Math.imul(j,19349663)^0x5bd1e995)|0;
 const R=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const trees=[],rocks=[],grass=[],ss=G.ss;const cell=8.5;
 if(!grassOnly)for(let b=0;b<size/cell;b++)for(let a=0;a<size/cell;a++){const x=x0+(a+.15+R()*.7)*cell,z=z0+(b+.15+R()*.7)*cell,h=hFn(x,z);
  const rd=G.roadDist(x,z);if(rd<6){R();R();continue}const sw=G.siteW(x,z)[0];if(sw>.05){R();R();continue}
  if(G.vdist(x,z)<8||h<G.waterAt(x,z)+.5){R();R();continue}
  const st=G.steep(x,z,1.5);const f=G.forest(x,z,h);const lone=.035*(1-ss(140,220,h));
  const p=(f*.85+lone)*density*(1-ss(.55,.9,st));const r1=R(),r2=R();
  if(r1<p){const ri=G.regionW(x,z);trees.push(x,h,z,.75+r2*.65,R()*6.283,ri)}
  else if(r1>.985&&st<.9)rocks.push(x,h,z,.5+r2*1.2,R()*6.283)}
 // ground cover: type comes from the region (0 grass,1 tall/reeds,2 flowers,3 forest fern,4 wheat,5 glow flowers)
 const gc=2.6;if(grassOnly)for(let b=0;b<size/gc;b++)for(let a=0;a<size/gc;a++){const x=x0+(a+R())*gc,z=z0+(b+R())*gc,r=R();
  if(r>.42*density)continue;const h=hFn(x,z);if(h>230)continue;const rd=G.roadDist(x,z);if(rd<3.5)continue;if(G.siteW(x,z)[0]>.85)continue;if(G.vdist(x,z)<4)continue;if(h<G.waterAt(x,z)+.15)continue;
  const f=G.forest(x,z,h);const k=R();G.regionW(x,z);const wheat=G.mix('wheat'),glow=G.mix('glow'),reed=G.mix('reed');
  const type=f>.5?(k<glow*.5?5:3):k<wheat?4:k<wheat+reed?1:k<.7?0:k<.84?1:k<.97?2:(glow>.3?5:2);
  grass.push(x,h,z,.75+R()*.5,R()*6.283,type)}
 return{trees:new Float32Array(trees),rocks:new Float32Array(rocks),grass:new Float32Array(grass)}}

/* Atlas raster for the world map: hill-shaded regional colours, water, forests (RGBA, n×n over the whole world). */
function ATLAS_RASTER(G,hFn,n,half){const px=new Uint8ClampedArray(n*n*4),st=half*2/n,h=new Float32Array((n+1)*(n+1));
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)h[j*(n+1)+i]=hFn(-half+i*st,-half+j*st);
 const pal=G.REGMAP;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-half+(i+.5)*st,z=-half+(j+.5)*st,k=j*(n+1)+i,hh=(h[k]+h[k+1]+h[k+n+1]+h[k+n+2])/4;
  const wl=G.waterAt(x,z);let r,g,b;
  if(wl>-1e8&&hh<wl-.2){const dpt=Math.min(1,(wl-hh)/12);r=96-40*dpt;g=150-50*dpt;b=196-30*dpt}
  else{const ri=G.regionW(x,z);let cr=0,cg=0,cb=0;for(let q=0;q<pal.length;q++){const w=G.W[q];cr+=w*pal[q][0];cg+=w*pal[q][1];cb+=w*pal[q][2]}
   const sh=(h[k]-h[k+n+2])/st*1.8,alt=G.ss(80,420,hh),f=G.forest(x,z,hh);
   r=cr*(1-f*.28);g=cg*(1-f*.18);b=cb*(1-f*.22);r+=(232-r)*alt*.7;g+=(226-g)*alt*.7;b+=(214-b)*alt*.7;
   const l=1+Math.max(-.35,Math.min(.35,sh));r*=l;g*=l;b*=l;if(wl>-1e8&&hh<wl+1.4){r=r*.5+112;g=g*.5+102;b=b*.5+70}}
  const o=(j*n+i)*4;px[o]=r;px[o+1]=g;px[o+2]=b;px[o+3]=255}
 return px}

yield;
/* =====================================================================
   WORLD CORE — configuration, handcrafted region data, spatial indexing
   The classic world is the Greenhaven valley. The expanded world (test) wraps that valley in a
   12 × 12 km overworld streamed in 256 m chunks. Turn it on in Settings → World, or with #bigworld.
   ===================================================================== */
const WORLD={big:false,seed:1337,chunk:256,size:12000,half:222,valley:250};
// The Overworld layout (regions, coast, lake, marsh, rivers, roads, every named location) is baked offline into WORLD_ATLAS.
const WORLD_REGION={valley:250,half:6000,regions:WORLD_ATLAS.regions,coast:WORLD_ATLAS.coast,lake:WORLD_ATLAS.lake,marsh:WORLD_ATLAS.marsh,rivers:WORLD_ATLAS.rivers,
 roads:WORLD_ATLAS.roads.map(r=>r.pts),sites:WORLD_ATLAS.locations.filter(l=>l.r&&!l.of&&l.status!=='complete'&&Math.max(Math.abs(l.x),Math.abs(l.z))>262).map(l=>({x:l.x,z:l.z,r:l.r}))};
// Filled by the streaming system once it exists; heightAt() falls back to the valley grid until then.
const OUTER={h:null};
// Shared resources exposed by the valley builders so streamed chunks reuse the same textures/materials/programs.
const SHARED={};

/* ---------- spatial hash: O(nearby) queries for colliders, surfaces, resources, gatherables, NPCs ---------- */
class SpatialHash{
 constructor(cell,id){this.c=cell;this.m=new Map();this.K='_q'+id;this.C='_c'+id;this.st=0;this.buf=[];this.n=0}
 add(o,x,z,r=0){const c=this.c,i0=Math.floor((x-r)/c),i1=Math.floor((x+r)/c),j0=Math.floor((z-r)/c),j1=Math.floor((z+r)/c),ks=[];
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=(i+32768)*65536+(j+32768);let b=this.m.get(k);if(!b)this.m.set(k,b=[]);b.push(o);ks.push(k)}o[this.C]=ks;this.n++;return o}
 remove(o){const ks=o[this.C];if(!ks)return;for(const k of ks){const b=this.m.get(k);if(!b)continue;const i=b.indexOf(o);if(i>=0){b[i]=b[b.length-1];b.pop()}if(!b.length)this.m.delete(k)}o[this.C]=null;this.n--}
 query(x,z,r,out=this.buf){out.length=0;const c=this.c,s=++this.st,K=this.K,i0=Math.floor((x-r)/c),i1=Math.floor((x+r)/c),j0=Math.floor((z-r)/c),j1=Math.floor((z+r)/c);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const b=this.m.get((i+32768)*65536+(j+32768));if(b)for(let q=0;q<b.length;q++){const o=b[q];if(o[K]!==s){o[K]=s;out.push(o)}}}return out}}
const COLGRID=new SpatialHash(16,'col'),SURFGRID=new SpatialHash(16,'surf'),RESGRID=new SpatialHash(16,'res'),GATHERGRID=new SpatialHash(16,'gat');
const COL_DYN=[];   // colliders that move (horses) are checked every time instead of being bucketed
const RESPAWN=new Set();
// Keep the arrays the rest of the game already uses, but index whatever is pushed into them.
function indexArray(arr,grid,radius){const push=arr.push;arr.push=function(...items){for(const o of items)grid.add(o,o.x,o.z,radius(o));return push.apply(this,items)};return arr}
function unindexFrom(arr,grid,o){const i=arr.indexOf(o);if(i>=0)arr.splice(i,1);grid.remove(o)}

yield;
/* =====================================================================
   GREENHAVEN VALLEY — world construction
   x = east, z = south. Spawn meadow in the south, highlands to the north.
   ===================================================================== */
const gauss=(x,z,cx,cz,s)=>Math.exp(-((x-cx)**2+(z-cz)**2)/(2*s*s));
const segDist=(px,pz,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1];let t=((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz||1);t=clamp(t,0,1);const ex=a[0]+dx*t-px,ez=a[1]+dz*t-pz;return[Math.sqrt(ex*ex+ez*ez),t]};
function polyDist(x,z,poly){let m=1e9,si=0,st=0;for(let i=0;i<poly.length-1;i++){const[d,t]=segDist(x,z,poly[i],poly[i+1]);if(d<m){m=d;si=i;st=t}}return{d:m,i:si,t:st}}
// smooth a coarse polyline into a winding one (Chaikin)
function wind(poly,iter=3){let p=poly;for(let k=0;k<iter;k++){const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(p[p.length-1]);p=o}return p}

/* ---------- key places ---------- */
const LOC={
 castle:{name:"Dawnspire Castle",x:142,z:-116,r:72,sub:"the crown above the valley"},
 meadow:{name:'Spawn Meadow',x:0,z:122,r:55,sub:'where every road begins'},
 village:{name:'Briarwick',x:136,z:38,r:46,sub:'smoke, bread and hammer-song'},
 forest:{name:'Pinewood Forest',x:-118,z:20,r:0,sub:'mind the quiet'},
 training:{name:'Training Grounds',x:142,z:122,r:20,sub:'swing until it feels right'},
 river:{name:'Old Stone Bridge',x:61,z:60,r:22,sub:'cold water, old planks'},
 cavern:{name:'The Old Mine',x:-126,z:-176,r:0,sub:'an abandoned shaft rich with ore'},
 portal:{name:'The First Gate',x:0,z:-152,r:26,sub:'it hums when no one listens'},
};
const BOUND=222;
const CASTLE_Y=12,CASTLE_CX=142,CASTLE_CZ=-116;
const castleGrade=z=>12+2*clamp((14-z)/7,0,1)+2*clamp((-8-z)/7,0,1);
const VAULT={x:170,z:-193,w:38,d:28,y:5};
const inVault=(x,z)=>Math.abs(x-VAULT.x)<VAULT.w/2-.15&&Math.abs(z-VAULT.z)<VAULT.d/2-.15;
const castleActions=[];
const PATHS=[
 wind([[0,150],[1,130],[-3,108],[6,84],[26,70],[45,62],[61,60],[82,57],[104,50],[122,42]]),          // meadow → bridge → village
 wind([[136,58],[139,84],[141,104]]),                                                                   // village → training
 wind([[-3,108],[-12,66],[2,28],[-14,-18],[8,-62],[-10,-100],[6,-126],[0,-142]]),                       // meadow → portal hill
 wind([[-3,108],[-32,96],[-58,84],[-78,98],[-102,82],[-118,46],[-106,4],[-92,-50],[-104,-104],[-104,-132]]), // forest trail → cave
 wind([[82,57],[72,6],[73,-56],[80,-104],[86,-128]]),                                                   // river path → waterfall
 wind([[122,42],[132,26],[150,32],[156,48],[146,62],[128,60],[122,42]],2),                              // village loop
 wind([[-118,46],[-148,30],[-160,58]]),wind([[-92,-50],[-64,-72]]),                                     // hidden clearing spurs
];
PATHS.push([[108,40],[126,40],[136,40],[151,40],[166,40]],[[136,22],[136,58],[136,70]],[[118,54],[154,54]],[[118,22],[154,22]]);
PATHS.push(wind([[136,22],[141,-10],[142,-45],[142,-72],[142,-91]],2));
if(WORLD.big)PATHS.push(wind([[0,150],[1,205],[0,252]],2),wind([[-10,-100],[-38,-140],[-60,-190],[-62,-252]],2));   // expanded world: roads leave through the southern and northern passes   // expanded world: the meadow road leaves through the southern pass
function pathDist(x,z){let m=1e9;for(const p of PATHS)for(let i=0;i<p.length-1;i++){const d=segDist(x,z,p[i],p[i+1])[0];if(d<m)m=d}return m}
const RIVER=wind([[80,-240],[77,-196],[76,-162],[74,-140],[64,-104],[55,-42],[63,18],[61,60],[57,104],[70,150],[63,200],[66,250]],3);
const CAVE=wind([[-104,-136],[-109,-150],[-117,-162],[-126,-174]],2),CAVE2=wind([[-126,-176],[-142,-173],[-151,-160]],2);
const CHAMBER={x:-127,z:-177,r:10.5};
const CLEARINGS=[[-118,46,13],[-92,-50,11],[-155,56,9],[-64,-72,9]];
const forestAmt=(x,z)=>{const edge=x+(vnoise(z*.025,3.3)-.5)*40;let f=sstep(-28,-62,edge)*(1-sstep(150,196,Math.abs(z)));
 for(const[cx,cz,r]of CLEARINGS)f*=sstep(r*.7,r+5,Math.hypot(x-cx,z-cz));f*=sstep(34,52,Math.hypot(x+126,z+168));return f};

/* ---------- height field ---------- */
function hBase(x,z){
 let h=fbm(x*.011+3,z*.011+9)*10-5+fbm(x*.045,z*.045)*1.8;
 h+=sstep(-30,-210,z)*15;                                            // northern highlands
 h+=7*sstep(-128,-156,z)*(1-sstep(20,70,Math.abs(x-74)));           // waterfall cliff near the river
 h+=25*gauss(x,z,0,-152,30);                                         // portal hill
 h+=21*gauss(x,z,-126,-172,38);                                      // cavern hill
 h+=(sstep(170,240,Math.abs(x))+sstep(175,240,Math.abs(z))*(WORLD.big?(z>0?1-(1-sstep(12,40,Math.abs(x)))*sstep(118,172,z):1-(1-sstep(14,42,Math.abs(x+62)))*sstep(-150,-200,z)):1))*34;      // rim of the valley (a pass to the south in the expanded world)
 h=h*(1-(1-sstep(40,85,Math.hypot(x,z-118)))*.55)+(1-sstep(40,85,Math.hypot(x,z-118)))*1;  // gentler meadow
 return h}
const PORTAL_TOP=hBase(0,-152)-1.2, VILLAGE_Y=1.2, TRAIN_Y=1.0;
// riverbed: follows the land, only ever descends downstream (makes the waterfall where the cliff drops)
const RS=[];{let acc=0;for(let i=0;i<RIVER.length;i++){if(i)acc+=Math.hypot(RIVER[i][0]-RIVER[i-1][0],RIVER[i][1]-RIVER[i-1][1]);RS.push({x:RIVER[i][0],z:RIVER[i][1],s:acc,bed:0})}
 let mn=1e9;for(const r of RS){r.bed=Math.min(mn,hBase(r.x,r.z)-2.6);mn=r.bed}for(const r of RS)r.water=r.bed+1.05}
const riverInfo=(x,z)=>{const q=polyDist(x,z,RIVER),a=RS[q.i],b=RS[q.i+1];return{d:q.d,bed:a.bed+(b.bed-a.bed)*q.t,water:a.water+(b.water-a.water)*q.t}};
const CAVE_FLOOR=hBase(-104,-136)-.3;
function hFinal(x,z){
 let h=hBase(x,z);
 const dV=Math.hypot(x-136,z-40);h+=(VILLAGE_Y-h)*(1-sstep(34,52,dV));
 const dT=Math.hypot(x-142,z-120);h+=(TRAIN_Y+.2-h)*(1-sstep(18,30,dT));
 const dc=Math.hypot(x-142,z+116);const castleEdge=Math.max(Math.abs(x-142),Math.abs(z+116));h+=(castleGrade(z+116)-h)*(1-sstep(46,70,castleEdge));
 const dP=Math.hypot(x,z+152);h+=(PORTAL_TOP-h)*(1-sstep(11,17,dP));
 const pd=pathDist(x,z);h-=fbm(x*.045,z*.045)*1.2*(1-sstep(2,6,pd))*sstep(37,48,castleEdge);
 const r=riverInfo(x,z);if(r.d<14)h=Math.min(h,r.bed+(h-r.bed)*sstep(3.2,10,r.d));
 const c1=polyDist(x,z,CAVE).d,c2=polyDist(x,z,CAVE2).d,cc=Math.hypot(x-CHAMBER.x,z-CHAMBER.z);
 const cs=Math.min(sstep(2.6,4.6,c1),sstep(2.4,4.2,c2),sstep(CHAMBER.r,CHAMBER.r+3,cc));
 if(cs<1)h=CAVE_FLOOR+(h-CAVE_FLOOR)*cs;
 const ve=Math.max(Math.abs(x-VAULT.x)/(VAULT.w/2+1),Math.abs(z-VAULT.z)/(VAULT.d/2+1));h+=(VAULT.y-h)*(1-sstep(1,1.35,ve));
 return h}

// One shared site manifest, evaluated before the terrain mesh or any scenery is built.
const BUILDING_SITES=[];
{const cx=142,cz=-116,Y=castleGrade,building=o=>BUILDING_SITES.push(o),heightAt=hFinal;
 const room=(x,z,w,d,h,type,name,extra={})=>building({x:cx+x,z:cz+z,y:Y(z),ry:0,w,d,h,type,name,castle:true,...extra});
 room(-31,25,14,12,4.6,'smith','Royal Armory',{sign:'ARMORY',chimney:true,roofColor:'#8799a9'});
 room(-13,25,13,12,4.4,'shop','Royal Merchant',{sign:'TRADE'});
 room(13,25,13,12,4.4,'tavern','The Crown and Lantern',{sign:'TAVERN',chimney:true});
 room(31,25,14,12,4.8,'barracks','Guard Barracks',{sign:'GUARDS',roofColor:'#8799a9'});
 room(0,-30,24,18,9,'royal','Dawnspire Throne Hall',{rh:5.5});
 room(-23,-29,13,16,7,'archive','Royal Archive',{mezz:true,roofColor:'#8799a9',sign:'ARCHIVE'});
 room(23,-29,13,16,7,'magic','Magic Tower',{mezz:true,roofColor:'#647e92',rh:5.3,sign:'MAGIC'});
 room(-36,-29,9,15,5.8,'chapel','Royal Chapel',{roofColor:'#8799a9',rh:3.6});
 room(36,-29,9,15,5.8,'council','Council Chamber');
 room(-27,-5,10,9,4.5,'banquet','Banquet Hall');
 room(27,-5,10,9,4.5,'kitchen','Royal Kitchen',{chimney:true});
 room(-27,7,10,7,4,'quarters','Servants’ Quarters',{roofColor:'#8799a9'});
 room(27,7,10,7,4,'gallery','Trophy Gallery');
 // 2 m south of their old spot: the chapel and council doors now open onto a 3.5 m forecourt instead of a 1 m gap
 room(-36,-15,9,6,4,'house','Royal Guest Chambers');
 room(36,-15,9,6,4,'house','Royal Chambers');
 building({x:cx-32,z:cz+51,y:heightAt(cx-32,cz+51),ry:0,w:8,d:6,h:3.7,type:'storage',castle:true,stone:true,name:'Stable Supplies',sign:'SUPPLIES'});
 building({x:cx+32,z:cz+51,y:heightAt(cx+32,cz+51),ry:0,w:8,d:6,h:3.7,type:'house',castle:true,stone:true,name:'Gate Guardhouse',sign:'GUARD'});
 building({x:136,z:16,ry:0,w:11,d:8,h:3.4,type:'tavern',stories:2,name:'The Gilded Goose',sign:'TAVERN',doorX:-1.5,stone:true});
 building({x:160,z:44,ry:-Math.PI/2,w:9,d:7,h:3.2,type:'smith',roofColor:'#a6b7c4',name:'Blacksmith',sign:'SMITHY',doorX:1.2,stone:true});
 building({x:112,z:30,ry:Math.PI/2+.25,w:8,d:6.5,h:3.1,type:'shop',roofColor:'#d4bf9b',name:'General Merchant',sign:'SHOP',doorX:-1});
 building({x:152,z:68,ry:Math.PI*.82,w:7,d:6,h:3,type:'house',name:'Miller\'s House'});
 building({x:120,z:64,ry:Math.PI*1.15,w:6.5,d:5.6,h:2.9,type:'house',name:'Weaver\'s Cottage'});
 building({x:98,z:50,ry:Math.PI*.55,w:6.4,d:5.4,h:2.9,type:'house',name:'Old Hal\'s House'});
 building({x:119,z:17,ry:0,w:7,d:6,h:3.1,type:'house',name:'Baker’s Cottage',roofColor:'#c9b499',sign:'BAKERY',stone:true});
 building({x:151,z:20,ry:0,w:8,d:6,h:3.2,type:'house',name:'Herbalist’s House',roofColor:'#b7a4a0',sign:'HERBS'});
 building({x:139,z:67,ry:Math.PI,w:8,d:6,h:3.1,type:'house',name:'Briarwick Lodge',roofColor:'#a9b0b4',stone:true});
}
for(const b of BUILDING_SITES){b.base=b.y??hFinal(b.x,b.z);b.c=Math.cos(b.ry);b.s=Math.sin(b.ry);}
function gradedBuildingHeight(x,z,h){let best=0,nearest=Infinity,target=h;
 for(const b of BUILDING_SITES){const dx=x-b.x,dz=z-b.z,lx=dx*b.c-dz*b.s,lz=dx*b.s+dz*b.c;
  const ex=Math.max(0,Math.abs(lx)-b.w/2),ez=Math.max(0,Math.abs(lz)-b.d/2),d=Math.hypot(ex,ez);
  // Keep a complete grid-cell apron level around the footprint, then feather into the landscape.
  const weight=1-sstep(2.65,5.6,d);const distance=Math.hypot(lx/b.w,lz/b.d);if(weight>best||(weight>0&&weight===best&&distance<nearest)){best=weight;nearest=distance;target=b.base;}}
 return h+(target-h)*best;
}

/* ---------- terrain grid (exact sampling used by gameplay) ---------- */
const TS=500,TN=200,TC=TS/TN,HG=new Float32Array((TN+1)*(TN+1)),MG=new Float32Array((TN+1)*(TN+1)*2);
for(let j=0;j<=TN;j++)for(let i=0;i<=TN;i++){const x=-TS/2+i*TC,z=-TS/2+j*TC;HG[j*(TN+1)+i]=gradedBuildingHeight(x,z,hFinal(x,z))}
function heightAt(x,z){if(OUTER.h&&(x<-TS/2||x>TS/2||z<-TS/2||z>TS/2))return OUTER.h(x,z);return heightGrid(x,z)}
function heightGrid(x,z){const fx=clamp((x+TS/2)/TC,0,TN-.001),fz=clamp((z+TS/2)/TC,0,TN-.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*(TN+1)+i;
 // match the mesh triangulation (PlaneGeometry splits each quad a-b-d / b-c-d)
 const a=HG[k],b=HG[k+TN+1],c=HG[k+TN+2],d=HG[k+1];
 return u+v<=1?a+(d-a)*u+(b-a)*v:c+(b-c)*(1-u)+(d-c)*(1-v)}
function maskAt(x,z){const i=clamp(Math.round((x+TS/2)/TC),0,TN),j=clamp(Math.round((z+TS/2)/TC),0,TN);return MG[(j*(TN+1)+i)*2]}

/* ---------- materials for the world ---------- */
const T2={
 cliff:ptex(32,(g,n,P)=>{P(0,0,'#6b677c',n,n);for(let y=0;y<n;y+=5){P(0,y,'#433435',n,1);for(let x=0;x<n;x++)if(hash(x,y)>.6)P(x,y+1,'#84a3bb')}for(let i=0;i<30;i++)P(rr(0,n)|0,rr(0,n)|0,'#514354',2,1);for(let i=0;i<10;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#44710f',3,1);P(x+1,y-1,'#699031')}}),
 plank:ptex(32,(g,n,P)=>{P(0,0,'#a0603a',n,n);for(let x=0;x<n;x+=6){P(x,0,'#5c3a26',1,n);for(let y=0;y<n;y++)if(hash(x,y)>.85)P(x+2,y,'#c07850',2,1)}for(let i=0;i<12;i++)P(rr(0,n)|0,rr(0,n)|0,'#712c28')}),
 cobble:ptex(32,(g,n,P)=>{P(0,0,'#514354',n,n);for(let y=0;y<n;y+=4)for(let x=(y/4%2)*3;x<n;x+=6){P(x+1,y+1,hash(x,y)>.5?'#84a3bb':'#6b677c',4,2);P(x+1,y+3,'#433435',4,1)}}),
 straw:ptex(32,(g,n,P)=>{P(0,0,'#c7af7d',n,n);for(let i=0;i<120;i++)P(rr(0,n)|0,rr(0,n)|0,hash(i,1)>.5?'#ab7e5d':'#f6d340',1,rr(2,4)|0)}),
 ore:ptex(32,(g,n,P)=>{P(0,0,'#514354',n,n);for(let i=0;i<40;i++)P(rr(0,n)|0,rr(0,n)|0,'#6b677c',2,2);for(let i=0;i<14;i++){const x=rr(0,n)|0,y=rr(0,n)|0,c=i%2?'#f6d340':'#97d8f0';P(x,y,c,2,1);P(x+1,y+1,'#ffffff')}}),
 target:ptex(32,(g,n,P)=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.hypot(x-15.5,y-15.5);P(x,y,r<3?'#f6d340':r<7?'#bb3c1b':r<11?'#e0ecf8':r<14?'#bb3c1b':'#c7af7d')}}),
 rug:ptex(32,(g,n,P)=>{P(0,0,'#712c28',n,n);for(let y=0;y<n;y+=4)P(0,y,'#bb3c1b',n,1);for(let x=0;x<n;x+=8)P(x,0,'#c7af7d',1,n)}),
 water:(()=>{const t=ptex(32,(g,n,P)=>{P(0,0,'#2f99b0',n,n);for(let i=0;i<70;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#196ac0',rr(2,5)|0,1)}for(let i=0;i<34;i++){const x=rr(0,n)|0,y=rr(0,n)|0;P(x,y,'#97d8f0',rr(1,4)|0,1)}for(let i=0;i<10;i++)P(rr(0,n)|0,rr(0,n)|0,'#e0ecf8',2,1)});return t})(),
 fall:(()=>{const t=ptex(32,(g,n,P)=>{P(0,0,'#97d8f0',n,n);for(let x=0;x<n;x++){const o=hash(x,3)*n|0;for(let y=0;y<n;y+=1)if(((y+o)%9)<3)P(x,y,hash(x,y)>.5?'#e0ecf8':'#2f99b0')}});return t})(),
};
const MAT2={
 terrain:null,cliff:pmat({tex:T2.cliff}),plank:pmat({tex:T2.plank}),cobble:pmat({tex:T2.cobble}),straw:pmat({tex:T2.straw}),ore:pmat({tex:T2.ore}),target:pmat({tex:T2.target,mode:'uv'}),rug:pmat({tex:T2.rug}),
 iron:pmat({color:'#514354'}),cloth:pmat({color:'#bb3c1b'}),blue:pmat({color:'#1d4384'}),cream:pmat({color:'#e0ecf8'}),gold:pmat({color:'#f6d340'}),dirt:pmat({tex:T.dirt}),
 win:new THREE.MeshBasicMaterial({color:'#2a4a7a'}),glowW:new THREE.MeshBasicMaterial({color:'#f8a050'}),ember:new THREE.MeshBasicMaterial({color:'#f27325'}),flame:new THREE.MeshBasicMaterial({color:'#f6d340'}),
 crystalA:new THREE.MeshBasicMaterial({color:'#97d8f0'}),crystalB:new THREE.MeshBasicMaterial({color:'#7a4fb0'}),
 water:pmat({tex:T2.water,mode:'uv'}),fall:pmat({tex:T2.fall,mode:'uv'}),
};
for(const t of[T2.water,T2.fall]){t.minFilter=THREE.NearestMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true}
/* ---------- terrain mesh ---------- */
SHARED.valleyStart=scene.children.length;   // everything added from here to the backdrop belongs to the valley region
{const g=new THREE.PlaneGeometry(TS,TS,TN,TN);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),mask=new Float32Array(p.count*2);
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),ii=Math.round((x+TS/2)/TC),jj=Math.round((z+TS/2)/TC);p.setY(i,HG[jj*(TN+1)+ii])}
 g.computeVertexNormals();const nrm=g.attributes.normal;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),ii=Math.round((x+TS/2)/TC),jj=Math.round((z+TS/2)/TC);
  const pd=pathDist(x,z),rv=riverInfo(x,z),fo=forestAmt(x,z),dV=Math.hypot(x-136,z-40),dT=Math.hypot(x-142,z-120);
  const cave=Math.min(polyDist(x,z,CAVE).d-2,polyDist(x,z,CAVE2).d-2,Math.hypot(x-CHAMBER.x,z-CHAMBER.z)-CHAMBER.r)<1;
  let path=1-sstep(1.2,2.4,pd);path=Math.max(path,1-sstep(9,13,dV),(1-sstep(10,12,Math.abs(x-142)))*(1-sstep(8,10,Math.abs(z-122))));
  if(rv.d<6)path=Math.max(path,(1-sstep(3,6,rv.d))*.75);
  let rock=sstep(.8,.66,nrm.getY(i));if(cave){rock=nrm.getY(i)<.8?1:0;path=Math.max(path,rock?0:1)}if(Math.hypot(x,z+152)<12)rock=Math.max(rock,.3);
  if(Math.abs(x)>BOUND+8||Math.abs(z)>BOUND+8)rock=Math.max(rock,sstep(.9,.75,nrm.getY(i)));
  mask[i*2]=path;mask[i*2+1]=rock;MG[(jj*(TN+1)+ii)*2]=path;MG[(jj*(TN+1)+ii)*2+1]=rock;
  const v=.86+fbm(x*.06,z*.06)*.28;let r=v,gg=v*1.02,b=v*.95;
  r*=1-fo*.22;gg*=1-fo*.12;b*=1-fo*.08;                       // darker forest floor
  const hi=sstep(-40,-160,z)*.08;r+=hi;gg+=hi*.6;              // fresher highland light
  col.set([r,gg,b],i*3)}
 g.setAttribute('aMask',new THREE.BufferAttribute(mask,2));g.setAttribute('color',new THREE.BufferAttribute(col,3));
 MAT2.terrain=pmat({tex:T.grass,terrain:T.dirt,rock:T2.cliff,vc:true,color:'#e9f6ec'});
 const t=new THREE.Mesh(g,MAT2.terrain);t.receiveShadow=true;t.castShadow=true;scene.add(t)}

/* ---------- helpers: collision, surfaces, merging, chunked instancing ---------- */
const colliders=[];const surfaces=[];const NO_GRASS=[];
const addCol=(x,z,r,tag)=>{const c={t:'c',x,z,r,on:true,tag};colliders.push(c);if(tag==='horse')COL_DYN.push(c);else COLGRID.add(c,x,z,r);return c};
const addBox=(x,z,hx,hz,rot=0,tag)=>{const c={t:'b',x,z,hx,hz,rot,on:true,tag};colliders.push(c);COLGRID.add(c,x,z,Math.hypot(hx,hz));return c};
// colliders near a point (static buckets + the few moving ones). Returns a shared buffer: use it before querying again.
function collidersNear(x,z,r){const o=COLGRID.query(x,z,r);for(const c of COL_DYN)o.push(c);return o}
function removeCollider(c){const i=colliders.indexOf(c);if(i>=0)colliders.splice(i,1);COLGRID.remove(c)}
const addSurf=(x,z,hx,hz,rot,y)=>{const s={x,z,hx,hz,rot,y};surfaces.push(s);SURFGRID.add(s,x,z,Math.hypot(hx,hz))};
const inBox=(px,pz,b,pad=0)=>{const dx=px-b.x,dz=pz-b.z,c=Math.cos(b.rot),s=Math.sin(b.rot),lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<=b.hx+pad&&Math.abs(lz)<=b.hz+pad};
function groundAt(x,z,curY=1e9){let h=heightAt(x,z);for(const s of SURFGRID.query(x,z,0))if(s.y>h&&s.y<=curY+.65&&inBox(x,z,s))h=s.y;return h}
const shade=o=>{o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return o};
// local box helper: adds a mesh at (x,y,z) inside a parent with size and optional rotation
const box=(par,mat,w,h,d,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m};
const cyl=(par,mat,rt,rb,h,x,y,z,seg=8,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m};
// merge every mesh that shares a material into one draw call (static scenery)
function merged(root){root.updateMatrixWorld(true);const buckets=new Map(),keep=[];
 const walk=o=>{for(const c of o.children.slice()){if(c.userData.keep||c.isInstancedMesh||(c.isMesh&&(!c.geometry.attributes.uv||!c.geometry.attributes.normal||c.material.vertexColors))){keep.push(c);continue}
  if(c.isMesh){let b=buckets.get(c.material);if(!b)buckets.set(c.material,b=[]);b.push(c)}walk(c)}};walk(root);
 const out=new THREE.Group();
 for(const[m,list]of buckets){let n=0;const gs=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);n+=g.attributes.position.count;return g});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),UV=new Float32Array(n*2);let off=0;
  for(const g of gs){P.set(g.attributes.position.array,off*3);N.set(g.attributes.normal.array,off*3);UV.set(g.attributes.uv.array,off*2);off+=g.attributes.position.count;g.dispose()}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(UV,2));G.computeBoundingSphere();
  const mesh=new THREE.Mesh(G,m);mesh.castShadow=!list[0].userData.noShadow;mesh.receiveShadow=true;out.add(mesh)}
 for(const k of keep){k.matrixWorld.decompose(k.position,k.quaternion,k.scale);if(!k.userData.noShadow)shade(k);out.add(k)}
 return out}
// instanced scatter split into spatial chunks so the camera and shadow passes can cull them
const LODS=[];const treeInstances=new Map();let registerTrees=false,registerGather=false;const gatherInstances=new Map();
function chunked(items,makeGeo,mat,place,{shadow=false,size=90,depthMat=null,tint=null,near=1e9,far=0,grass=0}={}){
 const map=new Map();for(const it of items){const k=Math.floor(it.x/size)+','+Math.floor(it.z/size);if(!map.has(k))map.set(k,[]);map.get(k).push(it)}
 const o=new THREE.Object3D();o.rotation.order='YXZ';const out=[];
 for(const list of map.values()){const geo=makeGeo(list);const im=new THREE.InstancedMesh(geo,mat,list.length);let cx=0,cy=0,cz=0;
  list.forEach((it,i)=>{place(o,it);o.updateMatrix();im.setMatrixAt(i,o.matrix);if(registerTrees){const k=it.x+","+it.z;let a=treeInstances.get(k);if(!a)treeInstances.set(k,a=[]);a.push({im,i,m:o.matrix.clone()})}if(registerGather){const k=it.x+","+it.z;let a=gatherInstances.get(k);if(!a)gatherInstances.set(k,a=[]);a.push({im,i})}if(tint)im.setColorAt(i,tint(it));cx+=o.position.x;cy+=o.position.y;cz+=o.position.z});
  cx/=list.length;cy/=list.length;cz/=list.length;let r=0;list.forEach((it,i)=>{place(o,it);r=Math.max(r,Math.hypot(o.position.x-cx,o.position.y-cy,o.position.z-cz))});
  geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,cy,cz),r+14);im.castShadow=shadow;im.receiveShadow=true;if(depthMat)im.customDepthMaterial=depthMat;scene.add(im);out.push(im);
  if(near<1e9||far>0)LODS.push({m:im,c:geo.boundingSphere.center,r:r,near,far,base:near,grass})}
 return out}
function crossQuad(w,h){const g=new THREE.BufferGeometry(),P=[],UV=[],N=[],I=[];
 for(let k=0;k<2;k++){const a=k*Math.PI/2,c=Math.cos(a)*w/2,s=Math.sin(a)*w/2,b=P.length/3;
  P.push(-c,0,-s, c,0,s, c,h,s, -c,h,-s);UV.push(0,0,1,0,1,1,0,1);N.push(0,1,0,0,1,0,0,1,0,0,1,0);I.push(b,b+1,b+2,b,b+2,b+3)}
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
function signTex(text,bg='#5c3a26',fg='#f6d340'){const cv=document.createElement('canvas');cv.width=64;cv.height=16;const g=cv.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,64,16);g.fillStyle='#1f110f';g.fillRect(0,15,64,1);
 g.fillStyle=fg;g.font='bold 10px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(text,32,8.5);const t=new THREE.CanvasTexture(cv);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return t}
const freeSpot=(x,z,minPath=2.4)=>Math.max(Math.abs(x-142),Math.abs(z+116))>53&&!inVault(x,z)&&Math.hypot(x-VAULT.x,z-VAULT.z)>26&&pathDist(x,z)>minPath&&riverInfo(x,z).d>8&&Math.abs(x)<BOUND&&Math.abs(z)<BOUND;

// cutaway: discard fragments above a world height (walls of the building you're standing in)
const wallEye={value:new THREE.Vector3()},wallTarget={value:new THREE.Vector3()};
function cutMat(m,u){const prev=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=(sh,r)=>{if(prev)prev.call(m,sh,r);sh.uniforms.uCut=u;sh.uniforms.wallEye=wallEye;sh.uniforms.wallTarget=wallTarget;
 sh.vertexShader='varying vec3 vCutPos;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvCutPos=(modelMatrix*vec4(transformed,1.)).xyz;').replace('/*PV*/','/*PV*/');
 sh.fragmentShader='uniform float uCut;uniform vec3 wallEye,wallTarget;varying vec3 vCutPos;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(uCut<10000.){vec3 ray=wallEye-wallTarget;float t=dot(vCutPos-wallTarget,ray)/max(dot(ray,ray),.001);vec3 delta=vCutPos-wallTarget-ray*t;float radius=.5+max(t,0.)*.28;if(t>.035&&t<.98&&length(delta)<radius)discard;}')};
 m.customProgramCacheKey=()=>(k?k.call(m):'')+'|cut';m.needsUpdate=true;return m}
function privateCut(root,u){const map=new Map();root.traverse(o=>{if(!o.isMesh)return;let nm=map.get(o.material);if(!nm){const m=o.material;
  nm=m.isMeshBasicMaterial?new THREE.MeshBasicMaterial({color:m.color}):pmat({tex:m.map||undefined,color:m.map?'#ffffff':'#'+m.color.getHexString()});if(m.isMeshBasicMaterial)nm.color=m.color;cutMat(nm,u);map.set(o.material,nm)}o.material=nm})}
/* ---------- interactive bits registered by the areas ---------- */
const DOORS=[],INTERIORS=[],SMOKERS=[],DUMMIES=[],TORCHES=[],GLOWS=[],NPC_SPOTS=[],GATHER=indexArray([],GATHERGRID,()=>0),WINDOWS=[];

/* ---------- reusable props ---------- */
function barrel(par,x,y,z){const b=cyl(par,MAT.wood,.32,.32,.8,x,y+.4,z,10);cyl(par,MAT2.iron,.335,.335,.06,x,y+.18,z,10);cyl(par,MAT2.iron,.335,.335,.06,x,y+.62,z,10);return b}
function crate(par,x,y,z,s=.6,ry=0){const b=box(par,MAT.wood,s,s,s,x,y+s/2,z,0,ry,0);box(par,MAT2.plank,s*1.02,s*.12,s*1.02,x,y+s*.85,z,0,ry,0);return b}
function table(par,x,y,z,w=1.6,d=.9,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);box(g,MAT2.plank,w,.1,d,0,.78,0);for(const sx of[-1,1])for(const sz of[-1,1])box(g,MAT.wood,.1,.75,.1,sx*(w/2-.1),.38,sz*(d/2-.1));return g}
function stool(par,x,y,z){cyl(par,MAT.wood,.2,.2,.08,x,y+.48,z,8);for(let k=0;k<3;k++){const a=k*2.09;cyl(par,MAT.wood,.03,.04,.46,x+Math.cos(a)*.12,y+.23,z+Math.sin(a)*.12,4)}}
function bed(par,x,y,z,ry){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);box(g,MAT.wood,1,.35,2,0,.18,0);box(g,MAT2.cream,.9,.14,1.85,0,.42,0);box(g,MAT2.blue,.92,.16,1.2,0,.45,.3);box(g,MAT2.cream,.6,.12,.35,0,.55,-.7);box(g,MAT.wood,1,.8,.1,0,.4,-1);return g}
function shelf(par,x,y,z,ry,goods=true){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);for(const sx of[-.7,.7])box(g,MAT.wood,.08,2,.4,sx,1,0);
 for(const yy of[.3,.9,1.5]){box(g,MAT2.plank,1.5,.06,.4,0,yy,0);if(goods)for(let k=0;k<4;k++){const c=[MAT2.cloth,MAT2.blue,MAT2.gold,MAT.leaf,MAT2.cream][(k+yy*7|0)%5];box(g,c,.22,.22+hash(k,yy)*.15,.22,-.5+k*.33,yy+.14,0)}}return g}
function lamppost(par,x,y,z){box(par,MAT.wood,.14,2.6,.14,x,y+1.3,z);box(par,MAT.wood,.6,.08,.08,x+.25,y+2.55,z);const l=box(par,MAT2.glowW,.24,.3,.24,x+.5,y+2.3,z);l.userData.keep=true;l.userData.noShadow=true;GLOWS.push(l)}
function fenceLine(par,pts,y0=null){for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/2.2));
  for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,x0=a[0]+(b[0]-a[0])*t0,z0=a[1]+(b[1]-a[1])*t0,x1=a[0]+(b[0]-a[0])*t1,z1=a[1]+(b[1]-a[1])*t1,h0=heightAt(x0,z0),h1=heightAt(x1,z1);
   box(par,MAT.wood,.16,1.15,.16,x0,h0+.5,z0,0,0,rr(-.05,.05));const ang=Math.atan2(z1-z0,x1-x0),cx=(x0+x1)/2,cz=(z0+z1)/2,ch=(h0+h1)/2,len=Math.hypot(x1-x0,z1-z0);
   for(const yy of[.45,.85])box(par,MAT.wood,len+.05,.11,.07,cx,ch+yy,cz,0,-ang,Math.atan2(h1-h0,len));
   addBox(cx,cz,len/2,.12,-ang,'fence')}
  const e=pts[pts.length-1];box(par,MAT.wood,.16,1.15,.16,e[0],heightAt(e[0],e[1])+.5,e[1])}}
function rock(par,x,z,k,sink=.2,mat=MAT.stone){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(k,0),mat);m.position.set(x,heightAt(x,z)+k*sink,z);m.scale.set(1+hash(x,z)*.4,.55+hash(z,x)*.3,1+hash(x+1,z)*.3);m.rotation.set(rr(0,3),rr(0,3),rr(0,3));m.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(m);m.position.y+=heightAt(x,z)-bounds.min.y-k*.12;par.add(m);return m}


yield;
/* =====================================================================
   1. SPAWN MEADOW
   ===================================================================== */
{const G=new THREE.Group();
 // great oak
 {const g=new THREE.Group(),ox=-15,oz=112;const tg=new THREE.CylinderGeometry(.7,1.25,6.5,12,8);const p=tg.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x)+y*.12,r=Math.hypot(x,z)*(1+.18*Math.sin(a*4+y));p.setXYZ(i,Math.cos(a)*r,y,Math.sin(a)*r)}
  tg.computeVertexNormals();const tr=new THREE.Mesh(tg,MAT.bark);tr.position.y=3;g.add(tr);
  for(let i=0;i<5;i++){const a=i/5*6.28;cyl(g,MAT.bark,.25,.45,3.2,Math.cos(a)*1.1,6,Math.sin(a)*1.1,6,Math.sin(a)*.7,0,-Math.cos(a)*.7)}
  for(let i=0;i<5;i++){const a=i/5*6.28+.4;cyl(g,MAT.bark,.2,.55,2.2,Math.cos(a)*1.3,.25,Math.sin(a)*1.3,6,Math.sin(a)*1.1,0,-Math.cos(a)*1.1)}
  const blobs=[[0,8.6,0,3.6],[-2.6,7.4,1,2.7],[2.6,7.6,-.6,2.8],[.6,7.2,2.5,2.5],[-.8,7.5,-2.6,2.6],[1.4,10.2,.4,2.2],[-1.6,9.8,-.6,2.3]];
  const cards=[];for(const[x,y,z,r]of blobs){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(r,2),MAT.leaf);b.position.set(x,y,z);b.scale.y=.82;g.add(b);
   for(let k=0;k<26;k++){const v=new THREE.Vector3(rr(-1,1),rr(-.6,1),rr(-1,1)).normalize();cards.push([x+v.x*r*.95,y+v.y*r*.8,z+v.z*r*.95,rr(0,6)])}}
  const im=new THREE.InstancedMesh(crossQuad(1.3,1.3),pmat({tex:CT.leafCard,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,wind:.12}),cards.length),o=new THREE.Object3D();
  cards.forEach(([x,y,z,r],i)=>{o.position.set(x,y-.6,z);o.rotation.set(rr(-.4,.4),r,rr(-.4,.4));o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;im.castShadow=true;g.add(im);
  g.position.set(ox,heightAt(ox,oz)-.3,oz);G.add(g);addCol(ox,oz,1.6,'oak')}
 // standing stone + small stone circle
 {const s=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.6,.7,2,4,2),MAT.rune);const p=s.geometry.attributes.position;for(let i=0;i<p.count;i++){p.setX(i,p.getX(i)*(1-.12*(p.getY(i)+1.3)/2.6)+hash(i,1)*.06);p.setZ(i,p.getZ(i)+hash(i,2)*.06)}
  s.geometry.computeVertexNormals();s.rotation.set(.05,.5,-.06);s.position.set(9,heightAt(9,104)+1.15,104);G.add(s);addCol(9,104,.8,'stone');
  for(let k=0;k<5;k++){const a=k*1.25+.3,x=9+Math.cos(a)*4.5,z=104+Math.sin(a)*4.5;rock(G,x,z,.45,.1,MAT.rune)}}
 // abandoned cottage: sagging roof with a hole, boarded window, overgrown
 {const g=new THREE.Group(),cx=24,cz=98,ry=-.5,y0=heightAt(cx,cz);g.position.set(cx,y0-.1,cz);g.rotation.y=ry;
  box(g,MAT.stone,5.4,.6,4.4,0,0,0);box(g,MAT.plaster,5,3,.25,0,1.6,-2);box(g,MAT.plaster,.25,3,4,-2.4,1.6,0);box(g,MAT.plaster,.25,2.2,4,2.4,1.2,0);
  box(g,MAT.plaster,1.6,3,.25,-1.7,1.6,2);box(g,MAT.plaster,2.2,2.4,.25,1.3,1.3,2);
  for(const xx of[-2.45,2.45])for(const zz of[-2,2])box(g,MAT.wood,.22,3.2,.22,xx,1.6,zz);
  box(g,MAT.roof,5.8,.3,2.8,0,3.7,-1.05,-.68,0,0);const r2=box(g,MAT.roof,3.2,.3,2.6,-1.2,3.5,1.1,.85,0,.12);
  box(g,MAT.wood,1.1,.12,.08,1.3,1.6,2.15,0,0,.4);box(g,MAT.wood,1.1,.12,.08,1.3,1.3,2.15,0,0,-.3);
  box(g,MAT.wood,.9,1.8,.1,-.35,.95,2.4,0,.8,0);           // fallen door
  box(g,MAT2.plank,3.2,.1,1.2,.6,.05,.8,0,.2,.08);
  crate(g,1.2,0,-1.2,.6,.3);barrel(g,-1.5,0,-1.1);
  G.add(g);const c=Math.cos(ry),s=Math.sin(ry);const W=(lx,lz,hx,hz)=>addBox(cx+lx*c+lz*s,cz-lx*s+lz*c,hx,hz,ry,'cottage');
  W(0,-2,2.6,.2);W(-2.4,0,.2,2.1);W(2.4,0,.2,2.1);W(-1.7,2,.8,.2);W(1.3,2,1.1,.2)}
 // fence ruins along the old field
 fenceLine(G,[[-10,128],[-18,126],[-26,130],[-30,138]]);fenceLine(G,[[30,118],[38,112],[44,116]]);
 // campfire ring (cold), rocks, bushes
 for(let k=0;k<8;k++){const a=k*.785;rock(G,6+Math.cos(a)*.8,132+Math.sin(a)*.8,.22,.1)}cyl(G,MAT.bark,.07,.07,1,6,heightAt(6,132)+.12,132,5,Math.PI/2,0,.4);
 for(let k=0;k<30;k++){const a=rr(0,6.28),r=rr(8,55),x=Math.cos(a)*r,z=122+Math.sin(a)*r;if(freeSpot(x,z))rock(G,x,z,rr(.3,1.1))}
 scene.add(merged(G))}


yield;
/* =====================================================================
   STAGE C — interiors that people live in.
   building() calls furnishExtra() for every building: each named home or business gets furniture
   that fits its occupants, solid collision for the big pieces, and "living spots" (beds, seats,
   door thresholds) that the NPC routines and the player's sitting/sleeping use.
   ===================================================================== */
const LIVING={beds:[],seats:[],bld:{},lights:[],fires:[]};
function furnishExtra(o,I,y0,fy,W,D,dx,WG){const c=Math.cos(o.ry),s=Math.sin(o.ry);const wp=(lx,lz)=>[o.x+lx*c+lz*s,o.z-lx*s+lz*c];
 const col=(lx,lz,hx,hz,rot=0)=>{const[x,z]=wp(lx,lz);return addBox(x,z,hx,hz,o.ry+rot,'furniture')};
 const B=LIVING.bld[o.name]={name:o.name,type:o.type,x:o.x,z:o.z,ry:o.ry,W,D,y:y0+fy,door:wp(dx,D/2),out:wp(dx,D/2+1.3),in:wp(dx,D/2-1.2),wp,castle:!!o.castle};
 const bedAt=(lx,lz,ry=0,make=true)=>{if(make)bed(I,lx,fy,lz,ry);col(lx,lz,ry?1:.5,ry?.5:1);const[x,z]=wp(lx+Math.sin(ry)*.85,lz+Math.cos(ry)*.85);LIVING.beds.push({x,z,y:y0+fy+.42,yaw:o.ry+ry,b:o.name,by:null})};
 const seatAt=(lx,lz,lyaw,h=.52,kind='stool')=>{const[x,z]=wp(lx,lz);LIVING.seats.push({x,z,y:y0+fy+h,yaw:o.ry+lyaw,b:o.name,kind,by:null})};
 const toward=(sx,sz,tx,tz)=>Math.atan2(tx-sx,tz-sz);
 const flame=(lx,ly,lz,sz=.16,bright=1.4,dist=9)=>{const f=box(I,MAT2.flame,sz,sz*1.8,sz,lx,ly,lz);f.userData.keep=true;f.userData.noShadow=true;const[x,z]=wp(lx,lz);LIVING.lights.push({x,z,y:y0+ly,f,bright,dist,b:o.name});return f};
 const candle=(lx,ly,lz)=>{box(I,MAT2.cream,.07,.18,.07,lx,ly+.09,lz);flame(lx,ly+.24,lz,.07,.3,4)};
 const sack=(lx,lz,k=0)=>{box(I,MAT2.cream,.45,.55,.35,lx,fy+.27,lz,0,k*.4,0);box(I,MAT2.cream,.3,.12,.25,lx,fy+.6,lz,0,k*.4,.2)};
 const rack=(lx,lz,ry,mat)=>{box(I,MAT.wood,1.4,.06,.06,lx,fy+1.9,lz,0,ry,0);for(let k=0;k<5;k++)box(I,mat,.12,.35,.06,lx+(k-2)*.26*Math.cos(ry),fy+1.68,lz-(k-2)*.26*Math.sin(ry))};
 // ---------- generic furniture already built by type: register it ----------
 if(o.type==='house'&&!o.castle){bedAt(-W/2+.8,-D/2+1.2,0,false);col(W/4,0,.8,.45);seatAt(W/4-.9,0,Math.PI/2);seatAt(W/4+.9,0,-Math.PI/2);col(0,-D/2+.45,.7,.3)}
 if(o.type==='tavern'&&o.name==='The Gilded Goose'){col(-W/2+3,-D/2+2,2.05,.4);for(const[tx,tz]of[[1.5,.8],[3.4,2.6],[-3.6,2.3]]){col(tx,tz,.7,.7);for(let k=0;k<4;k++){const sx=tx+Math.cos(k*1.57)*1.05,sz=tz+Math.sin(k*1.57)*1.05;if(Math.abs(sx)>W/2-.75||Math.abs(sz)>D/2-.75)continue;seatAt(sx,sz,toward(sx,sz,tx,tz))}}col(W/2-.5,0,.35,1)}
 if(o.type==='shop'&&!o.castle){col(0,-.2,1.65,.4)}
 const F={
  'Old Hal\'s House':()=>{box(I,MAT.wood,1.8,.1,.7,-W/2+1.4,fy+.85,D/2-1.2);for(const x of[-.8,.8])box(I,MAT.wood,.1,.85,.6,-W/2+1.4+x,fy+.42,D/2-1.2);col(-W/2+1.4,D/2-1.2,.9,.35);
   for(let k=0;k<5;k++)box(I,MAT2.iron,.05,.4,.05,-W/2+.75+k*.28,fy+1.6,D/2-.2);box(I,MAT.wood,1.6,.08,.08,-W/2+1.4,fy+1.82,D/2-.18);for(let k=0;k<6;k++)box(I,MAT2.plank,.1,.02,.1,-W/2+.8+k*.3,fy+.04,D/2-1.6+(k%2)*.3,0,k,0)},
  'Weaver\'s Cottage':()=>{const L=new THREE.Group();L.position.set(W/2-1.1,fy,D/2-1.3);I.add(L);for(const x of[-.6,.6])for(const z of[-.4,.4])box(L,MAT.wood,.08,1.4,.08,x,.7,z);box(L,MAT.wood,1.3,.08,.9,0,1.4,0);box(L,MAT.wood,1.2,.06,.06,0,.75,-.35);
   for(let k=0;k<8;k++)box(L,[MAT2.cloth,MAT2.blue,MAT2.cream][k%3],.04,.65,.02,-.5+k*.14,1.05,0);box(L,MAT2.cloth,1.1,.04,.6,0,.78,.05);col(W/2-1.1,D/2-1.3,.7,.5);
   for(let k=0;k<3;k++){cyl(I,MAT.wood,.22,.2,.25,-W/2+.6+k*.5,fy+.13,D/2-.5,8);cyl(I,[MAT2.cloth,MAT2.blue,MAT2.gold][k],.16,.16,.12,-W/2+.6+k*.5,fy+.3,D/2-.5,8)}},
  'Baker’s Cottage':()=>{box(I,MAT.stone,1.6,1.3,1.1,W/2-1,fy+.65,-D/2+.8);cyl(I,MAT.stone,.7,.8,.5,W/2-1,fy+1.5,-D/2+.8,8);const m=box(I,MAT2.ember,.5,.3,.06,W/2-1,fy+.45,-D/2+1.37);m.userData.keep=true;m.userData.noShadow=true;col(W/2-1,-D/2+.8,.85,.6);
   LIVING.fires.push({x:wp(W/2-1,-D/2+1.4)[0],z:wp(W/2-1,-D/2+1.4)[1],y:y0+fy+.5,b:o.name,small:true});
   table(I,-1.55,fy,.9,1.8,.8);col(-1.55,.9,.95,.45);for(let k=0;k<5;k++)box(I,MAT2.gold,.3,.16,.2,-2.15+k*.3,fy+.9,.9);for(let r=0;r<3;r++){box(I,MAT.wood,1.2,.05,.4,-W/2+.9,fy+.5+r*.45,-D/2+.6);for(let k=0;k<4;k++)box(I,MAT2.gold,.22,.12,.16,-W/2+.5+k*.28,fy+.58+r*.45,-D/2+.6)}col(-W/2+.9,-D/2+.6,.65,.25);sack(W/2-.5,D/2-.6);sack(W/2-1,D/2-.6,1)},
  'Herbalist’s House':()=>{bedAt(W/2-.9,D/2-1.3,Math.PI/2);rack(-.5,-D/2+.6,0,MAT.leaf);rack(1.2,-D/2+.6,0,MAT.leaf);
   for(let r=0;r<2;r++){box(I,MAT.wood,1.4,.05,.3,-W/2+.3,fy+1+r*.5,.3,0,Math.PI/2,0);for(let k=0;k<4;k++)cyl(I,[MAT2.blue,MAT2.cloth,MAT2.gold,MAT.leaf][(k+r)%4],.05,.05,.16,-W/2+.3,fy+1.12+r*.5,-.25+k*.3,6)}col(-W/2+.3,.3,.2,.75);
   table(I,1.3,fy,.3,1.2,.7);col(1.3,.3,.65,.4);cyl(I,MAT.stone,.12,.09,.14,1.3,fy+.88,.3,8);candle(1,fy+.83,.3)},
  'Miller\'s House':()=>{bedAt(W/2-.8,-D/2+1.2,0);for(let k=0;k<4;k++)sack(-W/2+.5+(k%2)*.5,D/2-.6-Math.floor(k/2)*.45,k);col(-W/2+.75,D/2-.8,.55,.5);cyl(I,MAT.stone,.55,.55,.18,W/2-1,fy+.09,D/2-1.1,10);for(let k=0;k<3;k++)box(I,MAT.wood,.06,.25,.06,W/2-.2,fy+1.5,-.5+k*.4)},
  'Briarwick Lodge':()=>{bedAt(W/2-.8,-D/2+1.2,0);bedAt(W/2-.8,D/2-1.3,0);for(let k=0;k<3;k++)box(I,MAT2.iron,.06,1.1,.12,-W/2+.25,fy+1.1,-.6+k*.5,0,0,.15);box(I,MAT.wood,.1,.1,1.6,-W/2+.2,fy+1.75,0);
   box(I,MAT.wood,.6,.7,.12,0,fy+2.1,-D/2+.18);box(I,MAT2.cream,.2,.4,.1,-.2,fy+2.45,-D/2+.2,0,0,.4);box(I,MAT2.cream,.2,.4,.1,.2,fy+2.45,-D/2+.2,0,0,-.4)},
  'General Merchant':()=>{},
  // ---------- Willowbrook ----------
  'Willow Mill':()=>{bedAt(-W/2+.8,-D/2+1.2,0);for(let k=0;k<6;k++)sack(W/2-.5-(k%3)*.5,D/2-.6-Math.floor(k/3)*.5,k);col(W/2-1,D/2-.85,.8,.55);
   const ms=new THREE.Group();ms.position.set(.6,fy,-.6);I.add(ms);cyl(ms,MAT.stone,.75,.75,.3,0,.15,0,12);cyl(ms,MAT.stone,.7,.7,.25,0,.45,0,12);box(ms,MAT.wood,.1,1.2,.1,0,.9,0);col(.6,-.6,.8,.8);table(I,-W/2+1.2,fy,.9,1.1,.7);seatAt(-W/2+1.2,1.6,Math.PI)},
  'Pond Cottage':()=>{for(let k=0;k<3;k++)box(I,MAT2.cream,.02,1.2,1.4,W/2-.2,fy+1.2,-1+k*.15,0,0,.05*k);barrel(I,W/2-.7,fy,D/2-.7);col(W/2-.7,D/2-.7,.35,.35);for(let k=0;k<3;k++)box(I,MAT2.blue,.35,.08,.12,W/2-.7+(k-1)*.1,fy+.85,D/2-.7,0,k,0);
   box(I,MAT.wood,.06,.06,2.2,-W/2+.3,fy+1.8,0)},
  'Reed Cottage':()=>{bedAt(W/2-.8,-D/2+1.2,0);box(I,MAT.wood,.7,.4,.5,W/2-.8,fy+.2,D/2-.8);box(I,MAT2.cream,.6,.1,.4,W/2-.8,fy+.42,D/2-.8);col(W/2-.8,D/2-.8,.38,.28)},
  'Willowbrook Stores':()=>{box(I,MAT.wood,2.6,1,.6,0,fy+.5,-.3);box(I,MAT2.plank,2.7,.1,.7,0,fy+1.02,-.3);col(0,-.3,1.35,.35);shelf(I,-1.2,fy,-D/2+.45,0);shelf(I,1.2,fy,-D/2+.45,0);bedAt(W/2-.8,D/2-1.3,0);crate(I,-W/2+.6,fy,D/2-.7);sack(-W/2+1.3,D/2-.6)},
  'Willowbrook Stables':()=>{for(let k=0;k<3;k++){const x=-W/2+1.2+k*1.9;box(I,MAT.wood,.1,1.3,1.8,x+.9,fy+.65,-D/2+1);box(I,MAT2.gold,1.4,.25,1.4,x,fy+.13,-D/2+1.1);col(x+.9,-D/2+1,.06,.9)}box(I,MAT2.gold,1.2,.9,.9,W/2-.8,fy+.45,D/2-.8);col(W/2-.8,D/2-.8,.6,.45);for(let k=0;k<3;k++)box(I,MAT2.cloth,.5,.3,.12,-W/2+.6+k*.6,fy+1.5,D/2-.2)},
  // ---------- overworld additions: farmhouse, healer, bathhouse, meeting hall ----------
  'Briarwick Farmhouse':()=>{bedAt(-W/2+.8,.4,0);for(let k=0;k<4;k++)sack(W/2-.5-(k%2)*.5,D/2-.6-Math.floor(k/2)*.48,k);col(W/2-.75,D/2-.85,.55,.55);
   crate(I,-W/2+.6,fy,D/2-1.5,.6);col(-W/2+.6,D/2-1.5,.32,.32);cyl(I,MAT.wood,.2,.24,.75,W/2-.4,fy+.38,.9,8);box(I,MAT.wood,.04,.5,.04,W/2-.4,fy+1,.9);col(W/2-.4,.9,.25,.25);
   box(I,MAT.wood,.06,.06,2.4,W/4,fy+2.3,0);for(let k=0;k<5;k++)box(I,[MAT2.gold,MAT2.cream,MAT.leaf][k%3],.12,.28,.1,W/4,fy+2.1,-1+k*.5);for(let k=0;k<3;k++)box(I,MAT2.iron,.05,.7,.05,-W/2+.15,fy+1.3,-.8+k*.35,0,0,.1)},
  'Healer’s Cottage':()=>{const hw=W/2,hd=D/2;
   // hearth with a small cauldron (back left) and a treatment cot along the right wall
   box(I,MAT.stone,1.4,1.3,.6,-hw+1.1,fy+.65,-hd+.4);const em=box(I,MAT2.ember,.6,.2,.2,-hw+1.1,fy+.25,-hd+.62);em.userData.keep=true;em.userData.noShadow=true;cyl(I,MAT2.iron,.26,.2,.3,-hw+1.1,fy+.55,-hd+.8,8);col(-hw+1.1,-hd+.5,.7,.4);
   LIVING.fires.push({x:wp(-hw+1.1,-hd+.9)[0],z:wp(-hw+1.1,-hd+.9)[1],y:y0+fy+.3,b:o.name,small:true});
   bedAt(hw-.6,-.2,Math.PI);box(I,MAT2.cloth,.9,.05,.5,hw-.6,fy+.5,.6);
   table(I,0,fy,-.5,1.4,.8);col(0,-.5,.75,.45);for(let k=0;k<5;k++)cyl(I,[MAT2.blue,MAT2.gold,MAT.leaf,MAT2.cloth,MAT2.cream][k],.05,.05,.16,-.55+k*.27,fy+.9,-.6,6);cyl(I,MAT.stone,.12,.09,.12,.45,fy+.86,-.35,8);candle(-.5,fy+.83,-.25);
   stool(I,0,fy,.25);seatAt(0,.25,Math.PI,.5,'stool');
   shelf(I,.9,fy,-hd+.4,0);for(let k=0;k<2;k++){box(I,MAT.wood,.06,.06,1.8,-hw+.3+k*.9,fy+2.25,.2);for(let q=0;q<5;q++)box(I,[MAT.leaf,MAT2.gold,MAT2.cloth][(q+k)%3],.1,.3,.08,-hw+.3+k*.9,fy+2.05,-.5+q*.35)}
   sack(-hw+.5,hd-.6);sack(-hw+1,hd-.6,1);col(-hw+.75,hd-.6,.5,.25)},
  'Willowbrook Bathhouse':()=>{const hw=W/2,hd=D/2;
   // boiler hearth at the back heats a copper; two screened tubs either side; benches by the door
   box(I,MAT.stone,1.8,1.4,.9,0,fy+.7,-hd+.55);const em=box(I,MAT2.ember,.8,.25,.2,0,fy+.3,-hd+1.02);em.userData.keep=true;em.userData.noShadow=true;cyl(I,pmat({color:'#b5632a'}),.5,.45,.55,0,fy+1.68,-hd+.55,10);col(0,-hd+.6,.95,.5);
   LIVING.fires.push({x:wp(0,-hd+1.1)[0],z:wp(0,-hd+1.1)[1],y:y0+fy+.3,b:o.name,small:true});
   for(const sx of[-1,1]){const tx=sx*(hw-1.3),tz=-.6;cyl(I,MAT.wood,.85,.8,.75,tx,fy+.38,tz,12);cyl(I,MAT2.iron,.87,.87,.06,tx,fy+.2,tz,12);cyl(I,MAT2.iron,.87,.87,.06,tx,fy+.6,tz,12);cyl(I,MAT2.water,.74,.74,.05,tx,fy+.68,tz,12);col(tx,tz,.85,.85);
    // cloth screen on a timber frame between the tub and the aisle
    box(I,MAT.wood,.06,1.8,.06,sx*(hw-2.35),fy+.9,-1.5);box(I,MAT.wood,.06,1.8,.06,sx*(hw-2.35),fy+.9,.5);box(I,MAT2.cream,.04,1.5,1.9,sx*(hw-2.35),fy+1,-.5);col(sx*(hw-2.35),-.5,.05,1)}
   for(const sx of[-1,1]){box(I,MAT2.plank,1.6,.08,.4,sx*(hw-1.2),fy+.46,hd-.45);for(const k of[-.6,.6])box(I,MAT.wood,.08,.44,.35,sx*(hw-1.2)+k,fy+.22,hd-.45);col(sx*(hw-1.2),hd-.45,.8,.22);for(const k of[-.4,.4])seatAt(sx*(hw-1.2)+k,hd-.45,Math.PI,.5,'bench')}
   box(I,MAT.wood,1.4,.06,.06,hw-1.1,fy+1.5,hd-.15);for(let k=0;k<3;k++)box(I,MAT2.cream,.3,.6,.03,hw-1.6+k*.45,fy+1.2,hd-.17);cyl(I,MAT.wood,.2,.17,.3,-.9,fy+.15,-hd+1.3,8)},
  'Willowbrook Hall':()=>{const hw=W/2,hd=D/2;
   // one long meeting table with benches, the reeve's chair at the head, a strongbox and a notice wall
   table(I,0,fy,-.3,3.6,1.1);col(0,-.3,1.85,.6);for(const sz of[-1,1]){box(I,MAT2.plank,3.4,.08,.38,0,fy+.45,-.3+sz*.95);for(const k of[-1.5,0,1.5])box(I,MAT.wood,.08,.43,.34,k,fy+.22,-.3+sz*.95);col(0,-.3+sz*.95,1.75,.2);for(const k of[-1.1,0,1.1])seatAt(k,-.3+sz*.95,sz>0?Math.PI:0,.5,'bench')}
   const ch=new THREE.Group();ch.position.set(0,fy,-hd+.9);I.add(ch);box(ch,MAT.wood,.6,.08,.55,0,.5,0);box(ch,MAT.wood,.6,1.1,.08,0,1,-.25);for(const a of[-.25,.25])for(const b2 of[-.22,.22])box(ch,MAT.wood,.06,.5,.06,a,.25,b2);seatAt(0,-hd+.9,0,.52,'chair');col(0,-hd+.9,.32,.3);
   crate(I,hw-.6,fy,-hd+.6,.7);box(I,MAT2.iron,.72,.06,.72,hw-.6,fy+.72,-hd+.6);col(hw-.6,-hd+.6,.38,.38);
   box(I,MAT2.plank,1.6,1,.06,-hw+.06,fy+1.5,-.5,0,Math.PI/2,0);for(let k=0;k<4;k++)box(I,MAT2.cream,.03,.32,.26,-hw+.1,fy+1.5+(k%2)*.15,-1+k*.33);
   box(I,MAT2.cloth,1.2,1.6,.05,0,fy+2,-hd+.12);box(I,MAT2.gold,.4,.4,.06,0,fy+2.1,-hd+.15);for(const sx of[-1,1]){box(I,MAT2.iron,.06,1.4,.06,sx*(hw-.4),fy+.7,hd-.5);candle(sx*(hw-.4),fy+1.4,hd-.5)}},
  // ---------- The Golden Stag: the showcase inn ----------
  'The Golden Stag':()=>{const hw=W/2,hd=D/2;
   // partition: common room (front) and three guest rooms along the back
   const pz=-hd+2.6;for(const[a,b]of[[-hw,-hw+1.6],[-hw+2.6,-1.3],[-.3,3.4],[4.4,hw]]){const w=b-a;box(WG||I,MAT.plaster,w,2.6,.16,(a+b)/2,fy+1.3,pz);col((a+b)/2,pz,w/2,.1)}
   for(const x of[-hw+4.4,1.9+.5]){box(WG||I,MAT.plaster,.16,2.6,2.6,x+.1,fy+1.3,-hd+1.3);col(x+.1,-hd+1.3,.1,1.3)}
   for(const[x,ok]of[[-hw+2.1,1],[-.8,1],[3.9,1]]){box(I,MAT.wood,1.1,.2,.2,x,fy+2.25,pz);box(I,MAT2.rug,.9,.02,1.2,x,fy+.03,pz+.9)}
   bedAt(-hw+1,-hd+1.1,Math.PI/2);bedAt(-1.6,-hd+1.1,Math.PI/2);bedAt(hw-1.6,-hd+1.1,Math.PI/2);for(const x of[-hw+3.2,.6,hw-.4])candle(x,fy+.62,-hd+.4);for(const x of[-hw+3.2,.6,hw-.4]){box(I,MAT.wood,.4,.6,.4,x,fy+.3,-hd+.4);col(x,-hd+.4,.22,.22)}
   // fireplace with real flames (right wall)
   box(I,MAT.stone,.9,2.4,2.4,hw-.45,fy+1.2,1);box(I,MAT.dark,.3,.9,1.2,hw-.86,fy+.55,1);box(I,MAT.stone,1.2,.18,2.8,hw-.6,fy+1.35,1);col(hw-.5,1,.5,1.25);
   for(const k of[-.35,0,.35])box(I,MAT.bark,.12,.12,.7,hw-.85,fy+.12,1+k*.2,0,.3*k,0);const em=box(I,MAT2.ember,.3,.08,.9,hw-.85,fy+.08,1);em.userData.keep=true;em.userData.noShadow=true;
   const fl=[];for(const k of[-.32,0,.32])fl.push(flame(hw-.85,fy+.42,1+k,.22,k===0?2.2:0,12));LIVING.fires.push({x:wp(hw-1.2,1)[0],z:wp(hw-1.2,1)[1],y:y0+fy+.4,b:o.name,flames:fl});
   for(let k=0;k<3;k++)box(I,MAT2.gold,.2,.2,.05,hw-.9,fy+1.55,.3+k*.7,0,0,.3*(k-1));box(I,MAT.wood,.1,.5,.9,hw-.85,fy+2,1);box(I,MAT.bark,.3,.08,.08,hw-.8,fy+2.35,1,0,0,.6);box(I,MAT.bark,.3,.08,.08,hw-.8,fy+2.35,1,0,0,-.6);
   // serving counter + food display + casks
   box(I,MAT.wood,.7,1.05,3.6,-hw+2.2,fy+.52,1.2);box(I,MAT2.plank,.85,.1,3.75,-hw+2.2,fy+1.08,1.2);col(-hw+2.2,1.2,.42,1.85);
   for(let k=0;k<3;k++){cyl(I,MAT2.gold,.18,.18,.12,-hw+2.2,fy+1.19,.2+k*.55,10);box(I,MAT2.gold,.32,.16,.2,-hw+2.2,fy+1.21,2.6,0,k,0)}for(let k=0;k<4;k++)cyl(I,MAT2.cream,.06,.06,.14,-hw+2.15,fy+1.2,1.75+k*.18,6);
   box(I,pmat({color:'#b5532a'}),.35,.2,.3,-hw+2.25,fy+1.22,3.05);for(let r=0;r<3;r++)for(let k=0;k<2;k++){barrel(I,-hw+.55,fy+r*.0,(-.2+k*.85)+r*1.8);}col(-hw+.55,1.6,.4,2.2);
   rack(-hw+.2,1.2,Math.PI/2,MAT2.gold);
   // tables, benches, chairs (seats registered for players and NPCs)
   for(const[tx,tz,bn]of[[-.6,.2,1],[2.3,.4,0],[-.4,3.1,0],[2.6,3.3,1]]){table(I,tx,fy,tz,1.6,.9);col(tx,tz,.85,.5);candle(tx,fy+.83,tz);
    for(const sd of[-1,1]){if(bn){box(I,MAT.wood,1.5,.1,.35,tx,fy+.45,tz+sd*.75);for(const x of[-.6,.6])box(I,MAT.wood,.08,.42,.3,tx+x,fy+.22,tz+sd*.75);for(const x of[-.45,.45])seatAt(tx+x,tz+sd*.75,sd>0?Math.PI:0,.5,'bench')}
     else for(const x of[-.4,.4]){const g=new THREE.Group();g.position.set(tx+x,fy,tz+sd*.8);g.rotation.y=sd>0?Math.PI:0;I.add(g);box(g,MAT.wood,.42,.06,.42,0,.46,0);for(const a of[-.17,.17])for(const b2 of[-.17,.17])box(g,MAT.wood,.05,.46,.05,a,.23,b2);box(g,MAT.wood,.42,.5,.05,0,.72,-.19);seatAt(tx+x,tz+sd*.8,sd>0?Math.PI:0,.5,'chair')}}}
   // performance corner: low stage, stool, music stand, banner
   box(I,MAT2.plank,2.2,.22,1.6,hw-1.5,fy+.11,hd-1.1);box(I,MAT.wood,2.3,.08,.08,hw-1.5,fy+.24,hd-.32);stool(I,hw-1.5,fy+.22,hd-1.1);box(I,MAT2.cloth,1.4,.9,.05,hw-1.5,fy+1.9,hd-.12);box(I,MAT2.gold,.5,.5,.06,hw-1.5,fy+1.95,hd-.15);
   B.stage={x:wp(hw-1.5,hd-1.1)[0],z:wp(hw-1.5,hd-1.1)[1],y:y0+fy+.22+.5,yaw:o.ry+Math.PI};B.counter={x:wp(-hw+2.9,1.2)[0],z:wp(-hw+2.9,1.2)[1]};B.behind={x:wp(-hw+1.4,1.2)[0],z:wp(-hw+1.4,1.2)[1],yaw:o.ry+Math.PI/2};
   for(const[x,z]of[[-hw+.3,-.8],[hw-.3,-1.2],[-hw+.3,hd-1],[0,hd-.3]]){box(I,MAT2.iron,.08,.3,.08,x,fy+2.1,z);flame(x,fy+2.3,z,.13,.75,8)}
   box(I,MAT2.rug,3.2,.03,2.2,1,fy+.02,1.7)}};
 if(F[o.name])F[o.name]();
 // the Gilded Goose's counter spot and the general store's counter, for staff
 if(o.name==='The Gilded Goose'){B.behind={x:wp(-W/2+3,-D/2+1.3)[0],z:wp(-W/2+3,-D/2+1.3)[1],yaw:o.ry};B.stage=null}
}

yield;
/* =====================================================================
   2. GREENHAVEN VILLAGE — buildings with interiors
   ===================================================================== */
const ROOF_SETS=[];
function building(o){
 // o: {x,z,ry,w,d,h,type,stories,name,sign}
 const W=o.w,D=o.d,Hh=o.h,y0=BUILDING_SITES.find(b=>b.x===o.x&&b.z===o.z)?.base??heightAt(o.x,o.z),g=new THREE.Group(),roof=new THREE.Group();g.position.set(o.x,y0,o.z);g.rotation.y=o.ry;
 const wallMat=o.stone?MAT.stone:MAT.plaster,t=.25,dx=o.doorX||0;
 // Ground vegetation must not grow through the floor or doorway apron.
 NO_GRASS.push({x:o.x,z:o.z,hx:W/2+.6,hz:D/2+.9,rot:o.ry});
 box(g,MAT.stone,W+.4,3.4,D+.4,0,-1.55,0);                                 // foundation
 box(g,MAT2.plank,W+.04,.12,D+.04,0,.12,0);                                // floor
 const WG=new THREE.Group();g.add(WG);
 box(WG,MAT.stone,W+.1,.6,t,0,.3,-D/2);                                   // stone base course
 // Share window positions with the wall openings so both faces remain visible.
 const frontWindows=[-1,1].map(sx=>sx*W*.3).filter(x=>Math.abs(dx-x)>1.3);
 const rearWindows=o.type==='kitchen'?[-W*.28,W*.28]:[0],rearWindowY=o.type==='house'?2.1:1.6;
 const wallOpening=(length,holes,side,offset,base=0)=>{
  const xs=[-length/2,length/2,...holes.flatMap(h=>[h.x-h.w/2,h.x+h.w/2])].sort((a,b)=>a-b);
  const ys=[base,Hh,...holes.flatMap(h=>[h.bottom,h.top])].sort((a,b)=>a-b);
  for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){
   const x=(xs[i]+xs[i+1])/2,y=(ys[j]+ys[j+1])/2,w=xs[i+1]-xs[i],h=ys[j+1]-ys[j];
   if(w<1e-6||h<1e-6||holes.some(a=>Math.abs(x-a.x)<a.w/2&&y>a.bottom&&y<a.top))continue;
   box(WG,wallMat,side?t:w,h,side?w:t,side?offset:x,y,side?x:offset);
  }
 };
 const windowHole=(x,y=1.6)=>({x,w:.8,bottom:y-.35,top:y+.35});
 wallOpening(W,rearWindows.map(x=>windowHole(x,rearWindowY)),false,-D/2,.6);
 wallOpening(D,[windowHole(0)],true,-W/2);wallOpening(D,[windowHole(0)],true,W/2);
 wallOpening(W,[{x:dx,w:1.3,bottom:0,top:2.25},...frontWindows.map(x=>windowHole(x))],false,D/2);
 const lw=(dx-.65)+W/2,rw=W/2-(dx+.65);
 // timber frame
 for(const xx of[-W/2,W/2])for(const zz of[-D/2,D/2])box(WG,MAT.wood,.28,Hh+.1,.28,xx,Hh/2,zz);
 for(const zz of[-D/2-.02,D/2+.02])box(WG,MAT.wood,W,.2,.1,0,Hh-.1,zz);
 if(!o.stone){box(WG,MAT.wood,W,.16,.1,0,Hh*.5,-D/2-.02);if(Hh*.5-.08<2.25){box(WG,MAT.wood,lw,.16,.1,-W/2+lw/2,Hh*.5,D/2+.02);box(WG,MAT.wood,rw,.16,.1,W/2-rw/2,Hh*.5,D/2+.02);}else box(WG,MAT.wood,W,.16,.1,0,Hh*.5,D/2+.02);}
 // windows (glow at night)
 const wins=[];const addWin=(x,y,z,ry)=>{
  for(const face of [1,-1]){
   const px=ry?x+face*.18:x,pz=ry?z:z+face*.18;
   box(WG,MAT.wood,1.05,.95,.12,px,y,pz,0,ry,0);
   const pane=box(WG,MAT2.win,.8,.7,.14,px,y,pz,0,ry,0);pane.userData.noShadow=true;wins.push(pane);
  }
 };
 for(const x of frontWindows)addWin(x,1.6,D/2,0);
 addWin(-W/2,1.6,0,Math.PI/2);addWin(W/2,1.6,0,Math.PI/2);
 for(const x of rearWindows)addWin(x,rearWindowY,-D/2,0);
 // Architectural detail: diagonal braces, window ledges, masonry sill and carved trim.
 for(const zz of [-D/2-.10,D/2+.10]){for(const sign of [-1,1]){const xx=sign*W*.36;if(Math.abs(xx-dx)>1.7||zz<0){box(WG,MAT.wood,.16,Hh*.55,.13,xx,Hh*.70,zz,0,0,sign*.63);box(WG,MAT2.plank,1.15,.12,.34,sign*W*.3,1.07,zz);}}box(WG,MAT.wood,W+.24,.18,.22,0,Hh-.06,zz);}
 for(const xx of [-W/2-.05,W/2+.05]){box(WG,MAT.wood,.12,.18,D,xx,Hh-.1,0);box(WG,MAT2.plank,.34,.12,1.15,xx,1.07,0);}
 // door
 // Full-depth jambs bridge the masonry opening; paired casing overlaps both wall faces.
 const frameMat=o.stone?MAT.stone:MAT.wood;
 for(const side of [-1,1]){box(WG,frameMat,.18,2.25,.34,dx+side*.65,1.125,D/2);for(const face of [-1,1])box(WG,MAT.wood,.20,2.25,.065,dx+side*.65,1.125,D/2+face*.16);}
 box(WG,frameMat,1.48,.18,.34,dx,2.25,D/2);
 for(const face of [-1,1])box(WG,MAT.wood,1.52,.19,.065,dx,2.25,D/2+face*.16);
 box(g,MAT.stone,1.48,.18,.44,dx,.09,D/2);
 const pivot=new THREE.Group();pivot.position.set(dx-.555,0,D/2);WG.add(pivot);box(pivot,MAT2.plank,1.11,1.975,.13,.555,1.1725,0);
 for(const face of [-1,1]){for(const yy of [.47,1.88])box(pivot,MAT.wood,1.07,.11,.045,.555,yy,face*.079);box(pivot,MAT2.iron,.095,.10,.08,.97,1.14,face*.10);for(const yy of [.48,1.88])box(pivot,MAT2.iron,.25,.075,.04,.135,yy,face*.09);}
 pivot.userData.keep=true;
 box(g,MAT.stone,1.6,.18,.9,dx,.09,D/2+.38);
 // upper storey (tavern)
 let top=Hh;if(o.stories===2){const up=new THREE.Group();roof.add(up);box(up,MAT2.plank,W,.2,D,0,Hh+.1,0);box(up,MAT.plaster,W+.5,2.6,D+.5,0,Hh+1.5,0);
  for(const xx of[-W/2-.25,W/2+.25])for(const zz of[-D/2-.25,D/2+.25])box(up,MAT.wood,.3,2.7,.3,xx,Hh+1.5,zz);
  for(const xx of[-W/3,0,W/3])box(up,MAT.wood,.18,2.6,.1,xx,Hh+1.5,D/2+.27);
  for(const xx of[-W/3+1.1,W/3-1.1]){box(up,MAT.wood,1.05,.95,.12,xx,Hh+1.6,D/2+.3);const p=box(up,MAT2.win,.8,.7,.14,xx,Hh+1.6,D/2+.31);p.userData.noShadow=true;wins.push(p)}top=Hh+2.8}
 // gable roof (hidden from the camera while you're inside, still casts shadow)
 const rh=o.rh||D*.42,ov=.6,ang=Math.atan2(rh,D/2),L=Math.hypot(D/2+ov,rh+ov*Math.tan(ang));
 const rm=pmat({tex:T.roof,color:o.roofColor||"#ffffff"});for(const sd of[-1,1])box(roof,rm,W+1,.28,L,0,top+rh/2-.05,sd*(D/4+ov/2),sd*ang,0,0);
 const tri=new THREE.Shape();tri.moveTo(-D/2,0);tri.lineTo(D/2,0);tri.lineTo(0,rh);const tg=new THREE.ExtrudeGeometry(tri,{depth:.22,bevelEnabled:false});
 for(const sx of[-1,1]){const m=new THREE.Mesh(tg,MAT.plaster);m.rotation.y=Math.PI/2;m.position.set(sx*W/2-(sx>0?.22:0),top,0);roof.add(m)}
 box(roof,MAT.wood,W+1.1,.22,.22,0,top+rh+.05,0);
 if(o.chimney!==false){box(roof,MAT.stone,.8,rh+1.6,.8,W*.28,top+rh/2+.6,-D*.2);SMOKERS.push({x:o.x,z:o.z,ry:o.ry,lx:W*.28,lz:-D*.2,y:y0+top+rh+1.5,forge:o.type==='smith'})}
 if(o.sign){const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.4),new THREE.MeshToonMaterial({map:signTex(o.sign),gradientMap:GRAD}));sg.position.set(dx+1.5,2.75,D/2+.32);g.add(sg);o._sg=sg;box(g,MAT.wood,.06,.06,.5,dx+1.5,3,D/2+.2);sg.userData.keep=true}
 roof.userData.keep=true;g.add(roof);
 // interior furnishing per type
 const I=new THREE.Group();g.add(I);const fy=.18;
 if(o.type==='royal'||o.type==='archive'||o.type==='barracks'){
 const royal=o.type==='royal';
 for(let ix=0;ix<Math.floor(W-1);ix++)for(let iz=0;iz<Math.floor(D-1);iz++)box(I,(ix+iz)%2?MAT2.cobble:MAT2.cream,.98,.035,.98,ix-(Math.floor(W-1)-1)/2,fy,iz-(Math.floor(D-1)-1)/2);
 for(const side of [-1,1])for(const zz of [-D*.27,D*.27]){cyl(I,MAT.stone,.23,.32,Hh-.5,side*(W/2-.65),Hh/2,zz,8);box(I,MAT2.cloth,.7,1.55,.06,side*(W/2-1),Hh*.68,-D/2+.17);box(I,MAT2.gold,.7,.12,.08,side*(W/2-1),Hh*.68+.64,-D/2+.15);const fl=box(I,MAT2.flame,.15,.27,.15,side*(W/2-.7),2.25,zz);fl.userData.keep=true;fl.userData.noShadow=true;TORCHES.push({x:o.x,z:o.z,ry:o.ry,lx:side*(W/2-.7),lz:zz,y:y0+2.25,col:0xffa34e,int:1.9,dist:12,flame:fl});}
 if(royal){box(I,MAT2.rug,2.8,.045,D-2,0,fy+.04,0);for(const xx of [-.85,.85]){box(I,MAT.wood,.9,.65,.85,xx,fy+.33,-D/2+1.4);box(I,MAT2.cloth,.75,.12,.7,xx,fy+.72,-D/2+1.4);box(I,MAT.wood,.95,1.8,.18,xx,fy+1,-D/2+.98);box(I,MAT2.gold,.95,.12,.2,xx,fy+1.9,-D/2+.98);}}
 else if(o.type==='archive'){for(const xx of [-W/2+.5,W/2-.5])for(const zz of [-D/4,D/4])shelf(I,xx,fy,zz,Math.PI/2);table(I,0,fy,-1,2.2,1.1);stool(I,0,fy,.2);}
 else {for(const xx of [-W/2+.9,W/2-.9])for(const zz of [-D/4,D/4])bed(I,xx,fy,zz,0);table(I,0,fy,-1);}
 }

 if(o.type==='house'){bed(I,-W/2+.8,fy,-D/2+1.2,0);table(I,W/4,fy,0);stool(I,W/4-.9,fy,0);stool(I,W/4+.9,fy,.1);shelf(I,W/2-.4,fy,-D/4,-Math.PI/2,false);barrel(I,-W/2+.6,fy,D/2-.7);
  const rg=box(I,MAT2.rug,2,.03,1.4,-.4,fy+.02,.4);box(I,MAT.stone,1.4,1.2,.6,0,fy+.6,-D/2+.45);const fire=box(I,MAT2.ember,.7,.25,.2,0,fy+.3,-D/2+.62);fire.userData.keep=true;fire.userData.noShadow=true}
 if(o.type==='shop'){box(I,MAT.wood,3.2,1,.7,0,fy+.5,-.2);box(I,MAT2.plank,3.3,.1,.8,0,fy+1.02,-.2);shelf(I,-1.4,fy,-D/2+.45,0);shelf(I,1.4,fy,-D/2+.45,0);
  crate(I,-W/2+.7,fy,D/2-.9);crate(I,-W/2+.7,fy+.6,D/2-.9,.5,.4);barrel(I,W/2-.6,fy,D/2-.8);barrel(I,W/2-.6,fy,D/2-1.5);
  for(let k=0;k<5;k++)box(I,[MAT2.gold,MAT2.cloth,MAT2.blue][k%3],.2,.2,.2,-1.1+k*.5,fy+1.18,-.2)}
 if(o.type==='tavern'){box(I,MAT.wood,4,1.05,.7,-W/2+3,fy+.52,-D/2+2);box(I,MAT2.plank,4.1,.1,.8,-W/2+3,fy+1.08,-D/2+2);
  for(let k=0;k<4;k++)barrel(I,-W/2+1.4+k*.8,fy,-D/2+.6);shelf(I,W/2-2.6,fy,-D/2+.4,0);
  for(const[tx,tz]of[[1.5,.8],[3.4,2.6],[-3.6,2.3]]){table(I,tx,fy,tz,1.4,1.4);for(let k=0;k<4;k++)stool(I,tx+Math.cos(k*1.57)*1.05,fy,tz+Math.sin(k*1.57)*1.05)}
  box(I,MAT.stone,2,1.6,.7,W/2-.5,fy+.8,0,0,Math.PI/2,0);const f=box(I,MAT2.ember,.9,.3,.2,W/2-.7,fy+.35,0,0,Math.PI/2,0);f.userData.keep=true;f.userData.noShadow=true;
  box(I,MAT2.rug,3,.03,2,1.8,fy+.02,1.6);NPC_SPOTS.push([o,'barkeep'])}
 if(o.type==='smith'){const forge=box(I,MAT.stone,1.8,1,1.4,-W/2+1.3,fy+.5,-D/2+1.1);const coal=box(I,MAT2.ember,1.2,.12,.9,-W/2+1.3,fy+1.05,-D/2+1.1);coal.userData.keep=true;coal.userData.noShadow=true;GLOWS.push(coal);
  const an=new THREE.Group();an.position.set(.4,fy,-.2);I.add(an);box(an,MAT.wood,.5,.5,.5,0,.25,0);box(an,MAT2.iron,.8,.25,.35,0,.62,0);box(an,MAT2.iron,.3,.18,.25,.5,.66,0);
  barrel(I,1.4,fy,-D/2+.7);shelf(I,W/2-.4,fy,0,-Math.PI/2,false);
  for(let k=0;k<4;k++)box(I,MAT2.iron,.06,1.1,.12,W/2-.45,fy+1.2,-1+k*.5,0,0,.15);
  TORCHES.push({x:o.x,z:o.z,ry:o.ry,lx:-W/2+1.3,lz:-D/2+1.1,y:y0+1.6,col:0xff7a30,int:1.6,dist:9,forge:true})}
 // Dawnspire-specific furniture, floor patterns and architectural fittings.
 if(o.castle){
  const local=(lx,lz)=>[o.x+lx*Math.cos(o.ry)+lz*Math.sin(o.ry),o.z-lx*Math.sin(o.ry)+lz*Math.cos(o.ry)];
  const solid=(lx,lz,hx,hz)=>{const [x,z]=local(lx,lz);addBox(x,z,hx,hz,o.ry,'furniture')};
  const candle=(x,z,yy=1.1)=>{box(I,MAT2.gold,.16,.09,.16,x,yy,z);box(I,MAT2.cream,.07,.19,.07,x,yy+.12,z);const f=box(I,MAT2.flame,.07,.13,.07,x,yy+.27,z);f.userData.keep=true;f.userData.noShadow=true};
  const torch=(x,z,yy=2.4)=>{box(I,MAT2.iron,.12,.35,.12,x,yy-.25,z);const f=box(I,MAT2.flame,.18,.30,.18,x,yy,z);f.userData.keep=true;f.userData.noShadow=true;TORCHES.push({x:o.x,z:o.z,ry:o.ry,lx:x,lz:z,y:y0+yy,col:0xffae62,int:1.7,dist:10,flame:f})};
  const mat=o.type==='chapel'?MAT2.blue:MAT2.cloth;
  for(const side of [-1,1]){torch(side*(W/2-.4),-D*.30);torch(side*(W/2-.4),D*.25);box(I,mat,.85,1.9,.08,side*W*.32,Hh*.65,-D/2+.18);box(I,MAT2.gold,.94,.11,.12,side*W*.32,Hh*.65+.97,-D/2+.18);}
  if(['royal','chapel','banquet','council','archive','magic'].includes(o.type)){
   for(const side of [-1,1])for(const z of [-D*.29,D*.27]){cyl(I,MAT.stone,.20,.30,Hh-.25,side*(W/2-.65),Hh/2,z,8);solid(side*(W/2-.65),z,.27,.27);}
   const ring=new THREE.Mesh(new THREE.TorusGeometry(.8,.07,5,12),MAT2.iron);ring.rotation.x=Math.PI/2;ring.position.set(0,Hh-.85,0);I.add(ring);box(I,MAT2.iron,.06,.8,.06,0,Hh-.4,0);for(let j=0;j<8;j++)candle(Math.sin(j*Math.PI/4)*.8,Math.cos(j*Math.PI/4)*.8,Hh-.82);
  }
  if(o.type==='royal'){
   const z=-D/2+1.3;box(I,MAT.stone,4,.20,2.25,0,fy+.10,z);box(I,MAT2.gold,1.5,.14,.12,0,fy+2.25,-D/2+.21);box(I,MAT2.cloth,1.25,1.2,.09,0,fy+3,-D/2+.2);for(const x of [-W*.30,W*.30]){box(I,MAT2.iron,.55,1.45,.4,x,.9,-D/2+.7);solid(x,-D/2+.7,.3,.25);}
  }
  if(o.type==='chapel'){box(I,MAT2.rug,1.7,.04,D-2,0,fy+.04,0);table(I,0,fy,-D/2+1.2,2.2,.9);solid(0,-D/2+1.2,1.1,.45);for(let j=0;j<3;j++)candle(-.7+j*.7,-D/2+1.2,.99);for(const side of [-1,1])for(let z=-D*.16;z<D*.30;z+=1.25){box(I,MAT.wood,1.65,.18,.5,side*1.7,fy+.45,z);box(I,MAT.wood,1.65,.55,.12,side*1.7,fy+.67,z-.24);solid(side*1.7,z,.83,.26);}}
  if(o.type==='banquet'||o.type==='council'){const n=o.type==='banquet'?2:1;for(let k=0;k<n;k++){const x=(k-(n-1)/2)*W*.40;table(I,x,fy,0,1.7,D*.60);solid(x,0,.85,D*.30);for(let z=-D*.25;z<D*.28;z+=1.25){for(const side of [-1,1]){stool(I,x+side*1.15,fy,z);cyl(I,MAT2.cream,.17,.16,.04,x+side*.45,fy+.84,z,8);box(I,MAT2.gold,.11,.18,.11,x+side*.6,fy+.93,z+.2);}candle(x,z,fy+.85);}}}
  if(o.type==='kitchen'){for(const side of [-1,1]){table(I,side*(W/2-1.1),fy,-.6,1.4,D*.55);solid(side*(W/2-1.1),-.6,.7,D*.275);for(let k=0;k<4;k++){box(I,[MAT2.gold,MAT.leaf,MAT2.cloth][k%3],.30,.18,.24,side*(W/2-1.1),fy+.9,-D*.2+k*.75);}}box(I,MAT.stone,2.3,1.6,.85,0,fy+.8,-D/2+.6);box(I,MAT2.ember,1,.35,.08,0,fy+.45,-D/2+1.06);solid(0,-D/2+.6,1.15,.45);torch(0,-D/2+1.1,1.4);}
  if(o.type==='magic'){for(const side of [-1,1]){shelf(I,side*(W/2-.4),fy,0,Math.PI/2);solid(side*(W/2-.4),0,.4,.75);table(I,side*1.6,fy,-D*.20,1.5,.9);solid(side*1.6,-D*.20,.75,.45);for(let k=0;k<4;k++){cyl(I,k%2?MAT2.crystalA:MAT2.crystalB,.11,.13,.28,side*1.6-.48+k*.32,fy+.96,-D*.2,6);}}const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.43),MAT2.crystalA);orb.position.set(0,fy+1.20,-D/2+1.2);I.add(orb);cyl(I,MAT.stone,.6,.8,.78,0,fy+.39,-D/2+1.2,8);solid(0,-D/2+1.2,.65,.65);}
  if(o.type==='gallery'){for(const side of [-1,1])for(let z=-D*.3;z<D*.35;z+=2){box(I,MAT.stone,.85,.7,.8,side*(W/2-.8),fy+.35,z);box(I,MAT2.iron,.55,1.05,.35,side*(W/2-.8),fy+1.2,z);solid(side*(W/2-.8),z,.45,.42);}}
  if(o.type==='storage'){for(const side of [-1,1])for(let z=-D*.33;z<D*.35;z+=1.35){crate(I,side*(W/2-.7),fy,z,.8);barrel(I,side*(W/2-.7),fy,z+.55);solid(side*(W/2-.7),z,.5,.7);}}
  if(o.type==='quarters'){for(const side of [-1,1])for(let z=-D*.25;z<D*.3;z+=2.1){bed(I,side*(W/2-.9),fy,z,Math.PI/2);solid(side*(W/2-.9),z,.85,.5);}}
  // An accessible mezzanine with real step surfaces in the archive and magical study.
  if(o.mezz){const x=W/2-1.25,topY=2.58,stepN=12,run=4.8;for(let j=0;j<stepN;j++){const h=(j+1)*.20,z=D/2-1.0-(j+.5)*run/stepN;box(I,MAT2.plank,1.45,h,.43,x,fy+h/2,z);const [wx,wz]=local(x,z);addSurf(wx,wz,.725,.23,o.ry,y0+fy+h);}const z0=-D/2+1.15,depth=D-2.3-run+.35; if(depth>1){const zz=z0+depth/2;box(I,MAT2.plank,W-1.15,.18,depth,0,topY-.09,zz);const [wx,wz]=local(0,zz);addSurf(wx,wz,(W-1.15)/2,depth/2,o.ry,y0+topY);for(let j=0;j<5;j++){const xx=-W/2+.75+j*(W-1.5)/5;box(I,MAT.wood,.08,.9,.08,xx,topY+.45,zz+depth/2-.08);}box(I,MAT.wood,W-2.6,.12,.12,-.7,topY+.85,zz+depth/2-.08);shelf(I,-W/2+.8,topY,zz,Math.PI/2);}}
 }
 furnishExtra(o,I,y0,fy,W,D,dx,WG);
 g.updateMatrixWorld(true);const wm=merged(WG);g.remove(WG);const buildingRoot=merged(g);buildingRoot.name=o.name+' / structure';wm.name=o.name+' / walls';roof.name=o.name+' / roof';scene.add(buildingRoot);
 const cutU={value:1e5};privateCut(wm,cutU);const roofMats=collectMats(roof,cutU);scene.add(wm);
 // colliders: walls (with door gap), door, interior
 const c=Math.cos(o.ry),s=Math.sin(o.ry),WB=(lx,lz,hx,hz)=>addBox(o.x+lx*c+lz*s,o.z-lx*s+lz*c,hx,hz,o.ry,'wall');
 WB(0,-D/2,W/2+.2,.22);WB(-W/2,0,.22,D/2+.2);WB(W/2,0,.22,D/2+.2);WB(-W/2+lw/2,D/2,lw/2,.22);WB(W/2-rw/2,D/2,rw/2,.22);
 const doorCol=addBox(o.x+dx*c+D/2*s,o.z-dx*s+D/2*c,.65,.2,o.ry,'door');
 DOORS.push({pivot:findKept(pivot),col:doorCol,x:o.x+dx*c+D/2*s,z:o.z-dx*s+D/2*c,y:y0,open:0,dir:1,active:false,hold:0,ry:o.ry});
 addSurf(o.x,o.z,W/2+.04,D/2+.04,o.ry,y0+.18);
 addSurf(o.x+dx*c+(D/2+.38)*s,o.z-dx*s+(D/2+.38)*c,.8,.46,o.ry,y0+.18);
 INTERIORS.push({sign:o._sg||null,x:o.x,z:o.z,hx:W/2-.1,hz:D/2-.1,rot:o.ry,roofMats:roofMats,name:o.name,cut:cutU,cutY:1e5,root:buildingRoot,walls:wm,roof:roof,type:o.type,mezz:!!o.mezz,y:y0,cameraHeight:top+rh+1.5});
 for(const w of wins)WINDOWS.push(w);
 return g}
// merged() re-parents kept objects; find the door pivot after merge by identity (it is kept as-is)
function findKept(p){return p}
function collectMats(root,cutU){
 // give every roof part a private material so fading or cutting one building's roof leaves the others alone
 const map=new Map();root.traverse(m=>{if(m.isMesh){if(!map.has(m.material)){
   const nm=m.material===MAT.plaster?pmat({tex:T.plaster}):m.material===MAT.wood?pmat({tex:T.wood}):m.material===MAT2.plank?pmat({tex:T2.plank}):m.material===MAT.stone?pmat({tex:T.stone}):m.material===MAT2.win?MAT2.win:m.material;
   if(nm!==MAT2.win&&cutU)cutMat(nm,cutU);if(nm!==MAT2.win){nm.transparent=true;nm.opacity=1;nm.depthWrite=true}
   map.set(m.material,nm)}m.material=map.get(m.material)}});
 return[...new Set(map.values())].filter(m=>m!==MAT2.win)}
var CASTLE_LOOK=null; // castle stone materials, re-tinted at golden hour (19-sky)
// DAWNSPIRE: unified three-tier castle, gatehouse, public bailey, garden and royal terrace.
{const K=new THREE.Group(),cx=142,cz=-116;
 // Castle stone: broad, low-contrast ashlar courses (no fine speckle, so walls hold their shape at distance without shimmer).
 // Three values separate the composition: dark foundations, mid-value curtain walls and towers, pale keep.
 const castleTex=ptex(32,(g,n,P)=>{P(0,0,'#8e8d8b',n,n);const tones=['#999896','#8a8987','#a19f9c','#929190'];for(let r=0;r<n/4;r++)for(let c=-1;c<n/8;c++){const x=c*8+(r%2)*4,y=r*4;P(x,y,tones[Math.floor(hash(c+11,r+7)*4)],8,4);P(x,y,'#787775',8,1);P(x,y,'#787775',1,4)}});
 const cstone=c=>pmat({tex:castleTex,color:c});
 const stone=cstone('#cfd0d2'),keepStone=cstone('#f2f2f0'),plinth=cstone('#8e8c8c'),red=pmat({tex:T.roof,color:'#b5503f'}),slate=pmat({tex:T.roof,color:'#566a84'}),trim=pmat({color:'#d8ccb6'}),dark=pmat({color:'#302b33'});
 const Y=z=>castleGrade(z),B=(m,w,h,d,x,yy,z,rx=0,ry=0,rz=0)=>box(K,m,w,h,d,cx+x,yy,cz+z,rx,ry,rz),C=(m,rt,rb,h,x,yy,z,n=16)=>cyl(K,m,rt,rb,h,cx+x,yy,cz+z,n);
 const wall=(x,z,w,d,h=7)=>{const along=w>d,L=along?w:d,base=Y(z);if(!along&&d>8){const N=Math.ceil(d/4);for(let i=0;i<N;i++)wall(x,z-d/2+(i+.5)*d/N,w,d/N+.03,h);return}B(stone,w,h+2,d,x,base+h/2-1,z);B(plinth,w+.36,1.5,d+.36,x,base+.15,z);B(trim,w+.24,.3,d+.24,x,base+h-.15,z);addBox(cx+x,cz+z,w/2,d/2,0,'castle wall');for(let q=-L/2+.85;q<L/2-.3;q+=1.9)B(stone,along?1:d+.2,.85,along?d+.2:1,x+(along?q:0),base+h+.42,z+(along?0:q));};
 CASTLE_LOOK=[[stone,'#cfd0d2'],[keepStone,'#f2f2f0'],[plinth,'#8e8c8c']];
 const tower=(x,z,r,h,rh,roof=red,mat=stone,stage=0)=>{const y=Y(z);C(mat,r,r*1.16,h+5,x,y+(h-5)/2,z);C(plinth,r*1.22,r*1.3,2.2,x,y+.3,z);C(trim,r*1.15,r,.5,x,y+h-2,z);C(mat,r*1.18,r*1.06,1.3,x,y+h-.55,z);
  // an optional narrower upper stage gives the keep a stepped, recognisable crown
  if(stage){const r2=r*.62;C(mat,r2,r2*1.05,stage,x,y+h+stage/2,z);C(trim,r2*1.12,r2*1.12,.35,x,y+h+stage-.2,z);for(let j=0;j<8;j++){const a=j*Math.PI/4;B(trim,.3,.6,.3,x+Math.sin(a)*r2,y+h+stage+.2,z+Math.cos(a)*r2,0,a)}for(let j=0;j<4;j++){const a=j*Math.PI/2+.4;B(MAT2.win,.32,1.2,.1,x+Math.sin(a)*(r2+.03),y+h+stage*.5,z+Math.cos(a)*(r2+.03),0,a)}C(roof,.07,r2*1.3,rh,x,y+h+stage+rh/2+.1,z);B(MAT.wood,.08,2.4,.08,x,y+h+stage+rh+1.2,z);B(MAT2.cloth,2,.8,.08,x+1,y+h+stage+rh+1.9,z)}
  else C(roof,.07,r*1.2,rh,x,y+h+rh/2+.1,z);for(let j=0;j<12;j++){const a=j*Math.PI/6;B(trim,.32,.68,.32,x+Math.sin(a)*r,y+h-1.65,z+Math.cos(a)*r,0,a);}for(let yy=3.8;yy<h-3;yy+=4.4)for(let j=0;j<4;j++){const a=j*Math.PI/2+.15;B(MAT2.win,.35,1.35,.12,x+Math.sin(a)*(r+.035),y+yy,z+Math.cos(a)*(r+.035),0,a);B(trim,.64,.14,.26,x+Math.sin(a)*(r+.07),y+yy-.72,z+Math.cos(a)*(r+.07),0,a);}if(!stage){B(MAT.wood,.08,2,.08,x,y+h+rh+1,z);B(MAT2.cloth,1.4,.55,.08,x+.7,y+h+rh+1.45,z)}addCol(cx+x,cz+z,r*1.1,'tower');};
 wall(0,-43,88,1.6,8);wall(-44,0,1.6,86,7.5);wall(44,0,1.6,86,7.5);wall(-25,43,38,1.6,7);wall(25,43,38,1.6,7);
 // Foundations: where the mound falls away outside the curtain walls, a stepped stone revetment carries the wall
 // down to the ground, so the castle sits on a built platform instead of floating on the slope. Only outside the
 // walls (interior routes and doors are untouched) and never across the gate approach.
 {const runs=[[-44,-43,44,-43,0,-1],[-44,-43,-44,43,-1,0],[44,-43,44,43,1,0],[-44,43,-7,43,0,1],[7,43,44,43,0,1]];
  for(const [x0,z0,x1,z1,nx,nz] of runs){const L=Math.hypot(x1-x0,z1-z0),N=Math.max(1,Math.round(L/3));for(let i=0;i<N;i++){const t=(i+.5)/N,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t,base=Y(z);
   const g=Math.min(heightAt(cx+x+nx*1.4,cz+z+nz*1.4),heightAt(cx+x+nx*2.4,cz+z+nz*2.4));if(base-g<.45||(typeof pathDist==='function'&&pathDist(cx+x+nx*1.6,cz+z+nz*1.6)<2.5))continue;const seg=L/N+.04,top=base+.55,bot=g-.5,ox=x+nx*1.15,oz=z+nz*1.15;
   B(plinth,nx?1.5:seg,top-bot,nz?1.5:seg,ox,(top+bot)/2,oz);if(base-g>1.6){const t2=bot+(top-bot)*.45;B(plinth,nx?1.1:seg,t2-bot,nz?1.1:seg,ox+nx*1.15,(t2+bot)/2,oz+nz*1.15);addBox(cx+ox+nx*1.15,cz+oz+nz*1.15,nx?.55:seg/2,nz?.55:seg/2,0,'castle revetment')}
   B(trim,nx?1.6:seg,.16,nz?1.6:seg,ox,top,oz);addBox(cx+ox,cz+oz,nx?.75:seg/2,nz?.75:seg/2,0,'castle revetment')}}}
 // Height hierarchy, low to high: front corners < side towers < gatehouse < rear corners < keep flanks < keep.
 // Rear towers sit wider than the gatehouse pair so they never hide behind it from the village approach.
 for(const a of [[-44,43,3.0,14,5.5,red],[44,43,3.0,14,5.5,red],[-44,4,2.8,17,6,red],[44,4,2.8,17,6,red],[-44,-43,3.4,22,7.5,red],[44,-43,3.4,22,7.5,red],[-8.7,43,3.3,21,7.5,red],[8.7,43,3.3,21,7.5,red]])tower(...a);
 tower(-19,-47,3.1,28,9,slate,keepStone);tower(19,-47,3.1,28,9,slate,keepStone);tower(0,-47,4.4,34,12,slate,keepStone,7);
 // Deep open gate passage: a complete arch in each facade and a stone vault between them.
 const gy=Y(43);for(const zz of [40.4,45.6]){for(const side of [-1,1]){B(stone,1.15,4.7,1.25,side*5.1,gy+2.35,zz);addBox(cx+side*5.1,cz+zz,.575,.625,0,'gate pier');}for(let j=0;j<=14;j++){const a=j*Math.PI/14;B(trim,1.16,.94,1.25,Math.cos(a)*4.9,gy+4.45+Math.sin(a)*4.9,zz,0,0,a-Math.PI/2);}B(stone,12,.9,1.3,0,gy+10,zz);}
 for(const side of [-1,1]){B(stone,1.1,8.5,5.5,side*5.5,gy+4.25,43);addBox(cx+side*5.5,cz+43,.55,2.75,0,'gate wall');B(MAT2.plank,.22,4.2,3.5,side*4.65,gy+2.1,43);B(MAT2.cloth,1.25,2.5,.09,side*3.65,gy+9.2,46.35);B(MAT2.gold,1.35,.12,.12,side*3.65,gy+10.42,46.39);}
 B(stone,12,.65,5.6,0,gy+9.8,43);
 // gatehouse crown: a solid block with battlements and a banner, so the entrance reads from across the valley
 B(stone,13.6,3.6,6.2,0,gy+11.9,43);B(trim,14,.3,6.6,0,gy+13.75,43);for(let q=-6.3;q<=6.4;q+=1.6){B(stone,.9,.8,6.4,q,gy+14.3,43)}for(const xx of[-3.2,0,3.2])B(MAT2.win,.5,1.3,.12,xx,gy+12,46.12);B(MAT2.cloth,2.2,3.2,.1,0,gy+11.4,46.2);B(MAT2.gold,.8,.8,.12,0,gy+11.9,46.27);for(let j=-5;j<=5;j+=1)B(MAT2.iron,.1,1.25,.12,j*.78,gy+7.7,44.6);B(MAT2.iron,8.1,.12,.12,0,gy+7.15,44.6);B(MAT2.cloth,1.4,1.0,.1,0,gy+10.2,46.3);B(MAT2.gold,.55,.55,.14,0,gy+10.2,46.38);
 // Paved avenue, steps on the two inclines, and stone-lined approach.
 for(let z=-20;z<=57;z+=1.0)for(let x=-3.6;x<=3.6;x+=1.2){const wx=cx+x,wz=cz+z;const yy=heightAt(wx,wz);B(MAT2.cobble,1.17,.08,.97,x,yy+.035,z);}
 // Solid stone flights: even risers, a pale tread on each step, cheek walls, real step surfaces, no grass.
 for(const [lo,hi] of [[8,14],[-14,-8]]){const hmax=z=>Math.max(...[-4.2,-2.1,0,2.1,4.2].map(x=>heightAt(cx+x,cz+z)));
  const hA=hmax(lo),hB=hmax(hi),N=Math.max(4,Math.round(Math.abs(hB-hA)/.17)),run=(hi-lo)/N,base=Math.min(hA,hB)-1.2;
  for(let k=0;k<N;k++){const z0=lo+k*run,z1=z0+run,zc=(z0+z1)/2,top=Math.max(hmax(z0),hmax(z1),hmax(zc))+.06;
   B(stone,7.9,top-.08-base,run+.02,0,(top-.08+base)/2,zc);B(trim,7.96,.08,run+.04,0,top-.04,zc);
   for(const side of [-1,1])B(stone,.55,top+.28-base,run+.02,side*4.22,(top+.28+base)/2,zc);
   addSurf(cx,cz+zc,3.95,run/2+.01,0,top)}
  NO_GRASS.push({x:cx,z:cz+(lo+hi)/2,hx:4.8,hz:(hi-lo)/2+.6,rot:0})}
 for(const side of [-1,1]){for(let z=47;z<=57;z+=2){const x=side*4.4,yy=heightAt(cx+x,cz+z);B(stone,1,.8,2.03,x,yy+.34,z);addBox(cx+x,cz+z,.5,1,0,'approach parapet');}for(let z=48;z<=56;z+=4){const x=side*4.4,yy=heightAt(cx+x,cz+z);B(trim,1.3,.22,1.2,x,yy+.85,z);}}
 // Ceremonial approach: tall banner masts at the foot of the gate and an avenue of clipped cypresses that leads
 // the eye up the road to the gatehouse. Trees stand clear of the paving (x ±6.6) and of the stable forecourts.
 for(const side of [-1,1]){const x=side*5.6,z=58.5,yy=heightAt(cx+x,cz+z);B(plinth,.9,.6,.9,x,yy+.3,z);B(MAT.wood,.16,7.5,.16,x,yy+3.9,z);B(trim,.5,.12,.5,x,yy+7.7,z);B(MAT2.cloth,1.15,3,.08,x+side*.62,yy+5.9,z);B(MAT2.gold,.5,.5,.1,x+side*.62,yy+6.3,z+.05);addCol(cx+x,cz+z,.45,'banner mast');
  for(let z2=62;z2<=86;z2+=6){const xx=side*6.6,ty=heightAt(cx+xx,cz+z2);if(Math.abs(ty-heightAt(cx,cz+z2))>1.2||(typeof pathDist==="function"&&pathDist(cx+xx,cz+z2)<2.8)||collidersNear(cx+xx,cz+z2,1).some(c=>c.on&&(c.t==="c"?Math.hypot(cx+xx-c.x,cz+z2-c.z)<c.r+.8:inBox(cx+xx,cz+z2,c,.8))))continue;B(MAT.bark,.2,.9,.2,xx,ty+.45,z2);C(MAT.pine,.05,.75,3.4,xx,ty+2.4,z2,7);C(MAT.pine,.05,.55,1.6,xx,ty+3.7,z2,7);addCol(cx+xx,cz+z2,.4,'cypress')}}
 // Terraces transition through the graded terrain; continuous retaining walls would obstruct building approaches.
 // Lower market square, fountain, practice yard, benches and gardens.
 const floor=(x,z,w,d)=>{for(let a=-w/2+.5;a<w/2;a+=1.1)for(let b=-d/2+.5;b<d/2;b+=1.1){const xx=x+a,zz=z+b;B(MAT2.cobble,1.06,.06,1.06,xx,heightAt(cx+xx,cz+zz)+.025,zz);}};
 floor(-14,36,13,8);floor(14,36,13,8);floor(0,0,10,11);
 for(const [x,z,col] of [[-12,36,MAT2.cloth],[-18,36,MAT2.blue],[12,36,MAT2.gold],[18,36,MAT2.cloth]]){const yy=Y(z);for(const dx of [-1.55,1.55])for(const dz of [-1,1])B(MAT.wood,.12,2.65,.12,x+dx,yy+1.325,z+dz);for(let j=0;j<8;j++)B(j%2?MAT2.cream:col,.43,.12,2.45,x-1.505+j*.43,yy+2.65,z,.12);B(MAT2.plank,3,.14,.85,x,yy+1,z-.1);for(let j=0;j<6;j++)B([MAT.leaf,MAT2.gold,MAT2.cloth][j%3],.27,.26,.28,x-1.2+j*.45,yy+1.21,z-.1);addBox(cx+x,cz+z-.1,1.5,.425,0,'market stall');}
 const fy=Y(0);C(stone,2.45,2.65,.65,0,fy+.325,0);C(MAT2.water,2.25,2.25,.055,0,fy+.65,0);C(trim,.25,.58,1.35,0,fy+.85,0);C(stone,.95,.33,.2,0,fy+1.55,0);C(MAT2.water,.85,.85,.045,0,fy+1.66,0);addCol(cx,cz,2.65,'fountain');
 // Fountain is central, with spacious routes on either side.
 for(const side of [-1,1])for(const z of [-3,4]){const x=side*17;B(trim,9,.22,3,x,Y(z)+.10,z);for(let j=0;j<9;j++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.62,1),MAT.leaf);m.position.set(cx+x-4+j,Y(z)+.62,cz+z);m.scale.set(1,.75,1);K.add(m);}addBox(cx+x,cz+z,4.5,1.5,0,'hedge');for(let j=0;j<6;j++)B(j%2?MAT2.cloth:MAT2.gold,.2,.22,.2,x-3+j*1.2,Y(z)+.42,z+1.1);B(MAT2.plank,2.1,.15,.48,side*9,Y(z)+.48,z);for(const a of [-1,1])B(MAT.stone,.18,.45,.4,side*9+a*.8,Y(z)+.23,z);addBox(cx+side*9,cz+z,1.05,.24,0,'bench');}
 // Arcaded garden walks with open aisles and flagstone bases.
 for(const side of [-1,1])for(let z=-6;z<=6;z+=4){const x=side*37,yy=Y(z);C(trim,.22,.30,3.1,x,yy+1.55,z,8);addCol(cx+x,cz+z,.3,'arcade column');if(z<6){for(let j=0;j<=8;j++){const a=j*Math.PI/8;B(stone,.65,.65,.78,x,yy+2.7+Math.sin(a)*1.55,z+2+Math.cos(a)*1.85,0,0,0);}B(slate,2.0,.22,4,x,yy+4.45,z+2);}}
 // Training dummies and targets.
 for(const x of [27,31,35]){const z=37,yy=Y(z),g=new THREE.Group();g.position.set(cx+x,yy,cz+z);K.add(g);box(g,MAT.wood,.16,1.6,.16,0,.8,0);const top=new THREE.Group();top.position.y=1.05;g.add(top);cyl(top,MAT2.straw,.31,.33,.65,0,.25,0,8);cyl(top,MAT2.straw,.22,.22,.35,0,.75,0,8);box(top,MAT.wood,1.1,.12,.12,0,.31,0);top.userData.keep=true;DUMMIES.push({g:top,x:cx+x,z:cz+z,sx:{x:0,v:0},sz:{x:0,v:0},hits:0});addCol(cx+x,cz+z,.45,'dummy');}
 for(const [x,z] of [[-7,34],[7,34],[-7,17],[7,17],[-7,-5],[7,-5],[-7,-18],[7,-18],[-32,35],[32,35],[-30,-8],[30,-8]])lamppost(K,cx+x,heightAt(cx+x,cz+z),cz+z);
 for(const [x,z] of [[-40,35],[40,35],[-36,17],[36,17],[-39,-34],[39,-34]]){const yy=heightAt(cx+x,cz+z);barrel(K,cx+x,yy,cz+z);crate(K,cx+x+1,yy,cz+z,.7);addCol(cx+x,cz+z,.45,'barrel');addCol(cx+x+1,cz+z,.45,'crate');}
 // Stable forecourt and guard lodge outside the fortification.
 for(const side of [-1,1]){const x=side*16,z=51,yy=heightAt(cx+x,cz+z);for(const dx of [-5,0,5])for(const dz of [-2,2]){const xx=x+dx,zz=z+dz,gy=heightAt(cx+xx,cz+zz);B(MAT.wood,.23,Math.max(2.7,yy+3.1-gy),.23,xx,(gy+yy+3.1)/2,zz);addCol(cx+xx,cz+zz,.18,'stable post');}B(red,10.8,.22,5,x,yy+3.15,z,.12);B(MAT.wood,10,1,.15,x,yy+.5,z-2);for(const dx of [-2.5,2.5]){const xx=x+dx;B(MAT2.straw,2.6,.18,1.4,xx,heightAt(cx+xx,cz+z)+.1,z);B(MAT.wood,1.2,.4,.45,xx,yy+.34,z-1.6);}}
 scene.add(merged(K));
 const room=(x,z,w,d,h,type,name,extra={})=>building({x:cx+x,z:cz+z,y:Y(z),ry:0,w,d,h,type,name,stone:true,castle:true,chimney:false,roofColor:'#b87868',...extra});
 // public district: separate footprints, doors facing the public lanes.
 room(-31,25,14,12,4.6,'smith','Royal Armory',{sign:'ARMORY',chimney:true,roofColor:'#8799a9'});
 room(-13,25,13,12,4.4,'shop','Royal Merchant',{sign:'TRADE'});
 room(13,25,13,12,4.4,'tavern','The Crown and Lantern',{sign:'TAVERN',chimney:true});
 room(31,25,14,12,4.8,'barracks','Guard Barracks',{sign:'GUARDS',roofColor:'#8799a9'});
 // upper terrace, with monumental central keep and two wings on either side.
 room(0,-30,24,18,9,'royal','Dawnspire Throne Hall',{rh:5.5});
 room(-23,-29,13,16,7,'archive','Royal Archive',{mezz:true,roofColor:'#8799a9',sign:'ARCHIVE'});
 room(23,-29,13,16,7,'magic','Magic Tower',{mezz:true,roofColor:'#647e92',rh:5.3,sign:'MAGIC'});
 room(-36,-29,9,15,5.8,'chapel','Royal Chapel',{roofColor:'#8799a9',rh:3.6});
 room(36,-29,9,15,5.8,'council','Council Chamber');
 // garden flanks, slightly separated from the keep so every doorway is usable.
 room(-27,-5,10,9,4.5,'banquet','Banquet Hall');room(27,-5,10,9,4.5,'kitchen','Royal Kitchen',{chimney:true});
 room(-27,7,10,7,4,'quarters','Servants’ Quarters',{roofColor:'#8799a9'});room(27,7,10,7,4,'gallery','Trophy Gallery');
 // exterior lodges: grounded individually on the approach.
 building({x:cx-32,z:cz+51,y:heightAt(cx-32,cz+51),ry:0,w:8,d:6,h:3.7,type:'storage',castle:true,stone:true,name:'Stable Supplies',sign:'SUPPLIES'});
 building({x:cx+32,z:cz+51,y:heightAt(cx+32,cz+51),ry:0,w:8,d:6,h:3.7,type:'house',castle:true,stone:true,name:'Gate Guardhouse',sign:'GUARD'});
 // Royal bedchamber and cellar access are integrated as separate furnished annexes.
 room(-36,-15,9,6,4,'house','Royal Guest Chambers');room(36,-15,9,6,4,'house','Royal Chambers');
}
// Enclosed, geographically isolated lower-level complex, reached from a cellar stair entrance.
{const g=new THREE.Group(),v=VAULT,stone=MAT2.cliff,trim=MAT.stone,iron=MAT2.iron;
 const b=(m,w,h,d,x,y,z)=>box(g,m,w,h,d,v.x+x,v.y+y,v.z+z);
 const wall=(x,z,w,d)=>{b(trim,w,4.5,d,x,2.25,z);addBox(v.x+x,v.z+z,w/2,d/2,0,'vault wall')};
 b(MAT2.cobble,v.w,.16,v.d,0,.06,0);addSurf(v.x,v.z,v.w/2,v.d/2,0,v.y+.14);
 wall(0,-14,38,.6);wall(0,14,38,.6);wall(-19,0,.6,28);wall(19,0,.6,28);
 b(stone,39,1.2,29,0,5.05,0);
 // central east-west corridor, six rooms with gaps facing it
 for(const z of [-3,3])for(const x of [-15,-8,-2,5,12,17]){const w=x===-15||x===17?4:3.5;wall(x,z,w,.55);}
 for(const x of [-6.4,6.4])for(const side of [-1,1])wall(x,side*8.5,.55,11);
 // vaulted arches and lanterns along the circulation spine
 for(let x=-16;x<=16;x+=5.3){for(const side of [-1,1]){b(trim,.48,2.8,.48,x,1.4,side*2.55);for(let j=0;j<6;j++){const a=j*Math.PI/10;b(trim,.55,.52,.72,x,2.5+Math.sin(a)*1.55,side*Math.cos(a)*2.45);}}const f=b(MAT2.flame,.17,.24,.17,x,2.25,-2.4);f.userData.keep=true;f.userData.noShadow=true;TORCHES.push({x:v.x+x,z:v.z-2.4,ry:0,lx:0,lz:0,y:v.y+2.25,col:0xffa049,int:2.1,dist:9,flame:f});}
 // cellar
 for(let x=-17;x<-7;x+=2){barrel(g,v.x+x,v.y,v.z+11.5);crate(g,v.x+x,v.y,v.z+9.7,.8);addCol(v.x+x,v.z+11.5,.45,'barrel');}
 // prison wing: three barred alcoves, beds and open cell fronts
 for(let x=-17;x<-7;x+=3.3){for(let z=-12;z<-6;z+=.42)b(iron,.08,2.5,.08,x,1.25,z);bed(g,v.x+x+1,v.y+.14,v.z-11,0);}
 // treasury, relic gallery, catacombs and sanctuary
 for(const x of [-4,0,4]){crate(g,v.x+x,v.y+.14,v.z-11,.95);b(MAT2.gold,.7,.11,.55,x,.72,-11);addCol(v.x+x,v.z-11,.55,'treasure chest');}
 for(const x of [-4,0,4]){b(trim,1.8,.55,3,x,.3,10);b(stone,1.9,.12,3.1,x,.65,10);addBox(v.x+x,v.z+10,.9,1.5,0,'sarcophagus');}
 for(const x of [10,15]){b(trim,.65,3.1,.65,x,1.55,10);b(MAT2.crystalB,.35,.7,.35,x,3.2,10);addCol(v.x+x,v.z+10,.35,'relic pillar');}
 const arch=new THREE.Mesh(new THREE.TorusGeometry(1.5,.22,6,16,Math.PI),MAT.rune);arch.position.set(v.x+13,v.y+1.6,v.z-11);g.add(arch);b(MAT.rune,.55,1.7,.65,11.5,.85,-11);b(MAT.rune,.55,1.7,.65,14.5,.85,-11);b(darkVaultMaterial(),2.5,1.55,.15,13,.85,-11);
 function darkVaultMaterial(){return new THREE.MeshBasicMaterial({color:'#2a213b'})}
 scene.add(merged(g));
}

{const V=new THREE.Group();
 building({x:136,z:16,ry:0,w:11,d:8,h:3.4,type:'tavern',stories:2,name:'The Gilded Goose',sign:'TAVERN',doorX:-1.5,stone:true});
 building({x:160,z:44,ry:-Math.PI/2,w:9,d:7,h:3.2,type:'smith',roofColor:'#a6b7c4',name:'Blacksmith',sign:'SMITHY',doorX:1.2,stone:true});
 building({x:112,z:30,ry:Math.PI/2+.25,w:8,d:6.5,h:3.1,type:'shop',roofColor:'#d4bf9b',name:'General Merchant',sign:'SHOP',doorX:-1});
 building({x:152,z:68,ry:Math.PI*.82,w:7,d:6,h:3,type:'house',name:'Miller\'s House'});
 building({x:120,z:64,ry:Math.PI*1.15,w:6.5,d:5.6,h:2.9,type:'house',name:'Weaver\'s Cottage'});
 building({x:98,z:50,ry:Math.PI*.55,w:6.4,d:5.4,h:2.9,type:'house',name:'Old Hal\'s House'});
 building({x:119,z:17,ry:0,w:7,d:6,h:3.1,type:'house',name:'Baker’s Cottage',roofColor:'#c9b499',sign:'BAKERY',stone:true});
 building({x:151,z:20,ry:0,w:8,d:6,h:3.2,type:'house',name:'Herbalist’s House',roofColor:'#b7a4a0',sign:'HERBS'});
 building({x:139,z:67,ry:Math.PI,w:8,d:6,h:3.1,type:'house',name:'Briarwick Lodge',roofColor:'#a9b0b4',stone:true});
 // central well
 {const wx=136,wz=40,y=heightAt(wx,wz);cyl(V,MAT.stone,1.3,1.4,1,wx,y+.5,wz,14);cyl(V,MAT2.water,1.05,1.05,.05,wx,y+.85,wz,14);
  for(const sx of[-1,1])box(V,MAT.wood,.18,2.4,.18,wx+sx*1.1,y+1.6,wz);box(V,MAT.wood,2.6,.14,.14,wx,y+2.6,wz);
  box(V,MAT.roof,3,.12,1.4,wx,y+3,wz+.55,.6,0,0);box(V,MAT.roof,3,.12,1.4,wx,y+3,wz-.55,-.6,0,0);cyl(V,MAT.wood,.18,.15,.3,wx+.3,y+1.6,wz,8);addCol(wx,wz,1.5,'well')}
 // square dressing
 {const B=heightAt(126,31)-.08;const nb=new THREE.Group();nb.position.set(126,B,31);nb.rotation.y=.6;V.add(nb);for(const sx of[-1,1])box(nb,MAT.wood,.15,2.2,.15,sx*.9,1.1,0);box(nb,MAT2.plank,2,1.2,.08,0,1.55,0);
  for(let k=0;k<4;k++)box(nb,MAT2.cream,.4,.5,.02,-.6+k*.4,1.55+hash(k,2)*.2-.1,.05,0,0,rr(-.1,.1));addCol(126,31,.9,'board');NPC_SPOTS.push([{x:126,z:32},'quest board'])}
 {const st=new THREE.Group();st.position.set(120,heightAt(120,45)-.08,45);st.rotation.y=-.9;V.add(st);for(const sx of[-1,1])for(const sz of[-1,1])box(st,MAT.wood,.12,2.4,.12,sx*1.2,1.2,sz*.7);
  box(st,MAT.wood,2.6,.9,1.5,0,.45,0);const aw=box(st,MAT2.cloth,2.8,.08,1.9,0,2.4,.15,.25,0,0);for(let k=0;k<6;k++)box(st,[MAT2.gold,MAT.leaf,MAT2.cloth][k%3],.25,.2,.25,-.9+k*.36,1,0);addCol(120,45,1.4,'stall');NPC_SPOTS.push([{x:121,z:46},'market'])}
 for(const[x,z]of[[128,48],[146,30],[144,52],[126,22],[108,40],[164,58]])lamppost(V,x,heightAt(x,z),z);
 for(const[x,z]of[[168,40],[168,47],[109,24],[148,10],[129,72]]){barrel(V,x,heightAt(x,z),z);addCol(x,z,.45,'barrel')}
 for(const[x,z]of[[170,52],[106,36],[142,10]]){crate(V,x,heightAt(x,z),z,.7,rr(0,1));crate(V,x+.2,heightAt(x,z)+.7,z,.5,rr(0,1));addCol(x,z,.6,'crate')}
 fenceLine(V,[[158,78],[166,72],[170,62]]);fenceLine(V,[[112,72],[106,66],[104,58]]);
 // vegetable garden
 for(let r=0;r<4;r++)for(let k=0;k<6;k++){const x=161+k*.9,z=79+r*1.1;const m=box(V,k%2?MAT.leaf:MAT2.cloth,.35,.3,.35,x,heightAt(x,z)+.15,z,0,rr(0,1),0)}
 scene.add(merged(V))}

// Briarwick: handcrafted market square and small residential courtyards.
{const G=new THREE.Group(),stone=pmat({color:'#b5a58d'}),edge=pmat({color:'#837562'}),flagMats=['#b64b38','#5376a8','#c7af7d','#6c9359'].map(color=>pmat({color,side:THREE.DoubleSide}));
 // Broad irregular paving stones set flush into the existing terrain.
 for(let z=26;z<=55;z+=1.15)for(let x=123;x<=151;x+=1.25){if(Math.hypot((x-136)*.85,z-40)>15||hash(x,z)<.18)continue;const xx=x+(hash(z,x)-.5)*.3,zz=z+(hash(x+4,z)-.5)*.28;const m=box(G,hash(x,z+2)>.72?edge:stone,1.05,.075,.91,xx,0,zz,0,0,0);const q=m.geometry.attributes.position;for(let k=0;k<q.count;k++)q.setY(k,q.getY(k)+heightAt(xx+q.getX(k),zz+q.getZ(k))-.005);m.geometry.computeVertexNormals();}
 // Overhead festival bunting follows clear pedestrian lanes.
 for(const [ax,az,bx,bz] of [[125,29,146,29],[125,50,151,50],[124,32,124,48]]){const ay=heightAt(ax,az)+4.6,by=heightAt(bx,bz)+4.6,L=Math.hypot(bx-ax,bz-az),ang=Math.atan2(bz-az,bx-ax);for(const [x,z,y] of [[ax,az,ay],[bx,bz,by]]){box(G,MAT.wood,.16,4.7,.16,x,y-2.35,z);addCol(x,z,.12,'banner pole');}for(let i=0;i<Math.ceil(L/.85);i++){const t=(i+.5)/Math.ceil(L/.85),x=ax+(bx-ax)*t,z=az+(bz-az)*t,y=ay+(by-ay)*t-.75*Math.sin(t*Math.PI);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([-.32,0,0,.32,0,0,.02,-.52,0],3));geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,.5,0],2));geo.computeVertexNormals();const m=new THREE.Mesh(geo,flagMats[i%4]);m.rotation.y=-ang;m.position.set(x,y,z);G.add(m);box(G,MAT.wood,.90,.025,.025,x,y,z,0,-ang,0);}}
 // Benches, flower boxes and outdoor work supplies.
 for(const [x,z,ry] of [[133,56,0],[148,26,0],[116,42,Math.PI/2],[144,60,0]]){const g=new THREE.Group();g.position.set(x,heightAt(x,z),z);g.rotation.y=ry;G.add(g);box(g,MAT2.plank,1.8,.13,.48,0,.55,0);for(const a of [-1,1])box(g,MAT.wood,.16,.55,.4,a*.65,.275,0);box(g,MAT.wood,1.8,.12,.1,0,.94,-.23);addBox(x,z,.9,.28,ry,'bench');}
 for(const [x,z] of [[115,23],[156,24],[143,61],[115,37],[155,39],[128,57]]){const y=heightAt(x,z);box(G,MAT.wood,1.65,.42,.55,x,y+.21,z);box(G,MAT.bark,1.48,.07,.43,x,y+.43,z);for(let i=0;i<7;i++){const xx=x-.65+i*.21;box(G,MAT.leaf,.19,.27,.2,xx,y+.57,z);box(G,i%2?MAT2.gold:MAT2.cloth,.14,.12,.14,xx,y+.76,z);}addBox(x,z,.83,.28,0,'planter');}
 for(const [x,z] of [[156,26],[117,53],[145,65]]){const y=heightAt(x,z);for(let i=0;i<5;i++)cyl(G,MAT.bark,.17,.2,1.5,x+(i%3)*.36,y+.2+Math.floor(i/3)*.32,z,8,Math.PI/2);addBox(x+.4,z,.65,.8,0,'woodpile');}
 scene.add(merged(G));}


yield;
/* =====================================================================
   3. TRAINING GROUNDS
   ===================================================================== */
{const G=new THREE.Group(),cx=142,cz=122,y=TRAIN_Y+.2;
 fenceLine(G,[[cx-12,cz-9],[cx-3,cz-9.2]]);fenceLine(G,[[cx+3,cz-9.2],[cx+12,cz-9],[cx+12.2,cz+9],[cx-12,cz+9.1],[cx-12,cz-9]]);
 // dummies
 const dmat=MAT2.straw;
 for(const[dx,dz]of[[-6,-3],[-6,2],[-2,-5]]){const x=cx+dx,z=cz+dz,b=new THREE.Group();b.position.set(x,heightAt(x,z),z);scene.add(b);
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,1,6),MAT.wood);post.position.y=.5;b.add(post);
  const top=new THREE.Group();top.position.y=1;b.add(top);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.32,.36,.95,9),dmat);body.position.y=.45;top.add(body);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(1.3,.14,.14),MAT.wood);arm.position.y=.7;top.add(arm);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.24,8,6),MAT2.cream);head.position.y=1.15;top.add(head);
  const rope=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.06,9),MAT.bark);rope.position.y=.25;top.add(rope);
  shade(b);DUMMIES.push({g:top,x,z,sx:{x:0,v:0},sz:{x:0,v:0},hits:0});addCol(x,z,.45,'dummy')}
 // weapon racks
 for(const[dx,dz,ry]of[[9,-6,-Math.PI/2],[9,1,-Math.PI/2]]){const r=new THREE.Group();r.position.set(cx+dx,y,cz+dz);r.rotation.y=ry;G.add(r);box(r,MAT.wood,2.2,.12,.12,0,1.4,0);box(r,MAT.wood,2.2,.12,.12,0,.3,0);
  for(const sx of[-1,1])box(r,MAT.wood,.12,1.6,.5,sx*1.05,.8,0);for(let k=0;k<5;k++){const sp=k%2;box(r,sp?MAT.wood:MAT2.cream,.05,sp?2:1.2,.05,-.8+k*.4,sp?1:.8,0,.12,0,0);if(sp)box(r,MAT2.iron,.12,.25,.03,-.8+k*.4,2.05,.1)}
  addBox(cx+dx,cz+dz,1.15,.35,ry,'rack')}
 // archery targets + hay bales
 for(const dx of[-4,4]){const x=cx+dx,z=cz+7.5,t=new THREE.Group();t.position.set(x,heightAt(x,z),z);t.rotation.y=Math.PI;G.add(t);
  for(const sx of[-1,1])box(t,MAT.wood,.1,2,.1,sx*.6,.95,-.15,-.15,0,0);const disc=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.2,16),MAT2.target);disc.rotation.x=Math.PI/2-.15;disc.position.set(0,1.35,0);t.add(disc);addCol(x,z,.8,'target')}
 for(const[dx,dz]of[[-9,6],[-8,7.2],[9.5,7]]){box(G,MAT2.straw,1.2,.7,.8,cx+dx,heightAt(cx+dx,cz+dz)+.35,cz+dz,0,rr(0,1),0);addCol(cx+dx,cz+dz,.7,'hay')}
 // sparring ring of stones
 for(let k=0;k<14;k++){const a=k/14*6.283,x=cx+3+Math.cos(a)*4,z=cz+Math.sin(a)*4;rock(G,x,z,.22,.1)}
 scene.add(merged(G))}


yield;
/* =====================================================================
   4. RIVER CROSSING — water, banks, bridge, reeds, waterfall
   ===================================================================== */
const WATER_MESHES=[];let FALL=null;
{// water ribbon along the river, following its own surface level
 const P=[],UV=[],N=[],I=[];let acc=0;const half=5.6;
 for(let i=0;i<RS.length;i++){const a=RS[Math.max(0,i-1)],b=RS[Math.min(RS.length-1,i+1)];let tx=b.x-a.x,tz=b.z-a.z;const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;
  const nx=-tz,nz=tx,r=RS[i];P.push(r.x+nx*half,r.water,r.z+nz*half,r.x-nx*half,r.water,r.z-nz*half);UV.push(0,r.s/6,1.9,r.s/6);N.push(0,1,0,0,1,0);
  if(i<RS.length-1){const q=i*2;I.push(q,q+2,q+1,q+1,q+2,q+3)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);
 const w=new THREE.Mesh(g,MAT2.water);w.receiveShadow=true;scene.add(w);WATER_MESHES.push(w);
 // find the steepest drop → waterfall sheet + splash
 let best=0,bi=0;for(let i=1;i<RS.length;i++){const d=RS[i-1].water-RS[i].water;if(d>best){best=d;bi=i}}
 if(best>1.5){let i0=bi,i1=bi;while(i0>1&&RS[i0-1].water-RS[i0].water>.3)i0--;while(i1<RS.length-1&&RS[i1].water-RS[i1+1].water>.3)i1++;
  const a=RS[i0],b=RS[i1];FALL={x:b.x,z:b.z,y:b.water,top:a.water,ax:a.x,az:a.z};
  const fg=new THREE.PlaneGeometry(9,a.water-b.water+.6,1,4);const fm=new THREE.Mesh(fg,MAT2.fall);const mx=(a.x+b.x)/2,mz=(a.z+b.z)/2;fm.position.set(mx,(a.water+b.water)/2,mz);
  fm.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);fm.rotation.x=-Math.atan2(Math.hypot(b.x-a.x,b.z-a.z),a.water-b.water);scene.add(fm);WATER_MESHES.push(fm)}}
// bridge at the crossing
{const G=new THREE.Group(),bx=61,bz=60;const q=polyDist(bx,bz,RIVER),a=RIVER[q.i],b=RIVER[q.i+1],dir=Math.atan2(b[1]-a[1],b[0]-a[0]);const ry=-dir+Math.PI/2;// span across the flow
 const len=16,wd=2.6,ri=riverInfo(bx,bz),dy=Math.max(ri.water+1.1,heightAt(bx-Math.cos(ry)*8,bz+Math.sin(ry)*8)+.15);
 const br=new THREE.Group();br.position.set(bx,0,bz);br.rotation.y=ry;G.add(br);
 const arch=x=>dy+.45*Math.cos(x/len*Math.PI);
 for(let k=-len/2;k<len/2;k+=.5){const y=arch(k+.25);box(br,MAT2.plank,.48,.12,wd,k+.25,y,0,0,0,(arch(k+.5)-arch(k))/.5*-1)}
 for(const sz of[-1,1]){for(let k=-len/2;k<=len/2;k+=2){const y=arch(k);box(br,MAT.wood,.16,1.1,.16,k,y+.5,sz*(wd/2-.08))}
  for(let k=-len/2;k<len/2;k+=2){const y=(arch(k)+arch(k+2))/2;box(br,MAT.wood,2.05,.12,.1,k+1,y+.95,sz*(wd/2-.08),0,0,-(arch(k+2)-arch(k))/2)}}
 for(const k of[-4,4])for(const sz of[-1,1])cyl(br,MAT.wood,.18,.22,6,k,dy-2.8,sz*(wd/2-.2),6);
 scene.add(merged(G));
 for(let k=-len/2;k<len/2;k+=1){const x=bx+Math.cos(ry)*(k+.5),z=bz-Math.sin(ry)*(k+.5);addSurf(x,z,.55,wd/2,ry,arch(k+.5)+.07)}
 for(const sz of[-1,1])addBox(bx-Math.sin(ry)*sz*(wd/2+.05),bz-Math.cos(ry)*sz*(wd/2+.05),len/2,.1,ry,'rail');
 window.__bridge={x:bx,z:bz,ry,len,wd}}
// reeds + shore rocks
{const reedTex=cardTex(32,(g,n,P)=>{for(let i=0;i<9;i++){const x=rr(2,n-2)|0,h=rr(18,31)|0;for(let y=0;y<h;y++)P(x,n-1-y,y>h-6&&i%3==0?'#5c3a26':y>h*.5?'#699031':'#2f6828');if(i%3==0)P(x-1,n-h+1,'#5c3a26',3,4)}});
 const items=[];for(let i=0;i<RS.length;i+=1){const r=RS[i];for(let k=0;k<3;k++){const a=rr(0,6.28),d=rr(4.2,7.5),x=r.x+Math.cos(a)*d,z=r.z+Math.sin(a)*d;const ri=riverInfo(x,z);if(ri.d>4&&ri.d<8&&heightAt(x,z)>ri.water-.4&&Math.abs(x)<BOUND+20)items.push({x,z,s:rr(.8,1.3),a:rr(0,6)})}}
 chunked(items,()=>crossQuad(1,1.5),pmat({tex:reedTex,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,wind:.14}),(o,it)=>{o.position.set(it.x,heightAt(it.x,it.z)-.05,it.z);o.rotation.set(0,it.a,0);o.scale.setScalar(it.s)});
 const G=new THREE.Group();for(let i=0;i<RS.length;i+=2){const r=RS[i];const a=rr(0,6.28),d=rr(3.5,6.5),x=r.x+Math.cos(a)*d,z=r.z+Math.sin(a)*d;if(Math.abs(z)<BOUND+10)rock(G,x,z,rr(.3,.9),.3)}
 // boulders at the waterfall foot
 if(FALL)for(let k=0;k<10;k++){const a=rr(0,6.28),d=rr(5,9);rock(G,FALL.x+Math.cos(a)*d,FALL.z+Math.sin(a)*d,rr(.8,1.8),.3,MAT2.cliff)}
 scene.add(merged(G))}


yield;
/* =====================================================================
   5. STONE CAVERN — canyon carved into the hill, roofed with rock
   ===================================================================== */
const CAVE_ROOF=[],OLD_MINE_NODES=[];
const inCave=(x,z)=>polyDist(x,z,CAVE).d<3.3&&Math.hypot(x+104,z+136)>2.5||polyDist(x,z,CAVE2).d<3.1||Math.hypot(x-CHAMBER.x,z-CHAMBER.z)<CHAMBER.r+1.5;
{const G=new THREE.Group(),R=new THREE.Group(),fy=CAVE_FLOOR;
 const roofMat=pmat({tex:T2.cliff});
 const roofAlong=(poly,w,hgt)=>{for(let i=0;i<poly.length-1;i+=1){const a=poly[i],b=poly[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(i===0)continue;
  const m=box(R,roofMat,w,1.6,L+1.2,(a[0]+b[0])/2,fy+hgt+rr(-.2,.3),(a[1]+b[1])/2,rr(-.08,.08),Math.atan2(b[0]-a[0],b[1]-a[1]),rr(-.1,.1))}};
 roofAlong(CAVE,9,5.2);roofAlong(CAVE2,8.5,4.8);
 // Continuous rough rock banks enclose both winding shafts.
 for(const poly of [CAVE,CAVE2])for(let i=0;i<poly.length-1;i++){const a=poly[i],b=poly[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);if(l<.05)continue;const ang=Math.atan2(dx,dz);for(const side of [-1,1]){const x=(a[0]+b[0])/2+side*Math.cos(ang)*3.6,z=(a[1]+b[1])/2-side*Math.sin(ang)*3.6;if(Math.hypot(x-CHAMBER.x,z-CHAMBER.z)<CHAMBER.r+1)continue;box(G,MAT2.cliff,1.6,6,l+.65,x,fy+2.5,z,0,ang);}}
 for(let i=0;i<36;i++){const a=i*Math.PI/18,x=CHAMBER.x+Math.sin(a)*12,z=CHAMBER.z+Math.cos(a)*12;if(polyDist(x,z,CAVE).d<4||polyDist(x,z,CAVE2).d<4)continue;const q=new THREE.Mesh(new THREE.DodecahedronGeometry(2.1,0),MAT2.cliff);q.position.set(x,fy+3.2,z);q.scale.set(1,2.6,1);q.rotation.y=a;G.add(q);}

 const dome=new THREE.Mesh(new THREE.CylinderGeometry(CHAMBER.r+3,CHAMBER.r+3.5,2,14),roofMat);dome.position.set(CHAMBER.x,fy+8.2,CHAMBER.z);R.add(dome);
 // mine entrance, supports, rails, ore seams and crystals
 const ex=-104,ez=-137,ea=Math.atan2(CAVE[2][0]-CAVE[0][0],CAVE[2][1]-CAVE[0][1]);
 for(const s of[-1,1]){const x=ex+Math.cos(ea)*s*3.4,z=ez-Math.sin(ea)*s*3.4;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(2.2,0),MAT2.cliff);m.position.set(x,fy+1.8,z);m.scale.set(1,1.9,1);m.rotation.y=rr(0,3);G.add(m);addCol(x,z,1.8,'rock')}
 for(let k=-2;k<=2;k++){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1.5+hash(k,4)*.5,0),MAT2.cliff);m.position.set(ex+Math.cos(ea)*k*1.8,fy+5.1+hash(k,7)*.6,ez-Math.sin(ea)*k*1.8);m.rotation.set(rr(0,3),rr(0,3),0);m.scale.y=.8;G.add(m)}
 for(const sx of[-1,1])box(G,MAT.wood,.34,4.2,.34,ex+Math.cos(ea)*sx*2.45,fy+1.95,ez-Math.sin(ea)*sx*2.45,0,ea,0);
 box(G,MAT.wood,5.7,.42,.42,ex,fy+4.05,ez,0,ea,0);
 for(const sx of[-1,1])box(G,MAT.wood,.26,3.7,.26,ex+Math.cos(ea)*sx*2.85-Math.sin(ea)*.5,fy+1.6,ez-Math.sin(ea)*sx*2.85-Math.cos(ea)*.5,0,ea+sx*.34,0);
 const sign=box(G,MAT.wood,2.2,.5,.12,ex+Math.sin(ea)*2.5,fy+3.2,ez+Math.cos(ea)*2.5,0,ea,0);sign.userData.keep=true;
 box(G,MAT2.cream,1.72,.26,.04,sign.position.x,sign.position.y,sign.position.z+.08*Math.cos(ea),0,ea,0);
 const makeLantern=(x,z,y=fy+2.2,col=0xffa040,int=1.5,dist=10)=>{
  const g=new THREE.Group();g.position.set(x,y,z);G.add(g);box(g,MAT2.iron,.38,.09,.38,0,.23,0);box(g,MAT2.iron,.38,.09,.38,0,-.23,0);for(const a of [-1,1])for(const b of [-1,1])box(g,MAT2.iron,.045,.46,.045,a*.15,0,b*.15);box(g,MAT2.glowW,.25,.36,.25,0,0,0);box(g,MAT2.iron,.06,.32,.06,0,.43,0);TORCHES.push({x,z,ry:0,lx:0,lz:0,y,col,int,dist});};
 // Continuous rails and evenly spaced sleepers on each actual tunnel branch.
 for(const tunnel of [CAVE,CAVE2]){let carry=0;for(let i=0;i<tunnel.length-1;i++){
  const a=tunnel[i],b=tunnel[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.01)continue;const ang=Math.atan2(b[0]-a[0],b[1]-a[1]);const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
  for(const side of [-1,1])box(G,MAT2.iron,.075,.09,L+.04,mx+Math.cos(ang)*side*.42,fy+.15,mz-Math.sin(ang)*side*.42,0,ang,0);
  for(let d=carry;d<L;d+=.68){const t=d/L,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;box(G,MAT.wood,1.35,.11,.22,x,fy+.055,z,0,ang,0);}carry=(carry-L)%.68;if(carry<0)carry+=.68;
  if(i%3===1){for(const side of [-1,1]){box(G,MAT.wood,.25,3.8,.25,mx+Math.cos(ang)*side*2,fy+1.9,mz-Math.sin(ang)*side*2,0,ang,0);}box(G,MAT.wood,4.3,.28,.32,mx,fy+3.65,mz,0,ang,0);makeLantern(mx+Math.cos(ang)*1.75,mz-Math.sin(ang)*1.75,fy+2.8,0xffad60,2,11);}
 }}
 const spots=[...CAVE.slice(2),...CAVE2.slice(1)];
 for(let k=0;k<18;k++){const p=spots[(rr(0,spots.length)|0)],a=rr(0,6.28),x=p[0]+Math.cos(a)*rr(1.4,2.4),z=p[1]+Math.sin(a)*rr(1.4,2.4);const c=new THREE.Mesh(new THREE.ConeGeometry(rr(.2,.45),rr(.8,2),6),MAT2.cliff);c.position.set(x,fy+.5,z);G.add(c)}
 const mineNodes=[
  {x:-114,z:-150,t:0,s:.9},{x:-120,z:-162,t:1,s:1.0},{x:-132,z:-174,t:2,s:1.02},
  {x:-144,z:-169,t:1,s:.95},{x:-147,z:-160,t:3,s:1.08},{x:-139,z:-181,t:2,s:1.0},
  {x:-126,z:-186,t:4,s:1.06},{x:-118,z:-178,t:0,s:.92}
 ];
 for(const n of mineNodes)if(inCave(n.x,n.z))OLD_MINE_NODES.push(n);
 const crys=new THREE.Group();crys.position.set(-149,fy,-161);G.add(crys);crys.userData.keep=true;
 for(let k=0;k<9;k++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.35,0),k%3?MAT2.crystalA:MAT2.crystalB);m.scale.set(1,2.6+hash(k,1)*1.5,1);m.position.set(rr(-1.2,1.2),.7,rr(-1.2,1.2));m.rotation.set(rr(-.4,.4),rr(0,3),rr(-.4,.4));crys.add(m)}
 OLD_MINE_NODES.push({x:-130,z:-183,t:4,s:1.12});TORCHES.push({x:-149,z:-161,ry:0,lx:0,lz:0,y:fy+1.4,col:0x7fd8ff,int:1.4,dist:11});
 for(const[t,d]of[[.25,1],[.75,-1]]){const i=Math.floor(t*(CAVE.length-1)),p=CAVE[i],q=CAVE[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]);const x=p[0]-Math.sin(a)*2.7*d,z=p[1]+Math.cos(a)*2.7*d;makeLantern(x,z,fy+2.2,0xffa040,1.5,10)}
 makeLantern(CHAMBER.x+5,CHAMBER.z-5,fy+2.2,0xffa040,1.6,13);
 // Handcrafted loading and supply scenes, placed off the main travel lane.
 const cart=(x,z,ry,loaded)=>{const g=new THREE.Group();g.position.set(x,heightAt(x,z),z);g.rotation.y=ry;G.add(g);box(g,MAT.wood,1.05,.14,1.7,0,.48,0);for(const side of [-1,1]){box(g,MAT2.plank,.12,.65,1.7,side*.51,.8,0);box(g,MAT2.plank,1.05,.65,.12,0,.8,side*.8);for(const zz of [-.62,0,.62])box(g,MAT2.iron,.07,.74,.1,side*.58,.81,zz);for(const zz of [-.56,.56]){cyl(g,MAT2.iron,.26,.26,.12,side*.57,.27,zz,12,0,0,Math.PI/2);cyl(g,MAT.wood,.12,.12,.14,side*.64,.27,zz,10,0,0,Math.PI/2);}}for(const side of [-1,1])box(g,MAT2.iron,.08,.09,1.84,side*.57,1.15,0);if(loaded)for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.19+hash(i,19)*.09,0),i%3===0?MAT2.gold:MAT2.crystalA);m.position.set((hash(i,1)-.5)*.7,.76+hash(i,2)*.28,(hash(i,3)-.5)*1.25);g.add(m);}addBox(x,z,.65,.95,ry,'mine cart');};
 cart(-123,-174,.35,true);cart(-132,-178,1.1,false);
 const sx=-120,sz=-181,sy=heightAt(sx,sz);table(G,sx,sy,sz,1.65,.75,.2);addBox(sx,sz,.9,.5,.2,'mine workbench');
 for(let i=0;i<3;i++)box(G,MAT2.iron,.3,.08,.13,sx-.5+i*.45,sy+.87,sz);crate(G,sx+1.5,heightAt(sx+1.5,sz),sz,.7);barrel(G,sx+1.5,heightAt(sx+1.5,sz+1),sz+1);addCol(sx+1.5,sz,.6,'mine supply');makeLantern(sx,sz,sy+2.3,0xffb266,2.2,12);
 // Crystal clusters and gold seams along chamber edges (decorative, separate from harvest nodes).
 for(let k=0;k<8;k++){const a=.3+k*.76,x=CHAMBER.x+Math.cos(a)*9.1,z=CHAMBER.z+Math.sin(a)*9.1;if(polyDist(x,z,CAVE).d<3||polyDist(x,z,CAVE2).d<3)continue;const y=heightAt(x,z);for(let j=0;j<5;j++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.22+hash(k,j)*.17,0),k%3===0?MAT2.gold:MAT2.crystalA);m.scale.set(.8,2.4+hash(j,k)*1.8,.8);m.position.set(x+(hash(j,k+4)-.5)*.7,y+.55,z+(hash(k,j+4)-.5)*.7);m.rotation.z=(hash(j,k+8)-.5)*.6;G.add(m);}if(k%2===0)TORCHES.push({x,z,ry:0,lx:0,lz:0,y:y+.7,col:k%3===0?0xffbd55:0x54dfd0,int:1.1,dist:6});}
 for(let k=0;k<40;k++){const a=k*2.399,r=7+hash(k,12)*2,x=CHAMBER.x+Math.cos(a)*r,z=CHAMBER.z+Math.sin(a)*r;rock(G,x,z,.13+hash(k,5)*.22,.2,MAT2.cliff);}
 makeLantern(-130,-174,fy+3.2,0xffa040,2.2,13);
 scene.add(merged(G));
 // roof: kept separate — invisible to the camera while inside, but still casts the cave's darkness
 R.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});scene.add(R);CAVE_ROOF.push(roofMat)}


yield;
/* =====================================================================
   6. ANCIENT PORTAL — ruined ring on the hilltop
   ===================================================================== */
let PORTAL=null;
{const G=new THREE.Group(),px=0,pz=-152,y=PORTAL_TOP;
 cyl(G,MAT2.cobble,9,9.4,.6,px,y-.15,pz,24);cyl(G,MAT.rune,3,3,.1,px,y+.17,pz,20);
 for(let k=0;k<10;k++){const a=k/10*6.283,x=px+Math.cos(a)*7.6,z=pz+Math.sin(a)*7.6,h=[4.5,3.1,4.8,1.6,4.2,2.2,4.6,3.6,1.2,4.4][k];
  cyl(G,MAT.stone,.55,.65,h,x,y+h/2,z,8);if(h>4)box(G,MAT.stone,1.4,.4,1.4,x,y+h+.2,z,0,a,0);addCol(x,z,.75,'pillar');
  if(h<2.5){const f=cyl(G,MAT.stone,.5,.5,2.6,x+Math.cos(a+1.6)*1.8,y+.5,z+Math.sin(a+1.6)*1.8,8,Math.PI/2,a,0)}}
 // arch
 const ag=new THREE.Group();ag.position.set(px,y,pz);G.add(ag);for(const s of[-1,1]){box(ag,MAT.rune,1.1,6,1.1,s*2.6,3,0);addCol(px+s*2.6,pz,.8,'arch')}
 const arc=new THREE.Mesh(new THREE.TorusGeometry(2.6,.55,6,14,Math.PI),MAT.rune);arc.position.y=6;ag.add(arc);
 // overgrowth
 for(let k=0;k<22;k++){const a=rr(0,6.28),r=rr(6.8,9.2),x=px+Math.cos(a)*r,z=pz+Math.sin(a)*r;const m=new THREE.Mesh(new THREE.IcosahedronGeometry(rr(.45,.9),1),MAT.leaf);m.position.set(x,y+rr(0,.3),z);m.scale.y=.6;G.add(m)}
 for(let k=0;k<10;k++){const a=k/10*6.283,x=px+Math.cos(a)*7.6,z=pz+Math.sin(a)*7.6;for(let j=0;j<3;j++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.3,1),MAT.leaf);m.position.set(x+Math.cos(a+j)*.55,y+.4+j*rr(.5,1.1),z+Math.sin(a+j)*.55);m.scale.set(1,.7,1);G.add(m)}}
 scene.add(merged(G));
 // the portal surface: stepped swirl shader
 const pu={uT:{value:0}};const pm=new THREE.ShaderMaterial({uniforms:pu,side:THREE.DoubleSide,
  vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uT;varying vec2 vU;void main(){vec2 p=vU*2.-1.;p.y*=1.25;float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);
   float s=sin(a*3.+r*9.-uT*3.)+sin(a*5.-r*14.+uT*2.);float b=floor((s*.25+.5+ (1.-r)*.6)*4.)/4.;
   vec3 c=mix(vec3(.12,.1,.3),vec3(.48,.31,.69),b);c=mix(c,vec3(.59,.85,.94),step(.85,b+(1.-r)*.3));c=mix(c,vec3(1.),step(.96,1.-r*1.7));
   gl_FragColor=vec4(c,1.);}`});
 const surf=new THREE.Mesh(new THREE.CircleGeometry(2.25,24),pm);surf.position.set(px,y+3.3,pz);surf.scale.y=1.35;scene.add(surf);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.5,1.4,200,8,1,true),new THREE.MeshBasicMaterial({color:'#97d8f0',transparent:true,opacity:.22,depthWrite:false,fog:false}));beam.position.set(px,y+100,pz);scene.add(beam);
 const floaters=[];for(let k=0;k<7;k++){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(rr(.3,.7),0),MAT.rune);scene.add(m);floaters.push({m,a:k*.9,r:rr(3.5,6),h:rr(2,6)});m.castShadow=true}
 TORCHES.push({x:px,z:pz,ry:0,lx:0,lz:0,y:y+3.3,col:0xa070ff,int:1.8,dist:14});
 PORTAL={pu,floaters,x:px,z:pz,y,beam,mat:pm}}


yield;
/* =====================================================================
   7. PINEWOOD FOREST + vegetation across the whole valley
   ===================================================================== */
// pine geometry/materials (as in the lab, chunked across the valley)
// Feathered spruce boughs: transparent gaps between individual needle sprays.
const frondTex=cardTex(64,(g,n,P)=>{
 for(let x=0;x<n;x++){
  const t=x/(n-1), envelope=Math.pow(Math.sin(Math.PI*(.08+.92*t)),.72);
  for(let y=0;y<n;y++){
   const side=y<32?-1:1, d=Math.abs(y-31.5), tooth=(x+Math.floor(d*.62)+side*3)%9;
   const width=(8+21*envelope)*(tooth<2?.60:tooth<4?.85:1);
   if(d>width||t>.97&&d>2)continue;
   if(d>5&&tooth===0&&hash(x,y)>.30)continue;
   const edge=d/Math.max(1,width), grain=hash(x,y), rib=(x+Math.floor(d*.62)+side*3)%9;
   let c=side<0?'#245c42':'#153c31';
   if(edge>.78)c=side<0?'#48835a':'#20513d';
   if(rib>=3&&rib<=5)c=side<0?(edge>.48?'#83ad58':'#468052'):'#2f6947';
   if(grain>.91)c=side<0?'#a0bd6a':'#437d50';
   if(grain<.10)c='#163c32';
   if(d<1.5)c=t<.22?'#76503a':'#41623e';
   P(x,y,c);
  }
 }
});
const barkP=ptex(32,(g,n,P)=>{P(0,0,'#712c28',n,n);for(let x=0;x<n;x+=4){for(let y=0;y<n;y++){if(vnoise(x*.5,y*.2)>.5)P(x,y,'#4a1918');if(hash(x,y)>.8)P(x+1,y,'#a0603a')}}for(let i=0;i<30;i++)P(rr(0,n)|0,rr(0,n)|0,'#3a2030',1,3)});
const frondGeo=(()=>{const P=[],UV=[],N=[],I=[],seg=4,a=.62;for(const side of[-1,1]){for(let k=0;k<=seg;k++){const x=k/seg,dr=-x*x*.45;
  P.push(x,dr,0, x,dr-Math.sin(a)*.5,side*Math.cos(a)*.5);UV.push(x,.5, x,side<0?0:1);const ny=Math.cos(a),nz=side*Math.sin(a);N.push(0,ny,nz,0,ny,nz)}
  const b=(side<0?0:1)*(seg+1)*2;for(let k=0;k<seg;k++){const q=b+k*2;I.push(q,q+2,q+3,q,q+3,q+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g})();
const PINES=[];
// Legacy placement still runs (results discarded) so the shared random sequence — and everything placed after the trees — stays identical.
{const PINES=[];// dense forest with spacing, plus scattered pines across the valley
 const occ=new Map(),key=(x,z)=>Math.floor(x/3)+','+Math.floor(z/3);
 const ok=(x,z,r)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const l=occ.get((Math.floor(x/3)+i)+','+(Math.floor(z/3)+j));if(l)for(const p of l)if(Math.hypot(p[0]-x,p[1]-z)<r)return false}return true};
 const add=(x,z,s)=>{PINES.push({x,z,s,ph:rr(0,6.28),dead:rnd()<.04});const k=key(x,z);if(!occ.has(k))occ.set(k,[]);occ.get(k).push([x,z])};
 for(let i=0;i<9000&&PINES.length<620;i++){const x=rr(-BOUND,0),z=rr(-BOUND,BOUND),f=forestAmt(x,z);if(f<.3||rnd()>f)continue;if(!freeSpot(x,z,3.2)||inCave(x,z))continue;if(!ok(x,z,3.4))continue;add(x,z,rr(.7,1.5))}
 for(let i=0;i<4000&&PINES.length<820;i++){const x=rr(-BOUND,BOUND),z=rr(-BOUND,BOUND);if(forestAmt(x,z)>.2)continue;
  const nearSomething=Math.hypot(x,z-118)<45||Math.hypot(x-136,z-40)<50||Math.hypot(x-142,z-122)<26||Math.hypot(x,z+152)<20||Math.hypot(x+126,z+172)<26;
  const north=z<-60?.5:.12,edge=(Math.abs(x)>170||Math.abs(z)>175)?.7:0;if(nearSomething||rnd()>Math.max(north,edge)||!freeSpot(x,z,4))continue;if(!ok(x,z,4))continue;add(x,z,rr(.8,1.5))}}
// Natural forest layout: dense cores, ragged edges and glades in the western forest; small groves and lone trees elsewhere.
{let s=1307;const R=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},RR=(a,b)=>a+(b-a)*R();
 const occ=new Map(),key=(x,z)=>Math.floor(x/3)+','+Math.floor(z/3);
 const ok=(x,z,r)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const l=occ.get((Math.floor(x/3)+i)+','+(Math.floor(z/3)+j));if(l)for(const p of l)if(Math.hypot(p[0]-x,p[1]-z)<r)return false}return true};
 const add=(x,z,sc)=>{PINES.push({x,z,s:sc,ph:RR(0,6.28),dead:R()<.04});const k=key(x,z);if(!occ.has(k))occ.set(k,[]);occ.get(k).push([x,z])};
 // keep landmarks, entrances and their approaches clear
 const keepClear=(x,z)=>Math.hypot(x,z-118)<45||Math.hypot(x-136,z-40)<50||Math.hypot(x-142,z-122)<26||Math.hypot(x,z+152)<20||Math.hypot(x+126,z+172)<26||Math.hypot(x-80,z+112)<26||Math.hypot(x-61,z-60)<18||Math.hypot(x-142,z+45)<30;
 const grove=(x,z)=>sstep(.42,.66,fbm(x*.022+7.3,z*.022-2.1)),glade=(x,z)=>sstep(.6,.72,fbm(x*.045-4.4,z*.045+9.2));
 // 1. western forest: density follows the forest mask × cluster noise; glades punch irregular holes
 for(let i=0;i<14000&&PINES.length<640;i++){const x=RR(-BOUND,0),z=RR(-BOUND,BOUND),f=forestAmt(x,z);if(f<.25)continue;
  const d=f*(.35+.65*grove(x,z))*(1-.92*glade(x,z));if(R()>d)continue;if(!freeSpot(x,z,3.2)||inCave(x,z)||keepClear(x,z))continue;
  if(!ok(x,z,2.9+1.8*(1-d)))continue;add(x,z,RR(.75,1.15)+.45*d*R())}
 // 2. valley: groves of 3-8 pines on hillsides and the outskirts, plus a few lone trees
 const outer=(x,z)=>Math.max(sstep(150,185,Math.abs(x)),sstep(150,185,Math.abs(z)),z<-60?.55:0);
 let groves=0;for(let i=0;i<900&&groves<46;i++){const cx=RR(-BOUND,BOUND),cz=RR(-BOUND,BOUND);if(forestAmt(cx,cz)>.2||keepClear(cx,cz))continue;
  if(R()>.18+.82*outer(cx,cz))continue;if(!freeSpot(cx,cz,5))continue;groves++;let n=3+Math.floor(R()*6);const rad=RR(5,11);
  for(let k=0;k<n*3&&k<40;k++){const a=RR(0,6.283),r=rad*Math.sqrt(R()),x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r*.7;
   if(!freeSpot(x,z,4)||keepClear(x,z)||inCave(x,z)||!ok(x,z,3.3))continue;add(x,z,RR(.8,1.45));if(--n<=0)break}}
 for(let i=0;i<500;i++){const x=RR(-BOUND,BOUND),z=RR(-BOUND,BOUND);if(forestAmt(x,z)>.2||keepClear(x,z)||R()>.06)continue;if(!freeSpot(x,z,5)||!ok(x,z,6))continue;add(x,z,RR(.9,1.4))}}
// Check the full canopy, not only the trunk, against buildings and their door aprons.
// Filtering after placement preserves the deterministic placement random sequence.
for(let i=PINES.length-1;i>=0;i--){const p=PINES[i];if(NO_GRASS.some(b=>inBox(p.x,p.z,b,3.4*p.s)))PINES.splice(i,1);}
// Starter timber uses the same instanced trees, colliders, felling and respawn as the forest.
for(const[x,z]of [[88,66],[84,72],[89,79]])if(freeSpot(x,z,2)&&!collidersNear(x,z,3).some(c=>c.on&&(c.t==='c'?Math.hypot(x-c.x,z-c.z)<c.r+2:inBox(x,z,c,2))))PINES.push({x,z,s:.85,ph:0,dead:false,starter:true});
{registerTrees=true;const fr=[],farFr=[],trunk=[],branches=[];
 for(const p of PINES){const by=heightAt(p.x,p.z),H=9*p.s;p.by=by;p.H=H;trunk.push(p);if(p.dead)continue;
  // Irregular whorls, with gaps between layers. No solid cone or foliage core.
  for(let k=0;k<10;k++){const t=k/10,y=2.0+k*.68,R=2.65*Math.pow(1-t,1.12)+.17,cnt=k<5?7:k<8?6:4;
   for(let j=0;j<cnt;j++){const ang=j/cnt*6.283+k*2.39+p.ph+hash(p.x+j,k)*.38;
    const L=R*(.83+hash(p.z+j,k)*.32), yy=y+(hash(j+k,p.x)-.5)*.31;
    const f={x:p.x,z:p.z,by,s:p.s,ph:p.ph,H,y:yy,ang,L,droop:.12+.23*(1-t)+hash(j,k)*.13,offset:.08,width:.66};
    fr.push(f);if(j%2===0)farFr.push({...f,width:.93});
    if(k<8){branches.push({...f,L:L*.72});
     for(const side of [-1,1])fr.push({...f,y:yy-.07,ang:ang+side*(.40+hash(j,k)*.19),offset:L*.31,origin:ang,L:L*.64,width:.68,droop:f.droop+.08});}
   }
  }
  for(let j=0;j<5;j++){const f={x:p.x,z:p.z,by,s:p.s,ph:p.ph,H,y:8.55+j*.09,ang:p.ph+j*2.4,L:.48-j*.055,droop:-.55,offset:.02,width:.62};fr.push(f);farFr.push(f)}
 }
 const baseAttr=list=>{const a=new Float32Array(list.length*3);list.forEach((p,i)=>a.set([p.by,p.H,p.ph],i*3));return new THREE.InstancedBufferAttribute(a,3)};
 const tint=p=>new THREE.Color().setRGB(.87+hash(p.ph,1)*.13,.93+hash(p.ph,3)*.07,.91+hash(p.ph,2)*.09);
 const leafMat=pmat({tex:frondTex,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,tree:true,frond:true,fadeOut:[100,122]});
 const leafFar=pmat({tex:frondTex,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,tree:true,frond:true,fadeIn:[100,122]});
 const depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:frondTex,alphaTest:.5,side:THREE.DoubleSide});
 const placeFr=(o,f)=>{const a=f.origin??f.ang,off=f.offset||0;o.position.set(f.x+Math.cos(a)*off*f.s,f.by+(f.y-off*.18)*f.s,f.z+Math.sin(a)*off*f.s);o.rotation.set(0,-f.ang,-f.droop);const w=f.L*f.width*f.s;o.scale.set(f.L*f.s,w,w)};
 const makeFr=l=>{const g=frondGeo.clone();g.setAttribute('aBase',baseAttr(l));return g};
 chunked(fr,makeFr,leafMat,placeFr,{shadow:true,depthMat:depth,tint,near:140,size:45});
 chunked(farFr,makeFr,leafFar,placeFr,{tint,far:80,size:45});
 // Thin woody branches reach out beneath the foliage, without filling canopy gaps.
 chunked(branches,l=>{const g=new THREE.CylinderGeometry(.018,.065,1,5);g.rotateZ(-Math.PI/2);g.translate(.5,0,0);g.setAttribute('aBase',baseAttr(l));return g},pmat({tex:barkP,tree:true,fadeOut:[95,120]}),
 (o,f)=>{o.position.set(f.x,f.by+f.y*f.s-.08,f.z);o.rotation.set(0,-f.ang,-f.droop);o.scale.set(f.L*f.s,f.s,f.s)},{near:140,size:45});
 chunked(trunk,l=>{const g=new THREE.CylinderGeometry(.065,.40,8.8,8,6);g.translate(0,4.4,0);const q=g.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i);if(y<.8){const a=Math.atan2(q.getZ(i),q.getX(i)),k=1+(1-y/.8)*(.6+.5*Math.max(0,Math.sin(a*3)));q.setX(i,q.getX(i)*k);q.setZ(i,q.getZ(i)*k)}}g.computeVertexNormals();g.setAttribute('aBase',baseAttr(l));return g},
  pmat({tex:barkP,tree:true}),(o,p)=>{o.position.set(p.x,p.by-.15,p.z);o.rotation.set(p.dead?.12:0,p.ph,0);o.scale.set(p.s,p.s*(p.dead?.56:1),p.s)},{shadow:true});
 for(const p of PINES)p.resourceCollider=addCol(p.x,p.z,.42*p.s,'pine');registerTrees=false}
// forest floor: logs, mushrooms, berry bushes, herbs, clearing dressing
{const G=new THREE.Group();
 for(let i=0;i<34;i++){let x,z,t=0;do{x=rr(-BOUND,-40);z=rr(-180,180);t++}while((forestAmt(x,z)<.5||!freeSpot(x,z,3))&&t<40);if(t>=40)continue;
  const L=rr(3,7),a=rr(0,3.14),lg=new THREE.Group();const h0=heightAt(x-Math.cos(a)*L/2,z+Math.sin(a)*L/2),h1=heightAt(x+Math.cos(a)*L/2,z-Math.sin(a)*L/2);lg.position.set(x,Math.min(heightAt(x,z),(h0+h1)/2)+.22,z);lg.rotation.set(0,a,Math.atan2(h1-h0,L),'YXZ');G.add(lg);cyl(lg,MAT.bark,.3,.38,L,0,0,0,7,0,0,Math.PI/2);
  for(let k=0;k<3;k++)box(lg,MAT.leaf,.4,.15,.4,rr(-L/2,L/2),.3,rr(-.1,.1));if(rnd()<.5)cyl(lg,MAT.bark,.07,.1,1.2,rr(-1,1),.4,0,5,.6,0,.4);
  addBox(x,z,L/2,.4,a,'log')}
 // hidden clearings
 for(const[cx,cz,r]of CLEARINGS){for(let k=0;k<10;k++){const a=k/10*6.283;const x=cx+Math.cos(a)*r*.55,z=cz+Math.sin(a)*r*.55;cyl(G,MAT.cream,.05,.06,.18,x,heightAt(x,z)+.09,z,5);
   const cap=new THREE.Mesh(new THREE.SphereGeometry(.17,7,4,0,6.283,0,1.6),MAT2.cloth);cap.position.set(x,heightAt(x,z)+.18,z);G.add(cap)}
  const st=cyl(G,MAT.bark,.6,.7,.6,cx+1,heightAt(cx+1,cz)+.3,cz-1,9);box(G,MAT2.plank,1.1,.04,1.1,cx+1,heightAt(cx+1,cz)+.62,cz-1);addCol(cx+1,cz-1,.75,'stump');NPC_SPOTS.push([{x:cx,z:cz},'clearing'])}
 scene.add(merged(G));
 // mushrooms (instanced)
 const ms=[];for(let i=0;i<3000&&ms.length<420;i++){const x=rr(-BOUND,-30),z=rr(-190,190);if(forestAmt(x,z)>.5&&freeSpot(x,z,1.6))ms.push({x,z,s:rr(.6,1.4),red:rnd()<.6})}
 const capTex=ptex(16,(g,n,P)=>{P(0,0,'#bb3c1b',n,n);for(let i=0;i<10;i++)P(rr(0,n)|0,rr(0,n)|0,'#e0ecf8',2,1)});
 registerGather=true;chunked(ms,()=>{const g=new THREE.SphereGeometry(.16,7,4,0,6.283,0,1.6);g.translate(0,.16,0);return g},pmat({tex:capTex}),(o,m)=>{o.position.set(m.x,heightAt(m.x,m.z),m.z);o.rotation.set(0,0,0);o.scale.setScalar(m.s)},{near:90});
 chunked(ms,()=>{const g=new THREE.CylinderGeometry(.04,.06,.18,5);g.translate(0,.09,0);return g},MAT2.cream,(o,m)=>{o.position.set(m.x,heightAt(m.x,m.z),m.z);o.rotation.set(0,0,0);o.scale.setScalar(m.s)},{near:90});
 registerGather=false;for(const m of ms)if(rnd()<.05)GATHER.push({x:m.x,z:m.z,kind:'mushroom'})}
// bushes everywhere (denser in the forest), some carrying berries
{const bs=[];for(let i=0;i<9000&&bs.length<1400;i++){const x=rr(-BOUND,BOUND),z=rr(-BOUND,BOUND),f=forestAmt(x,z);if(rnd()>.12+f*.5)continue;if(!freeSpot(x,z,2.4)||inCave(x,z)||Math.hypot(x-136,z-40)<30||Math.hypot(x-142,z-122)<16||Math.hypot(x,z+152)<13)continue;bs.push({x,z,s:rr(.6,1.4),a:rr(0,6),berry:rnd()<.12})}
 registerGather=true;chunked(bs,()=>new THREE.IcosahedronGeometry(.75,1),MAT.leaf,(o,b)=>{o.position.set(b.x,heightAt(b.x,b.z)+.25*b.s,b.z);o.rotation.set(0,b.a,0);o.scale.set(b.s,b.s*.7,b.s)},{shadow:true});
 registerGather=false;const be=bs.filter(b=>b.berry);for(const b of be)GATHER.push({x:b.x,z:b.z,kind:'berries'});
 const pts=[];for(const b of be)for(let k=0;k<7;k++){const a=rr(0,6.28);pts.push({x:b.x+Math.cos(a)*.55*b.s,z:b.z+Math.sin(a)*.55*b.s,y:heightAt(b.x,b.z)+.25*b.s+rr(0,.45)*b.s})}
 chunked(pts,()=>new THREE.IcosahedronGeometry(.07,0),new THREE.MeshBasicMaterial({color:'#e05a8a'}),(o,p)=>{o.position.set(p.x,p.y,p.z);o.rotation.set(0,0,0);o.scale.setScalar(1)},{near:90})}
// grass + flowers across the valley (fewer in the forest, ferns there instead)
{const fern=cardTex(32,(g,n,P)=>{for(let i=0;i<7;i++){const a=-1.3+i*.43;for(let r=0;r<15;r++){const x=16+Math.sin(a)*r|0,y=n-1-Math.cos(a)*r*.8-r*r*.02|0;P(x,y,r>11?'#699031':'#2f6828');if(r%2==0){P(x+1,y+1,'#369346');P(x-1,y+1,'#155222')}}}});
 const G1=[],G2=[],G3=[],G4=[];
 for(let i=0;i<160000&&G1.length<30000;i++){const x=rr(-BOUND,BOUND),z=rr(-BOUND,BOUND),pm=maskAt(x,z);if(pm>.35||rnd()<pm*2.2)continue;if(rnd()>.25+.95*sstep(.36,.62,fbm(x*.07+3.1,z*.07-1.7)))continue;if(NO_GRASS.some(b=>inBox(x,z,b)))continue;const ri=riverInfo(x,z);if(ri.d<4.5)continue;if(inCave(x,z))continue;
  const f=forestAmt(x,z),rockM=MG[(clamp(Math.round((z+TS/2)/TC),0,TN)*(TN+1)+clamp(Math.round((x+TS/2)/TC),0,TN))*2+1];if(rockM>.5)continue;
  const meadow=1-sstep(30,80,Math.hypot(x,z-118));
  if(f>.5){if(rnd()<.25)G4.push({x,z,a:rr(0,6),s:rr(.8,1.4)});else if(rnd()<.35)G1.push({x,z,a:rr(0,6),s:rr(.7,1.1)});continue}
  const r=rnd();if(r<.62)G1.push({x,z,a:rr(0,6),s:rr(.8,1.25)});else if(r<.74)G2.push({x,z,a:rr(0,6),s:rr(.8,1.2)});else if(r<.74+.12+meadow*.14)G3.push({x,z,a:rr(0,6),s:rr(.8,1.2)})}
 const pl=(o,it)=>{o.position.set(it.x,heightAt(it.x,it.z)-.03,it.z);o.rotation.set(0,it.a,0);o.scale.setScalar(it.s)};
 chunked(G1,()=>crossQuad(1,.5),pmat({tex:CT.grass,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,wind:.09,fade:130,color:'#e6f4ea'}),pl,{near:130,grass:1});
 chunked(G2,()=>crossQuad(1.1,.95),pmat({tex:CT.tall,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,wind:.11,fade:150,color:'#e6f4ea'}),pl,{near:150,grass:1});
 chunked(G3,()=>crossQuad(.9,.55),pmat({tex:CT.flower,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,wind:.09,fade:130}),pl,{near:130,grass:1});
 chunked(G4,()=>crossQuad(1.2,.8),pmat({tex:fern,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,wind:.08,fade:110}),pl,{near:110,grass:1})}
// distant scenery: mountain ring + far treeline beyond the valley rim
SHARED.backdropStart=scene.children.length;
{ // Connected alpine massifs, with a continuous foothill skirt outside the playable terrain.
 const tau=Math.PI*2, N=384, R=34;
 const boundary=a=>250/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));
 const edgeHeight=a=>heightAt(Math.cos(a)*boundary(a),Math.sin(a)*boundary(a));
 const ridge=(a,layer)=>{const q=a+layer*.41;return Math.pow(Math.abs(Math.sin(q*5+1.1*Math.sin(q*3))),3)*.52+Math.pow(Math.abs(Math.sin(q*9+.7*Math.cos(q*4))),4)*.28+.2*fbm(Math.cos(q)*13+layer*5,Math.sin(q)*13);};
 const foothill=(a,r)=>{const d=Math.max(0,r-boundary(a));return edgeHeight(a)+sstep(0,100,d)*(20+ridge(a,0)*100)+fbm(Math.cos(a)*r*.045,Math.sin(a)*r*.045)*16*sstep(0,40,d)};
 function massif(layer){const P=[],I=[],colors=[];const baseR=layer===0?0:layer===1?85:190,span=layer===0?155:layer===1?260:310;
 for(let j=0;j<=R;j++)for(let i=0;i<N;i++){const a=i/N*tau,t=j/R,r=boundary(a)+baseR+t*span;let h;
 if(layer===0)h=foothill(a,r);else{const profile=Math.pow(Math.sin(Math.PI*t),.78),peak=(layer===1?115:185)+ridge(a,layer)*(layer===1?235:310);const rib=(1-Math.abs(Math.sin(a*43+Math.sin(a*13)*2+t*5)))*23;h=35+profile*(peak+rib+fbm(Math.cos(a)*r*.063,Math.sin(a)*r*.063)*45);}
 P.push(Math.cos(a)*r,h,Math.sin(a)*r);}
 for(let j=0;j<R;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=b+N,d=a+N;I.push(a,d,b,b,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const nor=g.attributes.normal;
 for(let k=0;k<P.length/3;k++){const x=P[k*3],h=P[k*3+1],z=P[k*3+2],steep=1-Math.abs(nor.getY(k)),n=fbm(x*.075,z*.075),stripe=Math.sin(h*.105+fbm(x*.012,z*.012)*3.2);let c;
 if(layer===0)c=C(steep>.42?'#53645a':n>.46?'#476e37':'#354f32');else if(h>190+layer*24+n*50&&steep<.72)c=C(stripe>.1?'#e4e5dc':'#a2b5c6');else if(h<125+n*50&&steep<.48)c=C(n>.46?'#607e43':'#45613e');else c=C(stripe>.35?'#a4a7a1':stripe<-.4?'#526778':'#768895');
 c.lerp(C('#91b4c9'),layer*.19);c.multiplyScalar(.88+n*.20);colors.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));const mm=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:GRAD,side:THREE.DoubleSide,fog:false});
 // distant ranges: cooler, flatter, calmer — they read as big shapes instead of noisy green
 mm.onBeforeCompile=sh=>{sh.uniforms.uAtmo=ENV.atmoFar;sh.uniforms.uHaze=ENV.haze;sh.fragmentShader='uniform vec3 uAtmo;uniform vec3 uHaze;\n'+sh.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
 {float ad=length(vViewPosition);float aa=smoothstep(uAtmo.x,uAtmo.y,ad)*uAtmo.z;vec3 col=gl_FragColor.rgb;float lum=dot(col,vec3(.299,.587,.114));
  col=mix(col,vec3(lum),aa*.35);col=mix(col,uHaze*(.72+.5*lum),aa*.45);gl_FragColor.rgb=col;}`)};mm.customProgramCacheKey=()=>'massif-atmo2';
 const m=new THREE.Mesh(g,mm);scene.add(m)}
 massif(2);massif(1);massif(0);
 const farPine=cardTex(48,(g,n,P)=>{
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)P(x,y,'rgba(0,0,0,0)');
  const crown=(cy,half,h,dark,mid,light)=>{for(let yy=0;yy<h;yy++){
   const t=yy/Math.max(1,h-1),row=Math.max(2,Math.round(half*(1-t*t*.8))),y=(cy-h+1)+yy;
   for(let dx=-row;dx<=row;dx++){
    const edge=Math.abs(dx)/(row||1);let c=edge>.86?dark:(dx<-row*.16?mid:light);
    if(t>.72&&Math.abs(dx)>row*.58&&(yy+dx)%3===0)continue;
    if(t<.2&&Math.abs(dx)>row*.78&&yy%2===0)continue;
    P(24+dx,y,c);if(edge>.68&&hash(dx+cy,yy)>.74)P(24+dx,y+1,'#053c22');
   }}
  };
  crown(45,18,13,'#053c22','#155222','#2f6828');
  crown(34,14,11,'#053c22','#155222','#2f6828');
  crown(25,10,9,'#042916','#155222','#369346');
  crown(17,6,7,'#042916','#155222','#2f6828');
  for(let y=10;y<15;y++){const row=y<13?2:1;for(let dx=-row;dx<=row;dx++)P(24+dx,y,'#155222')}
 });
 const ft=[];for(let i=0;i<720;i++){const a=rr(0,6.283),r=rr(255,365),s=rr(1.05,2.1),cluster=rr(-8,8);const keep=fbm(Math.cos(a)*6+11,Math.sin(a)*6-3)+(r-255)/110*.15;const ra=rr(0,6.283);if(keep<.47)continue;ft.push({x:Math.cos(a)*r+Math.cos(a+1.57)*cluster,z:Math.sin(a)*r+Math.sin(a+1.57)*cluster,s:s*(.9+.5*sstep(.47,.7,keep)),a:ra})}
 chunked(ft,()=>crossQuad(5.8,10.8),pmat({tex:farPine,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,fol:true}),(o,p)=>{const a=Math.atan2(p.z,p.x),r=Math.hypot(p.x,p.z),gy=r>boundary(a)?foothill(a,r):heightAt(p.x,p.z);o.position.set(p.x,gy-.25,p.z);o.rotation.set(0,p.a,0);o.scale.set(p.s*1.05,p.s,p.s)},{size:200});
 // Forest belt: a continuous, composed pine-top skyline on the foothills, reading as one dark band in front of the mountains.
 {const W=1024,Hh=64,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
  for(let x=0;x<W;){const grp=.5+.5*Math.sin(x*.011+1.7)*Math.cos(x*.0037),w=5+Math.floor(hash(x,3)*5),h=18+grp*30+hash(x,7)*8;
   c.fillStyle=hash(x,9)<.5?'#284c3e':'#21443a';c.beginPath();c.moveTo(x-w*1.6,Hh);c.lineTo(x,Hh-h);c.lineTo(x+w*1.6,Hh);c.fill();
   c.fillStyle='#1a362f';c.fillRect(x-w*1.6,Hh-h*.45,w*3.2,h*.45);x+=w+Math.floor(hash(x,5)*4)}
  const tex=new THREE.CanvasTexture(cv);tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;tex.wrapS=THREE.RepeatWrapping;
  const N=480,P=[],UV=[],I=[];for(let i=0;i<=N;i++){const a=i/N*6.2832,r=boundary(a)+42+hash(i,1)*6,y=foothill(a,r)-3,H=17+6*sstep(.3,.7,fbm(Math.cos(a)*4,Math.sin(a)*4));
   P.push(Math.cos(a)*r,y,Math.sin(a)*r,Math.cos(a)*r,y+H,Math.sin(a)*r);UV.push(i/N*14,0,i/N*14,1);if(i<N){const k=i*2;I.push(k,k+2,k+1,k+1,k+2,k+3)}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));geo.setIndex(I);geo.computeVertexNormals();
  const belt=new THREE.Mesh(geo,pmat({tex,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,fol:true}));belt.frustumCulled=false;scene.add(belt)}
 SHARED.farPine=farPine}
SHARED.backdropEnd=scene.children.length;SHARED.valley=scene.children.slice(SHARED.valleyStart,SHARED.backdropStart);SHARED.backdrop=scene.children.slice(SHARED.backdropStart,SHARED.backdropEnd);


/* =====================================================================
   SKY + TIME OF DAY
   ===================================================================== */
const SUNV=new THREE.Vector3(0,1,0);
const skyU={uSun:{value:SUNV},uTime:U.time,uTop:{value:C('#1a66c4')},uHor:{value:C('#a0d8f0')},uCL:{value:C('#e8f0fa')},uCD:{value:C('#84a3bb')},uStars:{value:0},uCover:{value:0},uDrift:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(1000,32,16),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 uSun,uTop,uHor,uCL,uCD;uniform float uTime,uStars,uCover,uDrift;varying vec3 vD;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
 float cl(vec2 uv){return fbm(uv)+.35*n(uv*.35);}
 void main(){vec3 d=normalize(vD);float y=max(d.y,0.);
  float b=floor(smoothstep(0.,.55,y)*4.)/4.;vec3 col=mix(uHor,uTop,b);
  if(uStars>0.&&d.y>.05){vec2 sp=floor(d.xz/(d.y+.3)*90.);float s=step(.996,h(sp));col=mix(col,vec3(.9,.95,1.),s*uStars);}
  float sd=dot(d,uSun);col=mix(col,vec3(1.,.95,.8),step(.9985,sd)*step(0.,uSun.y));
  if(d.y>0.){vec2 uv=d.xz/(d.y+.18)*1.3+vec2(uDrift,0.);float c=cl(uv);float m=step(.66-uCover*.42,c)*smoothstep(.0,.05,d.y);
   float lit=c-cl(uv+vec2(.0,.06));vec3 cc=lit>.0?uCL:(lit>-.04?mix(uCL,uCD,.45):uCD);col=mix(col,cc,m);}
  col=mix(col,uHor*.95,step(d.y,.03));gl_FragColor=vec4(col,1.);}`}));
sky.renderOrder=-1;sky.frustumCulled=false;scene.add(sky);

/* =====================================================================
   HOMEPAGE SCENERY — art-direction layer for the public homepage only.
   Runs inside buildRealmsideScenery after the game's own valley builders,
   so it reuses their materials, textures, height field and river data.
   Nothing here is part of the game: it only dresses the fixed menu view.
   ===================================================================== */
const HOME=(()=>{
const CAM=new THREE.Vector3(90,15,105),LOOK=new THREE.Vector3(119,14,-55);
const view=new THREE.PerspectiveCamera(43,16/9,.1,1600);view.position.copy(CAM);view.lookAt(LOOK);view.updateMatrixWorld();
const yaw0=Math.atan2(LOOK.z-CAM.z,LOOK.x-CAM.x);
const polar=(phi,r)=>[CAM.x+Math.cos(yaw0+phi)*r,CAM.z+Math.sin(yaw0+phi)*r];
let hs=9071;const R=()=>{hs|=0;hs=hs+0x6D2B79F5|0;let t=Math.imul(hs^hs>>>15,1|hs);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},RR=(a,b)=>a+(b-a)*R();
const v3=new THREE.Vector3();
const ndc=(x,y,z)=>v3.set(x,y,z).project(view);
const updaters=[];

/* ---------- landmarks stay readable: nothing tall may stand in front of them ---------- */
const LANDMARKS=[{x:142,z:-116,rx:48,rz:36,h:42},{x:136,z:40,rx:40,rz:36,h:14},{x:0,z:-152,rx:14,rz:14,h:14},{x:61,z:60,rx:10,rz:10,h:6}].map(L=>{
 let x0=1,x1=-1,y0=1,y1=-1;for(const sx of[-1,1])for(const sz of[-1,1])for(const yy of[0,L.h]){const p=ndc(L.x+sx*L.rx,heightAt(L.x,L.z)+yy,L.z+sz*L.rz);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}
 return{...L,x0,x1,y0,y1,d:Math.hypot(L.x-CAM.x,L.z-CAM.z)}});
const blocks=(x,z,h)=>{const by=heightAt(x,z),a=ndc(x,by,z),b=ndc(x,by+h,z),d=Math.hypot(x-CAM.x,z-CAM.z),w=.035*h/Math.max(8,d)*8;
 for(const L of LANDMARKS){if(d>=L.d-L.rz*.5)continue;if(Math.max(a.x,b.x)+w<L.x0||Math.min(a.x,b.x)-w>L.x1)continue;if(Math.max(a.y,b.y)<L.y0||Math.min(a.y,b.y)>L.y1)continue;return true}return false};
const onScreen=(x,z,m=.15)=>{const p=ndc(x,heightAt(x,z),z);return p.z<1&&p.x>-1-m&&p.x<1+m&&p.y<1.2};
const clearGround=(x,z,r=3)=>Math.hypot(x-CAM.x,z-CAM.z)>14&&pathDist(x,z)>r&&riverInfo(x,z).d>7.5&&freeSpot(x,z,r)&&!NO_GRASS.some(b=>inBox(x,z,b,r));

/* ---------- 0. the game's own backdrop, presented for this viewpoint ----------
   The game rings the valley with a continuous alpine massif. Seen from the menu camera it becomes a wall,
   so the two outer massifs are left out here and replaced by the composed ranges below. The foothill skirt
   stays, lowered to half height (not squashed to a fifth as before): its pines and forest belt are moved
   down with it instead of being flattened, so trees keep their real proportions. */
{const FOOT=.36,[far,mid,foot,...rest]=SHARED.backdrop;far.visible=mid.visible=false;foot.scale.y=FOOT;
 const m4=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();
 for(const o of rest){if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);m4.decompose(p,q,sc);const a=Math.atan2(p.z,p.x),bd=250/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));
   if(Math.hypot(p.x,p.z)>bd){p.y*=FOOT;m4.compose(p,q,sc);o.setMatrixAt(i,m4)}}o.instanceMatrix.needsUpdate=true;o.geometry.boundingSphere=null}
  else if(o.geometry&&o.geometry.attributes.uv){const P=o.geometry.attributes.position;for(let i=0;i<P.count;i+=2){const y0=P.getY(i),H=P.getY(i+1)-y0;P.setY(i,y0*FOOT);P.setY(i+1,y0*FOOT+H)}P.needsUpdate=true;o.geometry.computeBoundingSphere()}}}
// The portal's 200 m beacon was the blue stripe in the upper-left sky: here it becomes a short glow that fades upward.
if(typeof PORTAL!=='undefined'&&PORTAL&&PORTAL.beam){const b=PORTAL.beam;b.geometry=new THREE.CylinderGeometry(.6,1.5,22,8,1,true);b.position.y=PORTAL.y+11;
 b.material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
  vertexShader:'varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float vY;void main(){gl_FragColor=vec4(vec3(.55,.8,.95),.32*pow(1.-vY,2.));}'})}

/* ---------- 1. layered mountains: far snowy peaks · hazy middle ridges · the game's foothills in front ---------- */
// A few dusk tones join the game palette for this view only (sky, haze and distant rock); everything else stays on the game's colours.
PAL.push('#5f5a7c','#7e7398','#a395b4','#c98a7a','#e9a06a','#3e4c7e','#8f6f8c','#d6b4a6','#4c5c6a','#3d5948','#ffcf8a');
const MOUNT=[];
{const ranges=[
  {d:1100,depth:160,base:-40,span:1.5,step:[.15,.26],hMin:230,hMax:400,w:[.13,.22],rock:['#7e7398','#5f5a7c','#a395b4'],snow:.74,haze:C('#a395b4'),hz:.3,low:'#8f6f8c',seed:3},
  {d:780,depth:130,base:-25,span:1.4,step:[.11,.2],hMin:130,hMax:215,w:[.1,.17],rock:['#4c5c6a','#5f5a7c','#6b677c'],snow:.93,haze:C('#8f6f8c'),hz:.2,low:'#4c5c6a',seed:11},
  {d:560,depth:100,base:-12,span:1.35,step:[.1,.18],hMin:70,hMax:118,w:[.1,.18],rock:['#3d5948','#2c4a49','#4c5c6a'],snow:2,haze:C('#8f6f8c'),hz:.12,low:'#2c4a49',seed:23}];
 for(const[li,L]of ranges.entries()){
  hs=L.seed*7919;const peaks=[];for(let a=-L.span-.1;a<L.span+.1;a+=RR(L.step[0],L.step[1])){const big=R()<.35;peaks.push([a,big?RR(L.hMax*.78,L.hMax):RR(L.hMin,L.hMax*.72),RR(L.w[0],L.w[1])*(big?1.25:1),RR(.85,1.5)])}
  // leave open sky low on the right, where the sun sets
  const sunGap=a=>1-.55*Math.exp(-Math.pow((a-.43)/.11,2))*(li===0?1:li===1?.6:.2);
  const N=220,M=8,P=[],I=[],CO=[],HZ=[];
  const hAt=(phi,row)=>{let h=0;for(const[a,ph,w,e]of peaks){const t=Math.abs(phi-a)/w;if(t<2)h=Math.max(h,ph*Math.pow(Math.max(0,1-t*.5),1.5*e))}
   const n=fbm(phi*9+li*13,row*.6+li*3);h*= .9+.2*n;h+=10*fbm(phi*40+li,row*2.1)*(h/L.hMax);h*=sunGap(phi);
   const prof=Math.pow(Math.sin(Math.PI*(row/M)),.6);return L.base+(h+15)*prof};
  for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const phi=-L.span+2*L.span*i/N,r=L.d+(j/M-.5)*L.depth+Math.sin(phi*4+li*2)*40,[x,z]=polar(phi,r);P.push(x,hAt(phi,j),z)}
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+2,d=a+N+1;I.push(a,b,d,b,c,d)}
  let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g=g.toNonIndexed();g.computeVertexNormals();
  const pos=g.attributes.position,nor=g.attributes.normal;
  for(let k=0;k<pos.count;k+=3){let cx=0,cy=0,cz=0;for(let q=0;q<3;q++){cx+=pos.getX(k+q);cy+=pos.getY(k+q);cz+=pos.getZ(k+q)}cx/=3;cy/=3;cz/=3;
   const ny=nor.getY(k),n=fbm(cx*.02,cz*.02),rel=(cy-L.base)/(L.hMax+15);let c;
   if(rel>L.snow+n*.1-.05&&ny>.3)c=C(ny>.62?'#f2ede4':'#c4d4ea');
   else if(rel<.16+n*.1)c=C(L.low);
   else c=C(L.rock[n>.62?2:n<.42?1:0]);
   const hz=L.hz+(1-sstep(.0,.35,rel))*.3;for(let q=0;q<3;q++){CO.push(c.r,c.g,c.b);HZ.push(Math.min(.85,hz))}}
  g.setAttribute('color',new THREE.Float32BufferAttribute(CO,3));g.setAttribute('aHaze',new THREE.Float32BufferAttribute(HZ,1));
  const m=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:GRAD,fog:false});
  const uHz={value:L.haze};
  m.onBeforeCompile=sh=>{sh.uniforms.uHz=uHz;sh.vertexShader='attribute float aHaze;varying float vHz;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHz=aHaze;');
   sh.fragmentShader='uniform vec3 uHz;varying float vHz;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,uHz,vHz);')};
  m.customProgramCacheKey=()=>'home-range';
  const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;scene.add(mesh);MOUNT.push({mesh,haze:uHz})}}

/* ---------- shared instancing helpers ---------- */
const puffTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=16;const g=cv.getContext('2d');for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-7.5);if(d<7.2){g.fillStyle=d<4?'#fff':d<6?'#e6e6e6':'#cccccc';g.fillRect(x,y,1,1)}}const t=new THREE.CanvasTexture(cv);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return t})();
function mergeGeos(parts){parts=parts.map(p=>p.index?p.toNonIndexed():p);let n=0;for(const p of parts)n+=p.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3),UVs=new Float32Array(n*2);let o=0;
 for(const g of parts){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)UVs.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(UVs,2));return g}
const blob=(r,x,y,z,sy=.82)=>{const g=new THREE.IcosahedronGeometry(r,1);g.scale(1,sy,1);g.translate(x,y,z);g.computeVertexNormals();return g};
const tint=(base,j)=>it=>C(base).offsetHSL((hash(it.x,it.z)-.5)*j,(hash(it.z,it.x)-.5)*.08,(hash(it.x+3,it.z)-.5)*.1);

/* ---------- 2. woodland: dense pine woods on outer slopes, mixed groves, framing trees ---------- */
const pineCards=[],oaks=[],bushes=[],rocks=[],saplings=[],pines3=[];
const inVillage=(x,z)=>Math.hypot(x-136,z-40)<46||Math.hypot(x-142,z+116)<60;
const centreFg=(x,z)=>{if(inVillage(x,z))return true;const p=ndc(x,heightAt(x,z),z),d=Math.hypot(x-CAM.x,z-CAM.z);return d<90&&Math.abs(p.x)<.5};
{// pine woods on the valley rim and outer slopes: clusters following noise, ragged edges
 for(let i=0;i<26000&&pineCards.length<2600;i++){const phi=RR(-1.15,1.15),r=RR(120,470),[x,z]=polar(phi,r);
  const d=Math.max(Math.abs(x),Math.abs(z)),outer=sstep(140,220,d)+(z<-150?.5:0),wood=sstep(.42,.62,fbm(x*.03+5,z*.03-3));
  if(R()>Math.min(1,outer*.9+.12)*wood)continue;if(d<250&&!clearGround(x,z,3))continue;
  const s=RR(.85,1.6)*(1+.35*sstep(250,420,d));if(blocks(x,z,10.8*s))continue;if(!onScreen(x,z,.3))continue;
  if(centreFg(x,z))continue;(r<110?pines3:pineCards).push({x,z,s,a:RR(0,3.14)})}
 // groves between the village and the hills: pines with rounded broadleaf trees
 const groves=[];for(let i=0;i<500&&groves.length<34;i++){const phi=RR(-.95,.95),r=RR(40,240),[x,z]=polar(phi,r);if(!clearGround(x,z,6)||blocks(x,z,12))continue;if(groves.some(g=>Math.hypot(g[0]-x,g[1]-z)<22))continue;groves.push([x,z])}
 for(const[cx,cz]of groves){let n=4+Math.floor(R()*7),rad=RR(6,13);for(let k=0;k<n*3;k++){const a=RR(0,6.283),rr_=rad*Math.sqrt(R()),x=cx+Math.cos(a)*rr_,z=cz+Math.sin(a)*rr_*.75;
  if(!clearGround(x,z,2.6))continue;if(oaks.concat(pineCards,pines3).some(t=>Math.hypot(t.x-x,t.z-z)<3.2))continue;
  if(centreFg(x,z))continue;const near=Math.hypot(x-CAM.x,z-CAM.z)<110;
  if(R()<.55){const s=RR(.8,1.35);if(blocks(x,z,7*s))continue;oaks.push({x,z,s,a:RR(0,6.28),v:R()<.5?0:1})}else{const s=RR(.8,1.3);if(blocks(x,z,10.8*s))continue;(near?pines3:pineCards).push({x,z,s,a:RR(0,3.14)})}
  if(R()<.6){const bx=x+RR(-3,3),bz=z+RR(-3,3);if(clearGround(bx,bz,1.5))bushes.push({x:bx,z:bz,s:RR(.7,1.3),a:RR(0,6)})}
  if(--n<=0)break}}
 // lone trees and saplings on open slopes, with spacing that varies
 for(let i=0;i<3000&&oaks.length<190;i++){const phi=RR(-1,1),r=RR(30,260),[x,z]=polar(phi,r);if(R()>.22||!clearGround(x,z,4)||centreFg(x,z))continue;if(oaks.some(t=>Math.hypot(t.x-x,t.z-z)<9))continue;const s=RR(.75,1.25);if(blocks(x,z,7*s))continue;oaks.push({x,z,s,a:RR(0,6.28),v:R()<.5?0:1})}
 for(let i=0;i<1500&&saplings.length<90;i++){const phi=RR(-1,1),r=RR(40,220),[x,z]=polar(phi,r);if(!clearGround(x,z,1.5)||R()>.5||centreFg(x,z))continue;saplings.push({x,z,s:RR(.35,.6),a:RR(0,3.14)})}
 // foreground framing: left and right lower corners, just inside the frame
 for(const[phi0,r0,n0]of[[-.7,34,3],[-.58,50,3],[.64,36,3],[.74,54,3]]){let n=n0;for(let k=0;k<n0*6&&n>0;k++){const phi=phi0+RR(-.09,.09),r=r0+RR(-7,7),[x,z]=polar(phi,r);if(!clearGround(x,z,3))continue;
   if(oaks.concat(pineCards,pines3).some(t=>Math.hypot(t.x-x,t.z-z)<4.5))continue;if(Math.abs(ndc(x,heightAt(x,z),z).x)<.55)continue;
   if(R()<.45)oaks.push({x,z,s:RR(1,1.3),a:RR(0,6.28),v:R()<.5?0:1,near:true});else pines3.push({x,z,s:RR(1.1,1.5),a:RR(0,3.14)});
   for(let b=0;b<2;b++){const bx=x+RR(-4,4),bz=z+RR(-4,4);if(clearGround(bx,bz,1.2))bushes.push({x:bx,z:bz,s:RR(.9,1.5),a:RR(0,6)})}n--}}
 // bushes and exposed rocks breaking up open ground, in small clumps
 for(let i=0;i<3000&&bushes.length<420;i++){const phi=RR(-1.05,1.05),r=RR(16,220),[x,z]=polar(phi,r);if(fbm(x*.05,z*.05)<.52||!clearGround(x,z,1.6)||Math.hypot(x-136,z-40)<26)continue;const n=1+Math.floor(R()*3);
  for(let k=0;k<n;k++){const bx=x+RR(-2.5,2.5),bz=z+RR(-2.5,2.5);if(clearGround(bx,bz,1.2))bushes.push({x:bx,z:bz,s:RR(.6,1.3),a:RR(0,6)})}}
 for(let i=0;i<2000&&rocks.length<80;i++){const phi=RR(-1.05,1.05),r=RR(16,240),[x,z]=polar(phi,r);if(fbm(x*.04+9,z*.04)<.58||!clearGround(x,z,1.5))continue;const n=1+Math.floor(R()*3);
  for(let k=0;k<n;k++)rocks.push({x:x+RR(-2,2),z:z+RR(-2,2),s:RR(.5,1.4),a:RR(0,6),t:RR(-.3,.3)})}}
const pineMat=pmat({tex:SHARED.farPine,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,fol:true});
chunked(pineCards,()=>crossQuad(5.8,10.8),pineMat,(o,p)=>{o.position.set(p.x,heightAt(p.x,p.z)-.3,p.z);o.rotation.set(0,p.a,0);o.scale.set(p.s*1.05,p.s,p.s)},{size:240,tint:it=>C('#ffffff').multiplyScalar(.86+hash(it.x,it.z)*.2)});
chunked(saplings,()=>crossQuad(5.8,10.8),pineMat,(o,p)=>{o.position.set(p.x,heightAt(p.x,p.z)-.2,p.z);o.rotation.set(0,p.a,0);o.scale.setScalar(p.s)},{size:240,tint:it=>C('#ffffff').multiplyScalar(.9+hash(it.x,it.z)*.15)});
// near pines: the game's chunky low-poly look — four stacked needle tiers on a bark trunk
const pineTiers=mergeGeos([[2.7,3.2,2.2],[2.2,2.9,4.2],[1.65,2.6,6.0],[1.05,2.4,7.7]].map(([r,h,y])=>{const g=new THREE.ConeGeometry(r,h,7,1,false);g.translate(0,y,0);return g}));
const pineTrunk=(()=>{const g=new THREE.CylinderGeometry(.16,.3,2.6,6);g.translate(0,1.3,0);return g})();
const placeP3=(o,t)=>{o.position.set(t.x,heightAt(t.x,t.z)-.15,t.z);o.rotation.set(0,t.a,0);o.scale.set(t.s,t.s*1.08,t.s)};
chunked(pines3,()=>pineTrunk.clone(),MAT.bark,placeP3,{size:240,shadow:true});
chunked(pines3,()=>pineTiers.clone(),pmat({tex:T.pine,fol:true,wind:.012}),placeP3,{size:240,shadow:true,tint:tint('#e8f4dc',.05)});
// broadleaf trees: chunky bark trunk, a crown of three to five faceted leaf masses (two silhouettes)
const crownA=mergeGeos([blob(1.9,0,4.6,0),blob(1.5,1.3,4.1,.5),blob(1.4,-1.2,4.2,-.4),blob(1.3,.2,5.7,-.2),blob(1.1,-.5,3.6,1.1)]);
const crownB=mergeGeos([blob(1.6,0,4.2,0),blob(1.4,.9,5.1,.3),blob(1.2,-1,4.9,.2),blob(1.2,.3,3.6,-1)]);
const leafMat=pmat({tex:T.leaf,fol:true,wind:.018});
const trunkGeo=(()=>{const g=new THREE.CylinderGeometry(.24,.42,4,6);g.translate(0,2,0);return g})();
const placeOak=(o,t)=>{o.position.set(t.x,heightAt(t.x,t.z)-.15,t.z);o.rotation.set(0,t.a,0);o.scale.setScalar(t.s)};
chunked(oaks,()=>trunkGeo.clone(),MAT.bark,placeOak,{size:240,shadow:true});
for(const v of[0,1])chunked(oaks.filter(t=>t.v===v),()=>(v?crownB:crownA).clone(),leafMat,placeOak,{size:240,shadow:true,tint:tint('#d9f0b4',.08)});
chunked(bushes,()=>new THREE.IcosahedronGeometry(.75,1),leafMat,(o,b)=>{o.position.set(b.x,heightAt(b.x,b.z)+.2*b.s,b.z);o.rotation.set(0,b.a,0);o.scale.set(b.s,b.s*.72,b.s)},{size:240,shadow:true,tint:tint('#c9e3a6',.1)});
chunked(rocks,()=>{const g=new THREE.DodecahedronGeometry(.7,0);g.scale(1,.62,1);return g},MAT.stone,(o,r)=>{o.position.set(r.x,heightAt(r.x,r.z)+.1*r.s,r.z);o.rotation.set(r.t,r.a,r.t*.5);o.scale.setScalar(r.s)},{size:240,shadow:true});

/* ---------- 3. river: softened banks, reeds, stones, shrubs; moving water with warm glints ---------- */
{const reeds=[],stones=[],shrubs=[];
 for(let i=0;i<RS.length-1;i++){const a=RS[i],b=RS[i+1],L=Math.hypot(b.x-a.x,b.z-a.z);const tx=(b.x-a.x)/L,tz=(b.z-a.z)/L,nx=-tz,nz=tx;
  for(let s=0;s<L;s+=1.1){const px=a.x+tx*s,pz=a.z+tz*s;if(!onScreen(px,pz,.4))continue;const stretch=fbm(px*.06,pz*.06);
   for(const side of[-1,1]){const off=5.4+R()*2.4,x=px+nx*side*off,z=pz+nz*side*off;if(pathDist(x,z)<2.5||Math.hypot(x-61,z-60)<9)continue;
    if(stretch>.48&&R()<.75)reeds.push({x,z,s:RR(.7,1.25),a:RR(0,3.14)});
    if(R()<.12)stones.push({x:px+nx*side*RR(4.2,5.8),z:pz+nz*side*RR(4.2,5.8),s:RR(.4,1),a:RR(0,6)});
    if(stretch<.42&&R()<.05){const sx=px+nx*side*RR(8,11),sz=pz+nz*side*RR(8,11);if(clearGround(sx,sz,1.2)||riverInfo(sx,sz).d>7)shrubs.push({x:sx,z:sz,s:RR(.8,1.4),a:RR(0,6)})}}}}
 chunked(reeds,()=>crossQuad(1.1,1.5),pmat({tex:CT.tall,mode:'uv',alphaTest:.5,side:THREE.DoubleSide,wind:.12,color:'#d8e8b0'}),(o,r)=>{o.position.set(r.x,Math.max(heightAt(r.x,r.z),riverInfo(r.x,r.z).water-.1),r.z);o.rotation.set(0,r.a,0);o.scale.setScalar(r.s)},{size:240});
 chunked(stones,()=>{const g=new THREE.DodecahedronGeometry(.7,0);g.scale(1,.5,1);return g},MAT.stone,(o,r)=>{o.position.set(r.x,Math.max(heightAt(r.x,r.z),riverInfo(r.x,r.z).water-.35),r.z);o.rotation.set(0,r.a,0);o.scale.setScalar(r.s)},{size:240});
 chunked(shrubs,()=>new THREE.IcosahedronGeometry(.75,1),leafMat,(o,b)=>{o.position.set(b.x,heightAt(b.x,b.z)+.2*b.s,b.z);o.rotation.set(0,b.a,0);o.scale.set(b.s,b.s*.75,b.s)},{size:240,tint:tint('#b9d89a',.08)});
 // water: flowing pixel ripples, darker deep middle, softer edges and sunset glints
 const wU={uTime:U.time,uSun:{value:new THREE.Color('#ffc27a')},uDeep:{value:new THREE.Color('#2a5f7c')},uMid:{value:new THREE.Color('#3f86a0')},uRim:{value:new THREE.Color('#7fb3a8')}};
 const wm=new THREE.ShaderMaterial({uniforms:wU,fog:false,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float uTime;uniform vec3 uSun,uDeep,uMid,uRim;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){float t=floor(uTime*12.)/12.;float x=vUv.x/1.9,c=abs(x-.5)*2.;
   vec3 col=mix(uDeep,uMid,smoothstep(.2,.75,c));col=mix(col,uRim,smoothstep(.82,.98,c));
   float r=n(vec2(vUv.x*3.,vUv.y*2.-t*.9))*n(vec2(vUv.x*7.+3.,vUv.y*5.-t*1.6));
   col=mix(col,uMid*1.18,step(.42,r)*.6);
   float g=n(vec2(floor(vUv.x*9.),floor(vUv.y*6.-t*1.2)));col=mix(col,uSun,step(.93,g)*(1.-c*.6));
   gl_FragColor=vec4(col,1.);}`});
 if(WATER_MESHES[0])WATER_MESHES[0].material=wm}

/* ---------- 4. village warmth: lit windows, a few lanterns, chimney smoke, small props ---------- */
MAT2.win.color.set('#ffb85c');if(MAT2.glowW)MAT2.glowW.color.set('#ffcf7a');
const lampPosts=[],lampHeads=[],lampHalo=[];
{for(let i=0;i<240&&lampPosts.length<9;i++){const a=RR(0,6.283),r=RR(9,30),x=136+Math.cos(a)*r,z=40+Math.sin(a)*r;const pd=pathDist(x,z);if(pd<1.4||pd>3.2||!freeSpot(x,z,1.3))continue;if(lampPosts.some(l=>Math.hypot(l.x-x,l.z-z)<9))continue;
  if(!onScreen(x,z,0))continue;lampPosts.push({x,z,y:heightAt(x,z)})}
 const post=mergeGeos([(()=>{const g=new THREE.CylinderGeometry(.09,.12,2.4,6);g.translate(0,1.2,0);return g})(),(()=>{const g=new THREE.BoxGeometry(.55,.1,.1);g.translate(.2,2.35,0);return g})()]);
 chunked(lampPosts,()=>post.clone(),MAT.dark,(o,l)=>{o.position.set(l.x,l.y,l.z);o.rotation.set(0,hash(l.x,l.z)*6.28,0);o.scale.setScalar(1)},{size:200});
 const head=new THREE.InstancedMesh(new THREE.BoxGeometry(.26,.34,.26),new THREE.MeshBasicMaterial({color:'#ffd27a'}),lampPosts.length);
 const halo=new THREE.SpriteMaterial({map:puffTex,color:'#ffb35a',transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending});
 lampPosts.forEach((l,i)=>{const a=hash(l.x,l.z)*6.28,hx=l.x+Math.cos(-a)*.42,hz=l.z+Math.sin(-a)*.42;const o=new THREE.Object3D();o.position.set(hx,l.y+2.05,hz);o.updateMatrix();head.setMatrixAt(i,o.matrix);
  const sp=new THREE.Sprite(halo);sp.position.set(hx,l.y+2.05,hz);sp.scale.setScalar(1.6);scene.add(sp);lampHalo.push(sp)});scene.add(head);
 // one soft warm light over the square, the only extra dynamic light
 const sq=new THREE.PointLight('#ffad5a',.55,22,1.8);sq.position.set(136,heightAt(136,40)+4,40);scene.add(sq);
 // chimney smoke: a few soft pixel puffs per chimney in view, rising and thinning on the breeze
  const smokeMat=new THREE.SpriteMaterial({map:puffTex,color:'#d9cbbb',transparent:true,opacity:.5,depthWrite:false});const puffs=[];
 for(const s of SMOKERS){const c=Math.cos(s.ry),sn=Math.sin(s.ry),x=s.x+s.lx*c+s.lz*sn,z=s.z-s.lx*sn+s.lz*c;if(Math.hypot(x-CAM.x,z-CAM.z)>260||!onScreen(x,z,.1))continue;
  for(let k=0;k<5;k++){const m=smokeMat.clone();const sp=new THREE.Sprite(m);scene.add(sp);puffs.push({sp,x,z,y:s.y,ph:k/5+hash(x,z)*.2})}}
 updaters.push(t=>{for(const p of puffs){const u=(t*.12+p.ph)%1;p.sp.position.set(p.x+u*2.6+Math.sin(t*.7+p.ph*9)*.3,p.y+.2+u*6.5,p.z-u*.8);p.sp.scale.setScalar(.7+u*2.2);p.sp.material.opacity=.55*(1-u)*Math.min(1,u*6)}
  for(const [i,h] of lampHalo.entries())h.material.opacity=.3+.06*Math.sin(t*3.1+i*1.7)});
 // small props beside homes: crates, barrels and a bench, kept off doorsteps
 const crates=[],barrels=[];for(const s of SMOKERS){if(Math.hypot(s.x-136,s.z-40)>45)continue;const door=DOORS.reduce((b,d)=>{const dd=Math.hypot((d.x??d.cx??0)-s.x,(d.z??d.cz??0)-s.z);return dd<b.d?{d:dd,o:d}:b},{d:1e9}).o;
  const dx=door?(door.x??door.cx)-s.x:0,dz=door?(door.z??door.cz)-s.z:1,l=Math.hypot(dx,dz)||1,px=-dz/l,pz=dx/l;
  for(const side of[-1,1]){const x=s.x+px*side*(5.5+R()*1.5)-dx/l*1.5,z=s.z+pz*side*(5.5+R()*1.5)-dz/l*1.5;if(!freeSpot(x,z,.9)||pathDist(x,z)<1.2)continue;
   if(R()<.5)crates.push({x,z,a:RR(0,1.5),s:RR(.8,1.1)});else{barrels.push({x,z,a:0,s:RR(.85,1.05)});if(R()<.6)barrels.push({x:x+.9,z:z+.3,a:0,s:RR(.8,1)})}}}
 chunked(crates,()=>{const g=new THREE.BoxGeometry(.9,.8,.9);g.translate(0,.4,0);return g},MAT.wood,(o,c)=>{o.position.set(c.x,heightAt(c.x,c.z),c.z);o.rotation.set(0,c.a,0);o.scale.setScalar(c.s)},{size:200,shadow:true});
 chunked(barrels,()=>{const g=new THREE.CylinderGeometry(.38,.42,1,8);g.translate(0,.5,0);return g},MAT.wood,(o,c)=>{o.position.set(c.x,heightAt(c.x,c.z),c.z);o.rotation.set(0,0,0);o.scale.setScalar(c.s)},{size:200,shadow:true})}

/* ---------- 5. sunset sky: banded gradient, sun glow, three drifting cloud layers with open space ---------- */
const skyH={uTime:U.time,uSun:skyU.uSun,uTop:{value:C('#3e4c7e')},uMid:{value:C('#8f6f8c')},uHor:{value:C('#e9a06a')},uGlow:{value:C('#ffcf8a')},uCl:{value:C('#e8b090')},uCm:{value:C('#c98a7a')},uCd:{value:C('#8f6f8c')},uDrift:skyU.uDrift};
sky.material=new THREE.ShaderMaterial({uniforms:skyH,side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec3 uSun,uTop,uMid,uHor,uGlow,uCl,uCm,uCd;uniform float uTime,uDrift;varying vec3 vD;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
 vec3 layer(vec3 col,vec3 d,float alt,float sc,float th,float sp,float seed,float shade){
  vec2 uv=d.xz/(d.y+alt)*sc;uv.x+=uDrift*sp+seed;uv*=vec2(1.,2.6);
  float c=fbm(uv)+.25*n(uv*.3+seed);float m=step(th,c);if(m<.5)return col;
  float under=c-fbm(uv+vec2(0.,.09));float edge=step(c,th+.05);
  vec3 cc=under<-.015?uCd:(under<.02?uCm:uCl);cc=mix(cc,uCl,edge*.6);
  float sd=max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.);cc=mix(cc,uGlow,pow(sd,6.)*.45*(1.-shade));
  return mix(cc,col,shade);}
 void main(){vec3 d=normalize(vD);float y=max(d.y,0.);
  float b=floor(smoothstep(0.,.42,y)*7.)/7.;vec3 col=mix(uHor,uMid,smoothstep(.0,.45,b));col=mix(col,uTop,smoothstep(.45,1.,b));
  float sd=dot(d,normalize(uSun));col=mix(col,uHor,smoothstep(.94,.99,sd)*.4*(1.-smoothstep(0.,.25,y)));col=mix(col,uGlow,floor(smoothstep(.965,.998,sd)*3.)/3.*.75);col=mix(col,vec3(1.,.96,.82),step(.9988,sd));
  if(d.y>.015){col=layer(col,d,.06,1.4,.73,1.,0.,.0);col=layer(col,d,.16,.85,.76,.6,17.,.12);col=layer(col,d,.32,.5,.78,.35,41.,.25);}
  gl_FragColor=vec4(col,1.);}`});

return{mountains:MOUNT,update(t){for(const f of updaters)f(t)}};
})();

return {scene,U,skyU,sun,hemi,heightAt,palette:PAL,environment:ENV,backdrop:SHARED.backdrop,castleLook:CASTLE_LOOK,home:HOME};
}

function buildRealmsideMenuPipeline(THREE,renderer,scene,camera,world){
const PAL=world.palette,C=h=>new THREE.Color(h);
const rtScene=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
rtScene.depthTexture=new THREE.DepthTexture(4,4);rtScene.depthTexture.type=THREE.UnsignedIntType;
const rtPal=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
const quad=g=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),g);m.frustumCulled=false;const s=new THREE.Scene();s.add(m);return s};
const palU={tC:{value:rtScene.texture},tZ:{value:rtScene.depthTexture},res:{value:new THREE.Vector2()},near:{value:.1},far:{value:1600},outl:{value:1},pal:{value:PAL.map(h=>{const c=C(h);return new THREE.Vector3(c.r,c.g,c.b)})}};
const palScene=quad(new THREE.ShaderMaterial({uniforms:palU,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D tC,tZ;uniform vec2 res;uniform float near,far,outl;uniform vec3 pal[${PAL.length}];varying vec2 vUv;
 float lz(vec2 uv){float d=texture2D(tZ,uv).x;return near*far/(far-d*(far-near));}
 void main(){vec3 c=texture2D(tC,vUv).rgb;float z=lz(vUv);vec2 px=1./res;
  float e=max(max(lz(vUv+vec2(px.x,0.)),lz(vUv-vec2(px.x,0.))),max(lz(vUv+vec2(0.,px.y)),lz(vUv-vec2(0.,px.y))))-z;
  if(outl>.5&&z<70.&&e>max(.35,z*.09))c=c*vec3(.42,.5,.55);
  vec3 best=pal[0];float bd=1e9;
  for(int i=0;i<${PAL.length};i++){vec3 d=c-pal[i];float rm=(c.r+pal[i].r)*.5;float q=(2.+rm)*d.r*d.r+4.*d.g*d.g+(3.-rm)*d.b*d.b;if(q<bd){bd=q;best=pal[i];}}
  gl_FragColor=vec4(best,1.);}`}));
const upU={tP:{value:rtPal.texture},res:{value:new THREE.Vector2()},scale:{value:1},off:{value:new THREE.Vector2()}};
const upScene=quad(new THREE.ShaderMaterial({uniforms:upU,depthTest:false,depthWrite:false,
 vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D tP;uniform vec2 res,off;uniform float scale;
 void main(){vec2 p=floor(gl_FragCoord.xy/scale+off+1.);gl_FragColor=texture2D(tP,(p+.5)/res);}`}));
const qcam=new THREE.Camera();

palU.near.value=camera.near;palU.far.value=camera.far;
return {
 resize(width,height){
  renderer.setSize(width,height,false);
  const scale=Math.max(1,Math.round(height/360));
  const w=Math.ceil(width/scale),h=Math.ceil(height/scale);
  rtScene.setSize(w+2,h+2);rtPal.setSize(w+2,h+2);
  palU.res.value.set(w+2,h+2);upU.res.value.set(w+2,h+2);upU.scale.value=scale;
  camera.aspect=(w+2)/(h+2);camera.updateProjectionMatrix();
 },
 render(){renderer.setRenderTarget(rtScene);renderer.render(scene,camera);renderer.setRenderTarget(rtPal);renderer.render(palScene,qcam);renderer.setRenderTarget(null);renderer.render(upScene,qcam)}
};
}

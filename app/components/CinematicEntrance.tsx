/*
 * Atherious Labs — cinematic homepage entrance.
 *
 * A self-contained fullscreen layer that sits above the existing website.
 * It is deliberately framework-independent: the markup is static HTML and the
 * controller is a small inline script that runs while the page is still being
 * parsed, so the video starts loading before React hydrates and the homepage
 * never flashes underneath. The homepage itself is not modified.
 *
 * Bump ENTRANCE_VERSION (and the media folder) to show a new cut to everyone.
 */

export const ENTRANCE_VERSION = "v3";
const MEDIA_BASE = `/media/entrance/${ENTRANCE_VERSION}/`;

/**
 * Runs in <head> before first paint. Decides whether this page load should see the
 * entrance and marks <html data-entrance="play"> so CSS can cover the page.
 */
const BOOT_SCRIPT = `(function(){try{
var d=document.documentElement,l=window.location,q=new URLSearchParams(l.search),i=q.get("intro");
if(q.get("skipIntro")==="1"||i==="0"||i==="skip")return;
var force=i==="replay"||i==="1";
var p=l.pathname;if(p!=="/"&&p!=="")return;
if(!force){
if(/bot|crawler|spider|slurp|lighthouse|headlesschrome|facebookexternalhit|embedly|preview/i.test(navigator.userAgent))return;
if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
}
d.setAttribute("data-entrance","play");
}catch(e){}})();`;

const MARKUP = `
<div class="ae-veil" aria-hidden="true"></div>
<div class="ae-layer" id="ae-layer" role="dialog" aria-modal="true" aria-label="Atherious Labs cinematic entrance">
  <div class="ae-stage">
    <video class="ae-video" playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback x-webkit-airplay="deny" aria-hidden="true" tabindex="-1"></video>
    <img class="ae-still" alt="Atherious Labs — Engineering Intelligent Systems for the Future." decoding="async" />
  </div>
  <div class="ae-title">
    <div class="ae-brand">Atherious Labs <span>GX-8</span></div>
    <div class="ae-headline">Robotic Glass Octopus, <span>Taken Apart</span></div>
    <div class="ae-tagline">Engineering Intelligent Systems for the Future</div>
  </div>
  <div class="ae-chapter" aria-hidden="true"><span>01 / 08</span><strong>Overview</strong></div>
  <div class="ae-edge" aria-hidden="true"></div>
  <div class="ae-grade" aria-hidden="true"></div>
  <canvas class="ae-depth" aria-hidden="true"></canvas>
  <button type="button" class="ae-skip" data-ae-skip>
    <span class="ae-skip-label">Skip intro</span>
    <svg class="ae-skip-ring" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ae-ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0AD3FC"/>
          <stop offset="0.55" stop-color="#0560F5"/>
          <stop offset="1" stop-color="#012EF3"/>
        </linearGradient>
      </defs>
      <circle class="ae-ring-track" cx="18" cy="18" r="15.5"/>
      <circle class="ae-ring-fill" cx="18" cy="18" r="15.5" pathLength="100"/>
      <path class="ae-ring-icon" d="M14.5 12.5 21 18l-6.5 5.5M21.5 12.5v11"/>
    </svg>
  </button>
  <div class="ae-progress" aria-hidden="true"><span></span></div>
  <p class="ae-sr" aria-live="polite"></p>
</div>`;

/**
 * Runs in <body> immediately after the layer markup is parsed. Chooses the right
 * rendition, starts playback, handles skip / fallback / transition, and
 * cleans up the entrance layer after it exits.
 */
const CONTROLLER_SCRIPT = `(function(){
var d=document.documentElement,w=window;
var MEDIA=${JSON.stringify(MEDIA_BASE)};
var layer=document.getElementById("ae-layer");if(!layer)return;
var veil=document.querySelector(".ae-veil"),video=layer.querySelector(".ae-video"),still=layer.querySelector(".ae-still"),skip=layer.querySelector("[data-ae-skip]"),label=layer.querySelector(".ae-skip-label"),sr=layer.querySelector(".ae-sr");
var LEAVE_MS=1320,state="idle",timers=[],raf=0,stallTimer=0,prevFocus=null;
function t(fn,ms){var id=setTimeout(fn,ms);timers.push(id);return id}
function clear(){for(var i=0;i<timers.length;i++)clearTimeout(timers[i]);timers=[];if(raf)cancelAnimationFrame(raf);raf=0;clearTimeout(stallTimer)}
var stage=layer.querySelector(".ae-stage");
// Project a tilted instrument ring and a moving field of light through the same lens.
var canvas=layer.querySelector(".ae-depth"),ctx=canvas.getContext("2d");
var reduced=w.matchMedia("(prefers-reduced-motion: reduce)").matches;
var aimX=0,aimY=0,eyeX=0,eyeY=0,phase=0,lastPaint=0;
function aim(e){
  if(reduced)return;
  aimX=e.clientX/w.innerWidth*2-1;
  aimY=e.clientY/w.innerHeight*2-1;
}
layer.addEventListener("pointermove",aim,{passive:true});
layer.addEventListener("pointerdown",aim,{passive:true});
layer.addEventListener("pointerleave",function(){aimX=aimY=0});
function depth(ms){
  if(portrait||!ctx||reduced||ms-lastPaint<25)return;
  var dt=Math.min(.06,(ms-lastPaint)/1000);
  lastPaint=ms;
  phase+=dt;
  eyeX+=(aimX-eyeX)*dt*5;eyeY+=(aimY-eyeY)*dt*5;
  var W=canvas.clientWidth,H=canvas.clientHeight;
  if(!W||!H)return;
  var ratio=Math.min(w.devicePixelRatio||1,1.5,1800/Math.max(W,H));
  var cw=Math.round(W*ratio),ch=Math.round(H*ratio);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
  ctx.setTransform(ratio,0,0,ratio,0,0);
  ctx.clearRect(0,0,W,H);
  var time=video.currentTime||0,live=state==="playing";
  var pop=live?Math.exp(-time*1.7):1;
  var pulse=0;
  if(live)for(var k=1;k<chapters.length;k++){
    var age=time-chapters[k][0];
    if(age>0&&age<1.3)pulse=Math.sin(age*2.42)*Math.exp(-age*2);
  }
  var yaw=eyeX*.9+Math.sin(phase*.64)*.34,pitch=eyeY*.65+Math.cos(phase*.47)*.25;
  var scale=1.02-pop*.115+pulse*.072;
  stage.style.setProperty("--camera","translate3d("+(-yaw*1.15)+"%,"+(-pitch*.88)+"%,0) rotateX("+(pitch*3.4)+"deg) rotateY("+(-yaw*3.4)+"deg) scale("+scale+")");
  var R=Math.min(W*.434,H*.408),F=R*3.7,cx=W*.5+yaw*R*.05,cy=H*.515+pitch*R*.04;
  var tau=Math.PI*2,blue="rgba(0,107,241,";
  function project(x,y,z){
    var s=F/(F-z);
    return [cx+(x-yaw*z*.15)*s,cy+(y-pitch*z*.13)*s,s];
  }
  function line(a,b,alpha,width){
    ctx.strokeStyle=blue+alpha+")";ctx.lineWidth=width;
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
  }
  // Moving arcs fade behind the central subject on the far side.
  for(var j=0;j<2;j++){
    var tilt=(j?-.51:.32)+yaw*.1,ct=Math.cos(tilt),st=Math.sin(tilt);
    var radius=R*(1.08+j*.11+pulse*.15+pop*.12);
    var angle=.50+j*.28+pitch*.12;
    function point(a,r){
      var x=Math.cos(a)*r,y=Math.sin(a)*r;
      return project(x*ct-y*st*Math.cos(angle),x*st+y*ct*Math.cos(angle),y*Math.sin(angle));
    }
    var prev;
    for(var i=0;i<=160;i++){
      var a=i*tau/160+phase*(j?-.13:.19),p=point(a,radius);
      var opacity=(.04+.17*(.5+.5*Math.cos(3*a-phase*1.4)))*(j?.67:1);
      if(prev&&i%40>4)line(prev,p,opacity,1);
      if(!j&&i%40>4)line(p,point(a,radius+(i%5?3:9)),opacity*1.6,1);
      if(i%40===7){
        ctx.fillStyle="#188aff";ctx.beginPath();ctx.arc(p[0],p[1],2.25*p[2],0,tau);ctx.fill();
        ctx.strokeStyle="#168dff60";ctx.beginPath();ctx.arc(p[0],p[1],6*p[2],0,tau);ctx.stroke();
      }
      prev=p;
    }
  }
  for(var n=1;n<=86;n++){
    var z=((n*.75488+phase*.067+time*.011)%1),theta=n*2.4+phase*.03;
    var distance=R*(.69+(n*.423%1)*1.33);
    var x=Math.cos(theta)*distance,y=Math.sin(theta)*distance;
    var dot=project(x,y,(z*1.45-.76)*F);
    if(dot[0]<0||dot[0]>W||dot[1]<0||dot[1]>H)continue;
    var alpha=Math.sin(z*Math.PI)*.48;
    var size=(n%6===0?2.1:.9)*dot[2];
    ctx.fillStyle=blue+alpha+")";ctx.beginPath();ctx.arc(dot[0],dot[1],size,0,tau);ctx.fill();
    if(n%6===0)line(dot,project(x,y,(z*1.45-.78-pulse*.05)*F),alpha*.6,1);
  }
}
function preview(ms){
  if(state!=="waiting"&&state!=="loading")return;
  depth(ms);
  if(!portrait&&!reduced)raf=requestAnimationFrame(preview);
}
// Ask for audible playback first. If policy blocks it, keep the film moving
// and use the first interaction with the scene to enable audio in place.
function autoplay(silent){
  if(state!=="loading")return;
  video.muted=silent;
  var requested=video.src;
  var timeout=t(function(){if(state==="loading"&&!retryPortrait())showStill("timeout")},8000);
  function rejected(err){
    if(requested!==video.src||state!=="loading")return;
    clearTimeout(timeout);
    if(err.name==="NotAllowedError"){
      if(!silent){autoplay(true);return}
      // Some webviews also block muted autoplay.
      state="waiting";
      sr.textContent="Tap the intro or press Enter to play.";
      return;
    }
    if(!retryPortrait())showStill("autoplay");
  }
  try{var pr=video.play();if(pr&&pr.catch)pr.catch(rejected)}catch(err){rejected(err)}
}
function enableAudio(){
  if(state==="waiting"){state="loading";autoplay(false);return}
  if((state!=="loading"&&state!=="playing")||!video.muted)return;
  video.muted=false;
  sr.textContent="";
  // Mobile browsers may pause as the audio track becomes audible.
  if(video.paused&&!video.ended){
    var resumed=video.play();
    if(resumed&&resumed.catch)resumed.catch(function(){
      if(state!=="playing"&&state!=="loading")return;
      clear();state="loading";raf=requestAnimationFrame(preview);autoplay(true);
    });
  }
}
layer.addEventListener("click",function(e){
  if(!skip.contains(e.target))enableAudio();
});

var portrait=false,alternate="";
function pick(){
  portrait=w.matchMedia("(orientation: portrait)").matches;
  layer.classList.toggle("ae-portrait",portrait);
  var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection||{},et=c.effectiveType;
  var slow=!!c.saveData||et==="slow-2g"||et==="2g";
  var hd=portrait&&!slow&&et!=="3g"&&video.canPlayType('video/mp4; codecs="avc1.640033, mp4a.40.2"')!=="";
  alternate=hd?MEDIA+"portrait.mp4":"";
  var tier=portrait?(hd?"portrait-hd":"portrait"):"desktop";
  return {slow:slow&&!portrait,src:MEDIA+tier+".mp4",poster:MEDIA+(portrait?"portrait":"desktop")+".jpg"};
}
function retryPortrait(){
  if(!alternate||state==="idle"||state==="leaving")return false;
  var url=alternate;alternate="";
  clear();state="loading";video.src=url;video.load();autoplay(false);
  return true;
}
function trapKeys(e){
  if(state==="idle"||state==="leaving")return;
  if((e.key==="Enter"||e.key===" ")&&document.activeElement===layer){e.preventDefault();enableAudio();return}
  if(e.key==="Escape"){e.preventDefault();finish("skipped");return}
  if(e.key==="Tab"){e.preventDefault();skip.focus({preventScroll:true})}
}
// Horizontal camera positions in the original 320-unit storyboard.
var path=[[0,164],[.7,150],[1.3,128],[1.65,131],[2.2,149],[3,151],[3.7,148],[4.3,150],[5.12,166],[5.55,156],[6.1,145],[6.9,143],[7.9,145],[8.45,149],[8.96,171],[9.35,166],[10,116],[10.55,111],[11.34,161],[12.27,140],[13,139],[13.68,153],[15.37,154],[16.35,146],[17.3,156],[18.4,163],[19.4,160],[20.35,153],[21.2,148],[22.2,167],[23.1,201],[23.75,194],[24.55,169],[25.1,161]];
var chapters=[[0,"Overview"],[3.05,"Optics"],[5.49,"Glass head"],[8.38,"Arm"],[11.05,"Core"],[13.93,"Arm roots"],[16.49,"Teardown"],[20.96,"Release"]];
var chapter=layer.querySelector(".ae-chapter"),current=-1;
function frame(sec){
  if(portrait)return;
  var n=0;
  while(n+1<chapters.length&&chapters[n+1][0]<=sec)n++;
  if(n!==current){
    chapter.firstElementChild.textContent="0"+(n+1)+" / 08";
    chapter.lastElementChild.textContent=chapters[n][1];
    current=n;
  }
  var i=1;
  while(i<path.length-1&&path[i][0]<sec)i++;
  var a=path[i-1],b=path[i],u=Math.min(1,(sec-a[0])/(b[0]-a[0]));
  var x=a[1]+(b[1]-a[1])*u*u*(3-2*u);
  layer.style.setProperty("--ae-shift",((160-x)*100/320).toFixed(4)+"%");
}
function progress(ms){
  if(state!=="playing")return;
  depth(ms);frame(video.currentTime);var dur=video.duration||0;if(dur>0){layer.style.setProperty("--ae-p",Math.min(video.currentTime/dur,1).toFixed(4))}
  raf=requestAnimationFrame(progress);
}
function showStill(reason){
  if(state!=="playing"&&state!=="loading"&&state!=="waiting")return;
  state="fallback";clear();
  layer.classList.add("is-fallback");
  label.textContent="Enter";skip.setAttribute("aria-label","Enter the Atherious Labs website");
  sr.textContent="Atherious Labs. Engineering Intelligent Systems for the Future.";
  try{video.pause()}catch(e){}
  t(function(){finish("fallback:"+reason)},2600);
}
function finish(status){
  if(state==="leaving"||state==="idle")return;
  state="leaving";clear();video.pause();
  layer.style.setProperty("--ae-p","1");
  d.setAttribute("data-entrance","leaving");
  t(function(){
    d.removeAttribute("data-entrance");
    layer.classList.remove("is-fallback","is-playing");
    try{video.pause();video.removeAttribute("src");video.load()}catch(e){}
    state="idle";
    document.removeEventListener("keydown",trapKeys,true);
    if(/[?&]intro=/.test(w.location.search)){try{var u=new URL(w.location.href);u.searchParams.delete("intro");history.replaceState(history.state,"",u.pathname+u.search+u.hash)}catch(e){}}
    var main=document.querySelector("main");
    if(prevFocus&&prevFocus!==document.body&&document.contains(prevFocus)){try{prevFocus.focus({preventScroll:true})}catch(e){}}
    else if(document.activeElement===skip){document.activeElement.blur()}
    try{w.dispatchEvent(new Event("resize"))}catch(e){}
    try{w.dispatchEvent(new CustomEvent("atherious:entrance",{detail:{status:status}}))}catch(e){}
  },LEAVE_MS);
}
function start(isReplay){
  if(state!=="idle")return;
  var m=pick();
  state="loading";
  prevFocus=isReplay?document.activeElement:null;
  layer.classList.remove("is-fallback");layer.style.setProperty("--ae-p","0");
  label.textContent="Skip intro";skip.setAttribute("aria-label","Skip the cinematic intro");
  sr.textContent="";
  still.src=m.poster;
  phase=eyeX=eyeY=aimX=aimY=0;
  d.setAttribute("data-entrance",isReplay?"replay":"play");
  document.addEventListener("keydown",trapKeys,true);
  if(isReplay){requestAnimationFrame(function(){requestAnimationFrame(function(){if(d.getAttribute("data-entrance")==="replay")d.setAttribute("data-entrance","play")})})}
  frame(0);
  layer.tabIndex=-1;
  layer.focus({preventScroll:true});
  if(m.slow){state="playing";showStill("network");return}
  video.muted=false;video.defaultMuted=false;video.playsInline=true;video.loop=false;
  video.autoplay=true;
  video.poster=m.poster;video.src=m.src;
  try{video.load()}catch(e){}
  raf=requestAnimationFrame(preview);
  autoplay(false);
}
video.addEventListener("playing",function(){
  clearTimeout(stallTimer);
  if(state==="loading"||state==="waiting"){state="playing";cancelAnimationFrame(raf);sr.textContent=video.muted?"Tap the intro or press Enter for sound.":"";layer.classList.add("is-playing");raf=requestAnimationFrame(progress);
    var dur=video.duration;if(dur&&isFinite(dur)){t(function(){if(state==="playing")finish("completed")},(dur+6)*1000)}
  }
});
video.addEventListener("waiting",function(){if(state!=="playing")return;clearTimeout(stallTimer);stallTimer=setTimeout(function(){if(state==="playing")finish("stalled")},3200)});
video.addEventListener("ended",function(){if(state==="playing")finish("completed")});
video.addEventListener("error",function(){if(!retryPortrait()&&(state==="loading"||state==="playing"||state==="waiting"))showStill("error")});
skip.addEventListener("click",function(){finish(state==="fallback"?"entered":"skipped")});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible"&&state==="playing"&&video.paused&&!video.ended){clear();state="loading";raf=requestAnimationFrame(preview);autoplay(false)}});
w.AtheriousEntrance={replay:function(){if(state==="idle"){layer.classList.remove("is-playing");start(true)}},version:${JSON.stringify(ENTRANCE_VERSION)}};
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href="#replay-intro"],[data-replay-intro]');if(a){e.preventDefault();w.AtheriousEntrance.replay()}});
if(d.getAttribute("data-entrance")==="play"){start(false)}
})();`;

/** Place inside <head>. */
export function EntranceBoot() {
  return <script id="ae-boot" dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />;
}

/** Place as the first child of <body>, before the page content. */
export default function CinematicEntrance() {
  return (
    <>
      <div id="ae-root" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: MARKUP }} />
      <script id="ae-controller" dangerouslySetInnerHTML={{ __html: CONTROLLER_SCRIPT }} />
    </>
  );
}


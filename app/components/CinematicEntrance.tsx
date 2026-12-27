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
    <div class="ae-grade" aria-hidden="true"></div>
  </div>
  <div class="ae-title">
    <div class="ae-brand">Atherious Labs <span>GX-8</span></div>
    <div class="ae-headline">Robotic Glass Octopus, <span>Taken Apart</span></div>
    <div class="ae-tagline">Engineering Intelligent Systems for the Future</div>
  </div>
  <div class="ae-chapter" aria-hidden="true"><span>01 / 08</span><strong>Overview</strong></div>
  <div class="ae-edge" aria-hidden="true"></div>
  <button type="button" class="ae-skip ae-sound" aria-label="Mechanical sound" aria-pressed="false" hidden>Sound on</button>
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
var sound=layer.querySelector(".ae-sound");
function pick(){
  var tier="desktop";
  var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection||{},et=c.effectiveType;
  return {slow:!!c.saveData||et==="slow-2g"||et==="2g",src:MEDIA+tier+".mp4",poster:MEDIA+tier+".jpg"};
}
function trapKeys(e){
  if(state==="idle"||state==="leaving")return;
  if(e.key==="Escape"){e.preventDefault();finish("skipped");return}
  if(e.key==="Tab"){e.preventDefault();(document.activeElement===skip&&!sound.hidden?sound:skip).focus({preventScroll:true})}
}
// Horizontal camera positions in the original 320-unit storyboard.
var path=[[0,164],[.7,150],[1.3,128],[1.65,131],[2.2,149],[3,151],[3.7,148],[4.3,150],[5.12,166],[5.55,156],[6.1,145],[6.9,143],[7.9,145],[8.45,149],[8.96,171],[9.35,166],[10,116],[10.55,111],[11.34,161],[12.27,140],[13,139],[13.68,153],[15.37,154],[16.35,146],[17.3,156],[18.4,163],[19.4,160],[20.35,153],[21.2,148],[22.2,167],[23.1,201],[23.75,194],[24.55,169],[25.1,161]];
var chapters=[[0,"Overview"],[3.05,"Optics"],[5.49,"Glass head"],[8.38,"Arm"],[11.05,"Core"],[13.93,"Arm roots"],[16.49,"Teardown"],[20.96,"Release"]];
var chapter=layer.querySelector(".ae-chapter"),current=-1;
function frame(sec){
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
function progress(){
  if(state!=="playing")return;
  frame(video.currentTime);var dur=video.duration||0;if(dur>0){layer.style.setProperty("--ae-p",Math.min(video.currentTime/dur,1).toFixed(4))}
  raf=requestAnimationFrame(progress);
}
function showStill(reason){
  if(state!=="playing"&&state!=="loading")return;
  state="fallback";clear();sound.hidden=true;
  layer.classList.add("is-fallback");
  label.textContent="Enter";skip.setAttribute("aria-label","Enter the Atherious Labs website");
  sr.textContent="Atherious Labs. Engineering Intelligent Systems for the Future.";
  try{video.pause()}catch(e){}
  t(function(){finish("fallback:"+reason)},2600);
}
function finish(status){
  if(state==="leaving"||state==="idle")return;
  state="leaving";clear();video.muted=true;sound.hidden=true;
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
    else if(document.activeElement===skip||document.activeElement===sound){document.activeElement.blur()}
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
  sound.hidden=true;
  sound.textContent="Sound on";
  sound.setAttribute("aria-pressed","false");
  d.setAttribute("data-entrance",isReplay?"replay":"play");
  document.addEventListener("keydown",trapKeys,true);
  if(isReplay){requestAnimationFrame(function(){requestAnimationFrame(function(){if(d.getAttribute("data-entrance")==="replay")d.setAttribute("data-entrance","play")})})}
  frame(0);
  layer.tabIndex=-1;
  layer.focus({preventScroll:true});
  if(m.slow){state="playing";showStill("network");return}
  video.muted=false;video.defaultMuted=false;video.playsInline=true;video.loop=false;
  video.poster=m.poster;video.src=m.src;
  try{video.load()}catch(e){}
  t(function(){if(state==="loading")showStill("timeout")},4500);
  function attempt(muted){
    video.muted=muted;
    function blocked(err){
      if(state!=="loading")return;
      if(!muted&&err.name==="NotAllowedError"){attempt(true);return}
      showStill("autoplay");
    }
    try { var pr=video.play(); if(pr&&pr.catch)pr.catch(blocked) } catch(err){blocked(err)}
  }
  attempt(false);
}
video.addEventListener("playing",function(){
  clearTimeout(stallTimer);
  if(state==="loading"){state="playing";sound.hidden=false;syncSound();layer.classList.add("is-playing");raf=requestAnimationFrame(progress);
    var dur=video.duration;if(dur&&isFinite(dur)){t(function(){if(state==="playing")finish("completed")},(dur+6)*1000)}
  }
});
video.addEventListener("waiting",function(){if(state!=="playing")return;clearTimeout(stallTimer);stallTimer=setTimeout(function(){if(state==="playing")finish("stalled")},3200)});
video.addEventListener("ended",function(){if(state==="playing")finish("completed")});
video.addEventListener("error",function(){if(state==="loading"||state==="playing")showStill("error")});
function syncSound(){
  sound.setAttribute("aria-pressed",String(!video.muted));
  sound.textContent=video.muted?"Sound on":"Mute";
}
function toggleSound(){
  if(state!=="playing")return;
  video.muted=!video.muted;
  syncSound();
  if(!video.muted)video.play().catch(function(){video.muted=true;syncSound()});
}
sound.addEventListener("click",toggleSound);
layer.addEventListener("click",function(e){
  if(video.muted&&!e.target.closest("button"))toggleSound();
});
skip.addEventListener("click",function(){finish(state==="fallback"?"entered":"skipped")});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible"&&state==="playing"&&video.paused&&!video.ended){var p=video.play();if(p&&p.catch)p.catch(function(){})}});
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


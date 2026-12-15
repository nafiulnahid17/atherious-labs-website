/*
 * Atherious Labs — cinematic first-visit entrance.
 *
 * A self-contained fullscreen layer that sits above the existing website.
 * It is deliberately framework-independent: the markup is static HTML and the
 * controller is a small inline script that runs while the page is still being
 * parsed, so the video starts loading before React hydrates and the homepage
 * never flashes underneath. The homepage itself is not modified.
 *
 * Bump ENTRANCE_VERSION (and the media folder) to show a new cut to everyone.
 */

export const ENTRANCE_VERSION = "v1";
const STORAGE_KEY = `atherious:entrance:${ENTRANCE_VERSION}`;
const MEDIA_BASE = `/media/entrance/${ENTRANCE_VERSION}/`;
const STATIC_BASE = `/intro/${ENTRANCE_VERSION}/`;

/**
 * Runs in <head> before first paint. Decides whether this visit should see the
 * entrance and marks <html data-entrance="play"> so CSS can cover the page.
 */
const BOOT_SCRIPT = `(function(){try{
var d=document.documentElement,l=window.location,q=new URLSearchParams(l.search),i=q.get("intro");
if(q.get("skipIntro")==="1"||i==="0"||i==="skip")return;
var force=i==="replay"||i==="1";
var p=l.pathname;if(p!=="/"&&p!=="")return;
if(!force){
if(l.hash)return;
if(localStorage.getItem(${JSON.stringify(STORAGE_KEY)}))return;
if(sessionStorage.getItem(${JSON.stringify(STORAGE_KEY + ":session")}))return;
if(/bot|crawler|spider|slurp|lighthouse|headlesschrome|facebookexternalhit|embedly|preview/i.test(navigator.userAgent))return;
if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
}
d.setAttribute("data-entrance","play");
}catch(e){}})();`;

const MARKUP = `
<div class="ae-veil" aria-hidden="true"></div>
<div class="ae-layer" id="ae-layer" role="dialog" aria-modal="true" aria-label="Atherious Labs cinematic entrance">
  <div class="ae-stage">
    <video class="ae-video" muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback x-webkit-airplay="deny" aria-hidden="true" tabindex="-1"></video>
    <img class="ae-still" alt="Atherious Labs — Engineering Intelligent Systems for the Future." decoding="async" />
    <div class="ae-grade" aria-hidden="true"></div>
  </div>
  <div class="ae-edge" aria-hidden="true"></div>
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
 * remembers completion in localStorage.
 */
const CONTROLLER_SCRIPT = `(function(){
var d=document.documentElement,w=window,KEY=${JSON.stringify(STORAGE_KEY)},SKEY=KEY+":session";
var MEDIA=${JSON.stringify(MEDIA_BASE)},STATIC=${JSON.stringify(STATIC_BASE)};
var layer=document.getElementById("ae-layer");if(!layer)return;
var veil=document.querySelector(".ae-veil"),video=layer.querySelector(".ae-video"),still=layer.querySelector(".ae-still"),skip=layer.querySelector("[data-ae-skip]"),label=layer.querySelector(".ae-skip-label"),sr=layer.querySelector(".ae-sr");
var LEAVE_MS=1320,state="idle",timers=[],raf=0,stallTimer=0,prevFocus=null;
function t(fn,ms){var id=setTimeout(fn,ms);timers.push(id);return id}
function clear(){for(var i=0;i<timers.length;i++)clearTimeout(timers[i]);timers=[];if(raf)cancelAnimationFrame(raf);raf=0;clearTimeout(stallTimer)}
function store(s){try{localStorage.setItem(KEY,JSON.stringify({status:s,at:new Date().toISOString()}))}catch(e){}}
function isApple(){var u=navigator.userAgent;return /iP(hone|ad|od)/.test(u)||(/Macintosh/.test(u)&&/Safari\\//.test(u)&&!/(Chrome|Chromium|CriOS|Edg|Firefox|FxiOS|OPR)\\//.test(u))}
function pick(){
  var vw=w.innerWidth||1280,vh=w.innerHeight||720,portrait=vw/vh<0.75;
  var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection||{},et=c.effectiveType||"";
  var slow=!!c.saveData||et==="slow-2g"||et==="2g";
  var px=Math.max(vw,vh)*Math.min(w.devicePixelRatio||1,2);
  var tier=portrait?"portrait":((et==="3g"||px<1500)?"720":"1080");
  var webm=!isApple()&&video.canPlayType('video/webm; codecs="vp9"')==="probably";
  var ps=portrait?"portrait":"1080";
  return{slow:slow,src:MEDIA+"entrance-"+tier+(webm?".webm":".mp4"),poster:STATIC+"poster-"+ps+".jpg",brand:STATIC+"brand-"+ps+".jpg"};
}
function trapKeys(e){
  if(state!=="playing"&&state!=="fallback")return;
  if(e.key==="Escape"){e.preventDefault();finish("skipped");return}
  if(e.key==="Tab"){e.preventDefault();skip.focus({preventScroll:true})}
}
function progress(){
  if(state!=="playing")return;
  var dur=video.duration||0;if(dur>0){layer.style.setProperty("--ae-p",Math.min(video.currentTime/dur,1).toFixed(4))}
  raf=requestAnimationFrame(progress);
}
function showStill(reason){
  if(state!=="playing"&&state!=="loading")return;
  state="fallback";clear();
  layer.classList.add("is-fallback");
  label.textContent="Enter";skip.setAttribute("aria-label","Enter the Atherious Labs website");
  sr.textContent="Atherious Labs. Engineering Intelligent Systems for the Future.";
  try{video.pause()}catch(e){}
  t(function(){finish("fallback:"+reason)},2600);
}
function finish(status){
  if(state==="leaving"||state==="idle")return;
  state="leaving";clear();store(status);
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
    else if(document.activeElement===skip){skip.blur()}
    try{w.dispatchEvent(new Event("resize"))}catch(e){}
    try{w.dispatchEvent(new CustomEvent("atherious:entrance",{detail:{status:status}}))}catch(e){}
  },LEAVE_MS);
}
function start(isReplay){
  if(state!=="idle")return;
  var m=pick();
  state="loading";
  prevFocus=isReplay?document.activeElement:null;
  try{sessionStorage.setItem(SKEY,"1")}catch(e){}
  layer.classList.remove("is-fallback");layer.style.setProperty("--ae-p","0");
  label.textContent="Skip intro";skip.setAttribute("aria-label","Skip the cinematic intro");
  sr.textContent="";
  still.src=m.brand;
  d.setAttribute("data-entrance",isReplay?"replay":"play");
  document.addEventListener("keydown",trapKeys,true);
  if(isReplay){requestAnimationFrame(function(){requestAnimationFrame(function(){if(d.getAttribute("data-entrance")==="replay")d.setAttribute("data-entrance","play")})})}
  var focusSkip=function(){try{skip.focus({preventScroll:true})}catch(e){}};
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",focusSkip,{once:true})}else{focusSkip()}
  if(m.slow){state="playing";showStill("network");return}
  video.muted=true;video.defaultMuted=true;video.playsInline=true;video.loop=false;
  video.poster=m.poster;video.src=m.src;
  try{video.load()}catch(e){}
  t(function(){if(state==="loading")showStill("timeout")},4500);
  var pr;try{pr=video.play()}catch(e){showStill("autoplay");return}
  if(pr&&pr.catch){pr.catch(function(){if(state==="loading")showStill("autoplay")})}
}
video.addEventListener("playing",function(){
  clearTimeout(stallTimer);
  if(state==="loading"){state="playing";layer.classList.add("is-playing");raf=requestAnimationFrame(progress);
    var dur=video.duration;if(dur&&isFinite(dur)){t(function(){if(state==="playing")finish("completed")},(dur+6)*1000)}
  }
});
video.addEventListener("waiting",function(){if(state!=="playing")return;clearTimeout(stallTimer);stallTimer=setTimeout(function(){if(state==="playing")finish("stalled")},3200)});
video.addEventListener("ended",function(){if(state==="playing")finish("completed")});
video.addEventListener("error",function(){if(state==="loading"||state==="playing")showStill("error")});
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

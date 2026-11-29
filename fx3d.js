(function(){
"use strict";
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(rm)return;
var NS="http://www.w3.org/2000/svg",touch=matchMedia("(hover: none)").matches,small=innerWidth<700;
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
function sv(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
/* string lights */
function lights(){
 var old=document.querySelector(".fx-string");if(old)old.remove();
 var W=innerWidth,seg=small?62:84,n=Math.ceil(W/seg),w=W/n,s=el("div","fx-string");s.setAttribute("aria-hidden","true");
 var svg=sv("svg",{viewBox:"0 0 "+W+" 46",preserveAspectRatio:"none"}),d="M0 2";
 for(var i=0;i<n;i++)d+=" Q"+(i*w+w/2)+" 20 "+((i+1)*w)+" 2";
 svg.appendChild(sv("path",{d:d,fill:"none",stroke:"#d9b25f",opacity:".55","stroke-width":"1.5"}));
 var cols=["#e3283a","#f3d58a","#3fbf7a","#ffffff"];
 for(var j=0;j<n;j++){var x=j*w+w/2,y=11,c=cols[j%4];
  var g=sv("g",{"class":"fx-bulb",style:"--c:"+c+";--dl:"+(-(j*.37)%3).toFixed(2)+"s"});
  g.appendChild(sv("rect",{x:x-2.5,y:y-2,width:5,height:5,fill:"#8a6a2c"}));
  g.appendChild(sv("ellipse",{cx:x,cy:y+9,rx:5,ry:7.5,fill:c}));
  g.appendChild(sv("ellipse",{cx:x-1.5,cy:y+6.5,rx:1.4,ry:2.2,fill:"#fff",opacity:".6"}));
  svg.appendChild(g)}
 s.appendChild(svg);document.body.appendChild(s)}
/* candle svg */
function candle(){return '<svg viewBox="0 0 60 150"><defs><linearGradient id="fxw" x1="0" x2="1"><stop offset="0" stop-color="#d9b88a"/><stop offset=".45" stop-color="#fff0d0"/><stop offset="1" stop-color="#b98f5c"/></linearGradient><radialGradient id="fxf" cx=".5" cy=".7"><stop offset="0" stop-color="#fff8d8"/><stop offset=".45" stop-color="#ffc94d"/><stop offset="1" stop-color="#e3283a"/></radialGradient></defs><rect x="12" y="62" width="36" height="84" rx="5" fill="url(#fxw)"/><ellipse cx="30" cy="62" rx="18" ry="4.5" fill="#f6dcae"/><path d="M12 80 q4 14 8 0 q4 20 8 0" fill="#fff0d0" opacity=".8"/><rect x="29" y="46" width="2.4" height="16" fill="#3a2418"/><g class="fx-fl"><path d="M30 8 C44 28 42 46 30 50 C18 46 16 28 30 8z" fill="url(#fxf)"/></g><g class="fx-fl2"><path d="M30 26 C36 36 35 46 30 48 C25 46 24 36 30 26z" fill="#fff8d8" opacity=".9"/></g></svg>'}
function hero(){
 var h=document.querySelector(".bg-hero");if(!h||h.querySelector(".fx-candles"))return;
 var L=el("div","fx-candles");L.setAttribute("aria-hidden","true");
 var cfg=small?[["2%","8%","34px","6s","0s"],["86%","14%","30px","7s","-2s"],["8%","70%","28px","8s","-4s"],["84%","66%","36px","6.5s","-1s"]]:
  [["3%","10%","56px","6s","0s"],["90%","6%","48px","7s","-2s"],["12%","62%","40px","8s","-4s"],["80%","58%","62px","6.5s","-1s"],["50%","-4%","36px","9s","-3s"]];
 cfg.forEach(function(c){var e=el("div","fx-c");e.style.cssText="--l:"+c[0]+";--t:"+c[1]+";--w:"+c[2]+";--d:"+c[3]+";--dl:"+c[4];e.innerHTML=candle();L.appendChild(e)});
 h.insertBefore(L,h.firstChild)}
/* tilt */
function tilt(f){
 if(f.getAttribute("data-t"))return;f.setAttribute("data-t","1");f.classList.add("fx-tilt");
 var raf=0,px=0,py=0,mx=14;
 function apply(){raf=0;var r=f.getBoundingClientRect(),x=(px-r.left)/r.width,y=(py-r.top)/r.height;
  f.style.transform="perspective(800px) rotateX("+((.5-y)*mx).toFixed(2)+"deg) rotateY("+((x-.5)*mx*1.3).toFixed(2)+"deg) scale3d(1.035,1.035,1.035)";
  f.style.setProperty("--gx",(x*100)+"%");f.style.setProperty("--gy",(y*100)+"%")}
 function mv(e){px=e.clientX;py=e.clientY;f.classList.remove("fx-rest");f.classList.add("fx-on");if(!raf)raf=requestAnimationFrame(apply)}
 function lv(){f.classList.add("fx-rest");f.classList.remove("fx-on");f.style.transform=""}
 f.addEventListener("pointermove",mv);f.addEventListener("pointerleave",lv);f.addEventListener("pointercancel",lv);
 if(touch)f.addEventListener("pointerup",function(){setTimeout(lv,250)})}
/* scroll reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;io.unobserve(t);t.classList.remove("fx-pre");
  setTimeout(function(){t.classList.remove("fx-rv");t.style.removeProperty("--fd")},1300)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
function reveal(){
 var list=document.querySelectorAll(".bg-rv:not([data-r]),.rv-list:not([data-r]),.rv-form:not([data-r])");
 var idx=0,lastTop=-1;
 [].forEach.call(list,function(e){e.setAttribute("data-r","1");var r=e.getBoundingClientRect();
  if(r.top>innerHeight*.95){var top=Math.round(r.top/40);idx=top===lastTop?idx+1:0;lastTop=top;
   e.style.setProperty("--fd",Math.min(idx,4)*.09+"s");e.classList.add("fx-rv","fx-pre");io.observe(e)}})}
/* hero parallax */
var hx=0,hy=0,sy=0,pr=0;
function par(){pr=0;var h=document.querySelector(".bg-hero");if(!h)return;
 h.style.transform="perspective(1100px) rotateY("+(hx*5).toFixed(2)+"deg) rotateX("+(-hy*3).toFixed(2)+"deg)";
 var t=Math.min(sy,600);[].forEach.call(h.children,function(c,i){if(c.classList.contains("fx-candles")){c.style.transform="translate3d("+(hx*-24).toFixed(1)+"px,"+(t*-.18).toFixed(1)+"px,0)"}else{c.style.transform="translate3d(0,"+(t*.14).toFixed(1)+"px,0)"}})}
function qpar(){if(!pr)pr=requestAnimationFrame(par)}
addEventListener("scroll",function(){sy=scrollY;qpar()},{passive:true});
if(!touch)addEventListener("pointermove",function(e){if(e.clientY<innerHeight*1.1&&sy<800){hx=e.clientX/innerWidth-.5;hy=e.clientY/innerHeight-.5;qpar()}},{passive:true});
else addEventListener("deviceorientation",function(e){if(e.gamma==null)return;hx=Math.max(-.5,Math.min(.5,e.gamma/60));hy=Math.max(-.5,Math.min(.5,(e.beta-50)/90));qpar()},{passive:true});
/* cart add: orb flies to basket */
function wrapBurst(){var o=window.bgBurst;if(!o||o.fx)return;
 window.bgBurst=function(from){o(from);var fab=document.querySelector(".sp-fab");if(!fab||!from||!from.animate)return;
  var a=from.getBoundingClientRect(),b=fab.getBoundingClientRect(),
   x0=a.left+a.width/2,y0=a.top+a.height/2,x1=b.left+b.width/2,y1=b.top+b.height/2,orb=el("i","fx-orb");document.body.appendChild(orb);
  var an=orb.animate([{transform:"translate3d("+x0+"px,"+y0+"px,0) scale(1.6)",opacity:1},{transform:"translate3d("+((x0+x1)/2)+"px,"+(Math.min(y0,y1)-120)+"px,0) scale(1.1)",opacity:1,offset:.5},{transform:"translate3d("+x1+"px,"+y1+"px,0) scale(.4)",opacity:.9}],{duration:850,easing:"cubic-bezier(.4,0,.3,1)"});
  an.onfinish=function(){orb.remove();fab.classList.remove("fx-bump");void fab.offsetWidth;fab.classList.add("fx-bump")}};
 window.bgBurst.fx=1}
/* confetti + check on confirmation */
function confetti(){var cols=["#f3d58a","#e3283a","#fff3c4","#3fbf7a","#d9b25f"],n=small?34:60;
 for(var i=0;i<n;i++){var c=el("i","fx-conf");c.style.left=Math.random()*100+"vw";c.style.background=cols[i%5];document.body.appendChild(c);
  var dx=(Math.random()-.5)*160,rot=Math.random()*900;
  var a=c.animate([{transform:"translate3d(0,0,0) rotateX(0) rotateZ(0)",opacity:1},{transform:"translate3d("+dx+"px,"+(innerHeight+40)+"px,0) rotateX("+rot+"deg) rotateZ("+rot/2+"deg)",opacity:.9}],{duration:1800+Math.random()*1600,delay:Math.random()*500,easing:"cubic-bezier(.3,.6,.5,1)",fill:"backwards"});
  a.onfinish=function(){this.effect.target.remove()}}}
function watchSheet(){var sh=document.querySelector(".sp-sheet");if(!sh||sh.getAttribute("data-w"))return;sh.setAttribute("data-w","1");
 new MutationObserver(function(){var h=sh.querySelector("h3");if(h&&h.textContent==="طلبك جاهز"&&!sh.querySelector(".fx-check")){
  var s=sv("svg",{viewBox:"0 0 60 60","class":"fx-check"});s.appendChild(sv("circle",{cx:30,cy:30,r:28}));s.appendChild(sv("path",{d:"M18 31 l9 9 l17-19"}));
  sh.insertBefore(s,h);var t=sh.querySelector(".sp-total");if(t)t.classList.add("fx-pulse");confetti()}}).observe(sh,{childList:true})}
function bumpFab(){var fab=document.querySelector(".sp-fab");if(!fab||fab.getAttribute("data-b"))return;fab.setAttribute("data-b","1")}
function scan(){wrapBurst();hero();watchSheet();[].forEach.call(document.querySelectorAll(".bg-gal figure"),tilt);reveal()}
var q=0;function sched(){if(!q)q=setTimeout(function(){q=0;scan()},120)}
function init(){lights();scan();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
 var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){small=innerWidth<700;lights()},250)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

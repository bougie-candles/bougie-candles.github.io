(function(){
"use strict";
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var touch=matchMedia("(hover: none)").matches;
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
function init(){
 var L=el("div","fxc-lit");L.setAttribute("aria-hidden","true");
 var cols=["rgba(227,40,58,.55)","rgba(243,213,138,.5)","rgba(227,40,58,.4)","rgba(255,170,90,.45)","rgba(243,213,138,.35)","rgba(227,40,58,.5)"];
 var xs=[6,24,42,60,76,90];
 for(var i=0;i<6;i++){var b=el("i","fxc-b");b.style.cssText="--x:"+xs[i]+"%;--w:"+(14+i*3%10)+"vw;--c:"+cols[i]+";--o:"+(.16+(i%3)*.04)+";--bl:"+(30+i*4)+"px;--sk:"+(i%2?-8:8)+"deg;--d:"+(9+i*2)+"s;--dl:"+(-i*2)+"s";L.appendChild(b)}
 document.body.appendChild(L);
 var f=el("div","fxc-fog");f.style.cssText="top:10vh;left:5vw";document.body.appendChild(f);
 var sp=el("div","fxc-spot");if(!touch)document.body.appendChild(sp);
 var mx=0,my=0,pq=0;
 if(!touch)addEventListener("pointermove",function(e){mx=e.clientX;my=e.clientY;if(!pq)pq=requestAnimationFrame(function(){pq=0;sp.style.setProperty("--mx",mx+"px");sp.style.setProperty("--my",my+"px")})},{passive:true});
 /* scroll-driven 3D */
 var raf=0,cue=null;
 function frame(){raf=0;var H=innerHeight,W=innerWidth,sy=scrollY;
  [].forEach.call(document.querySelectorAll(".fx-tilt"),function(e){var r=e.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)return;
   var cy=(r.top+r.height/2-H/2)/H,cx=(r.left+r.width/2-W/2)/W;
   e.style.setProperty("--srx",(cy*-14).toFixed(2)+"deg");e.style.setProperty("--sry",(cx*-20).toFixed(2)+"deg");e.style.setProperty("--srz",(-Math.abs(cy)*50).toFixed(0)+"px")});
  var hi=document.querySelector(".bg-hero img");
  if(hi){hi.classList.add("fxc-hero-img");var t=Math.min(sy,900)/900;hi.style.transform="perspective(1000px) rotateY("+(t*38-6).toFixed(2)+"deg) rotateX("+(t*8).toFixed(2)+"deg) translate3d(0,"+(-t*30).toFixed(0)+"px,"+(-t*120).toFixed(0)+"px)"}
  if(cue)cue.style.opacity=sy>80?0:.85}
 function q(){if(!raf)raf=requestAnimationFrame(frame)}
 addEventListener("scroll",q,{passive:true});addEventListener("resize",q);
 setInterval(function(){var h=document.querySelector(".bg-hero");if(h&&!h.querySelector(".fxc-cue")){cue=el("div","fxc-cue");cue.innerHTML="اسحب لتكتشف<i></i>";h.appendChild(cue)}q()},700);
 q()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

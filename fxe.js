(function(){"use strict";
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function d(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function ar(n){return Number(n).toLocaleString("ar-EG",{useGrouping:false})}
function build(){
 var wrap=document.querySelector(".bg-wrap");if(!wrap||document.querySelector(".fe-card"))return false;
 var c=d("div","fe-card");
 c.innerHTML='<h3>فاضل على الكريسماس</h3><div class="fe-cd"><div><b id="fe-s">٠</b><small>ثانية</small></div><div><b id="fe-m">٠</b><small>دقيقة</small></div><div><b id="fe-h">٠</b><small>ساعة</small></div><div><b id="fe-d">٠</b><small>يوم</small></div></div>'+
 '<div class="fe-candle" id="fe-can" role="button" tabindex="0" aria-label="اشعل الشمعة"><div class="fe-glow"></div><div class="fe-flame"></div><div class="fe-wick"></div></div>'+
 '<button class="fe-btn" id="fe-btn" type="button">اشعل شمعة</button><div class="fe-note" id="fe-note"></div>';
 wrap.insertBefore(c,wrap.firstChild);
 var can=c.querySelector("#fe-can"),note=c.querySelector("#fe-note"),btn=c.querySelector("#fe-btn");
 function tog(){var on=can.classList.toggle("fe-lit");document.body.classList.toggle("fe-warm",on);
  btn.textContent=on?"طفّي الشمعة":"اشعل شمعة";note.textContent=on?"نوّرت يا قمر ✨ كل سنة وانت طيب":""}
 can.onclick=btn.onclick=tog;can.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();tog()}};
 function tick(){var n=new Date(),y=n.getFullYear(),t=new Date(y,11,25,0,0,0);if(n>t)t=new Date(y+1,11,25);
  var s=Math.floor((t-n)/1000);c.querySelector("#fe-d").textContent=ar(Math.floor(s/86400));c.querySelector("#fe-h").textContent=ar(Math.floor(s%86400/3600));c.querySelector("#fe-m").textContent=ar(Math.floor(s%3600/60));c.querySelector("#fe-s").textContent=ar(s%60)}
 tick();setInterval(function(){if(!document.hidden)tick()},1000);return true}
var iv=setInterval(function(){if(build())clearInterval(iv)},400);setTimeout(function(){clearInterval(iv)},15000);
if(!rm&&matchMedia("(hover:hover)").matches){var last=0;
 document.addEventListener("pointermove",function(e){var f=e.target.closest&&e.target.closest(".bg-gal figure, .fe-card");if(!f)return;var t=Date.now();if(t-last<70)return;last=t;
  var s=d("i","fe-sp");s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";s.style.setProperty("--dx",(Math.random()*50-25)+"px");s.style.setProperty("--dy",(Math.random()*40+10)+"px");document.body.appendChild(s);setTimeout(function(){s.remove()},950)},{passive:true})}
})();

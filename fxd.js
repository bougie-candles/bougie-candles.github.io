(function(){"use strict";
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches,mob=innerWidth<700;
function d(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function init(){
 var cube='<div class="fd-cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
 var a=d("div","fd-orn fd-a",cube),b=d("div","fd-orn fd-b");b.appendChild(d("div","fd-ball"));var c=d("div","fd-orn fd-c",cube);
 c.firstChild.style.animationDirection="reverse";
 [a,b,c].forEach(function(x){document.body.appendChild(x)});
 var w=d("div","fd-treewrap",'<div class="fd-tree"><span class="fd-star"></span><b class="fd-t3"><i></i><i></i><i></i><i></i></b><b class="fd-t2"><i></i><i></i><i></i><i></i></b><b class="fd-t1"><i></i><i></i><i></i><i></i></b><span class="fd-trunk"></span></div>');
 var tries=0,iv=setInterval(function(){tries++;
  var ft=document.querySelector("footer"),el=null;
  if(ft){var all=ft.querySelectorAll("*");for(var i=0;i<all.length;i++){var e=all[i];if(!e.children.length&&/Light up your moments/.test(e.textContent)){el=e;break}}}
  if(el){var blk=el;while(blk.parentNode&&blk.parentNode!==ft&&blk.parentNode.children.length<2)blk=blk.parentNode;blk.parentNode.insertBefore(w,blk);clearInterval(iv)}
  else if(tries>40){(ft||document.body).appendChild(w);clearInterval(iv)}},250);
 if(!rm){snow();flip();tilt()}
}
function snow(){
 var cv=d("canvas","fd-snow"),x=cv.getContext("2d"),W,H,dpr=Math.min(devicePixelRatio||1,2);
 document.body.appendChild(cv);
 function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener("resize",rs);
 var n=mob?28:60,f=[];
 for(var i=0;i<n;i++){var z=Math.random();f.push({x:Math.random()*W,y:Math.random()*H,z:z,r:.8+z*3.4,v:.25+z*1.4,p:Math.random()*6.28})}
 var mx=0,run=true,last=0;
 addEventListener("pointermove",function(e){mx=(e.clientX/W-.5)},{passive:true});
 document.addEventListener("visibilitychange",function(){run=!document.hidden;if(run)requestAnimationFrame(loop)});
 function loop(t){if(!run)return;requestAnimationFrame(loop);if(t-last<30)return;last=t;
  x.clearRect(0,0,W,H);
  for(var i=0;i<n;i++){var s=f[i];s.p+=.02;s.y+=s.v;s.x+=Math.sin(s.p)*.5*s.z-mx*s.z*1.2;
   if(s.y>H+6){s.y=-6;s.x=Math.random()*W}if(s.x<-6)s.x=W+6;if(s.x>W+6)s.x=-6;
   x.globalAlpha=.25+s.z*.65;x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);
   if(s.z>.6){x.shadowBlur=6;x.shadowColor="#fff"}else x.shadowBlur=0;
   x.fillStyle="#fff";x.fill()}}
 requestAnimationFrame(loop)}
function flip(){
 if(!("IntersectionObserver" in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("fd-in");io.unobserve(e.target)}})},{threshold:.15});
 function scan(){document.querySelectorAll(".bg-gal figure img:not([data-fd])").forEach(function(i){i.setAttribute("data-fd","1");var r=i.getBoundingClientRect();i.classList.add("fd-flip");io.observe(i)})}
 scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})}
function tilt(){
 if(matchMedia("(hover:none)").matches)return;
 document.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest(".rv-card");
  document.querySelectorAll(".rv-card.fd-tl").forEach(function(o){if(o!==c){o.classList.remove("fd-tl");o.style.transform=""}});
  if(!c)return;var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
  c.classList.add("fd-tl");c.style.transform="perspective(700px) rotateY("+(px*12)+"deg) rotateX("+(-py*10)+"deg) translateZ(8px)"},{passive:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init()})();

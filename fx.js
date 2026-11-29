(function(){
"use strict";
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function ns(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}
window.bgBurst=function(from){
 if(rm)return;var r=from.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 for(var i=0;i<18;i++){var d=document.createElement("i");d.className="fx-burst";var a=Math.random()*6.28,l=40+Math.random()*90;
  d.style.left=cx+"px";d.style.top=cy+"px";d.style.setProperty("--tx",Math.cos(a)*l+"px");d.style.setProperty("--ty",Math.sin(a)*l-30+"px");
  document.body.appendChild(d);setTimeout(function(x){x.remove()},1000,d)}
};
if(rm)return;
function init(){
 var L=document.createElement("div");L.className="fx-layer";L.setAttribute("aria-hidden","true");
 var n=window.innerWidth<700?12:22;
 for(var i=0;i<n;i++){var s=document.createElement("i");s.className="fx-sp";
  s.style.left=Math.random()*100+"%";s.style.setProperty("--s",(3+Math.random()*5)+"px");s.style.setProperty("--d",(9+Math.random()*9)+"s");
  s.style.setProperty("--w",(-Math.random()*14)+"s");s.style.setProperty("--x",(Math.random()*80-40)+"px");L.appendChild(s)}
 var sv=ns("svg");sv.setAttribute("viewBox","0 0 240 80");sv.setAttribute("class","fx-sleigh");
 var g=ns("g");g.setAttribute("fill","#f3d58a");g.setAttribute("stroke","#f3d58a");g.setAttribute("stroke-linecap","round");g.setAttribute("stroke-linejoin","round");
 function p(d,f,sw){var e=ns("path");e.setAttribute("d",d);e.setAttribute("fill",f||"none");e.setAttribute("stroke-width",sw==null?2:sw);g.appendChild(e)}
 /* reindeer (faces left) */
 p("M12 40 q8-8 20-6 l10 2 q6 0 10 4 l-4 6 q-8 4-20 2 q-12-1-16-8z","#f3d58a",0);
 p("M8 34 q-2-6 2-8 l4 4z","#f3d58a",0);
 p("M10 26 l-4-10 m4 10 l4-8 m-8 2 l-4 0","none",1.6);
 p("M20 46 l-2 14 m10-12 l-2 14 m18-12 l2 14 m8-12 l3 13","none",2);
 /* harness line */
 p("M52 38 q30 0 58 12","none",1.2);
 /* sleigh */
 p("M104 50 q0-14 14-14 h60 q18 0 20 14 q-2 12-20 12 h-70 q-4 0-4-12z","#f3d58a",0);
 p("M100 66 q40 6 100 4 q12 0 16-8","none",2.4);
 p("M112 70 v-8 m36 8 v-8 m36 8 v-8","none",2);
 /* Santa */
 var h=ns("circle");h.setAttribute("cx","168");h.setAttribute("cy","28");h.setAttribute("r","8");h.setAttribute("fill","#fff3c4");h.setAttribute("stroke-width","0");g.appendChild(h);
 p("M158 24 q10-18 22-6 q-8 2-12 8z","#e3283a",0);
 var b=ns("circle");b.setAttribute("cx","182");b.setAttribute("cy","18");b.setAttribute("r","3");b.setAttribute("fill","#fff3c4");b.setAttribute("stroke-width","0");g.appendChild(b);
 p("M156 36 q12 10 24 0 l4 14 h-30z","#fff3c4",0);
 sv.appendChild(g);L.appendChild(sv);document.body.appendChild(L);
 var fired=0;
 function fly(){if(document.hidden)return;sv.classList.remove("go");void sv.getBoundingClientRect();sv.classList.add("go");
  var t=setInterval(function(){var r=sv.getBoundingClientRect();if(r.right<0||r.left>innerWidth){return}
   var d=document.createElement("i");d.className="fx-trail";d.style.left=(r.right-10)+"px";d.style.top=(r.top+r.height*.6+Math.random()*10)+"px";d.style.setProperty("--tx",(30+Math.random()*30)+"px");d.style.setProperty("--ty",(10+Math.random()*30)+"px");L.appendChild(d);setTimeout(function(x){x.remove()},1500,d)},90);
  setTimeout(function(){clearInterval(t)},11200)}
 setTimeout(function(){fly();setInterval(fly,45000)},7000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

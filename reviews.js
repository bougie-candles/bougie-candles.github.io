(function(){
"use strict";
var URL_="https://script.google.com/macros/s/AKfycbxLVAVDKqnwEJk1fgyny94lCPky-qFCDjz12BEeSjKmUEBGQcs-ilJubixa14RYAsg/exec";
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var sec=null,list,avg,state={};
function stars(n){var s="";for(var i=1;i<=5;i++)s+=i<=n?"★":"☆";return s}
function render(rows){
 list.textContent="";
 if(!rows.length){list.appendChild(el("div","rv-empty","كن أول واحد يكتب رأيه."));avg.textContent="";return}
 var sum=0;rows.forEach(function(r){var n=Math.max(1,Math.min(5,+r.rating||5));sum+=n;
  var c=el("div","rv-card");var h=el("div","rv-h");h.appendChild(el("span","rv-n",String(r.name||"").slice(0,40)));h.appendChild(el("span","rv-s",stars(n)));c.appendChild(h);
  c.appendChild(el("div","rv-t",String(r.text||"").slice(0,400)));list.appendChild(c)});
 avg.textContent=stars(Math.round(sum/rows.length))+"  "+(sum/rows.length).toFixed(1)+" ("+rows.length+")"}
function load(){if(!URL_)return;fetch(URL_).then(function(r){return r.json()}).then(function(d){if(d&&d.ok)render(d.reviews||[])}).catch(function(){})}
function build(){
 sec=el("section","rv");sec.id="reviews";
 sec.appendChild(el("h2","rv-title","آراء العملاء"));avg=el("div","rv-avg");sec.appendChild(avg);
 list=el("div","rv-list");sec.appendChild(list);
 if(!URL_){list.appendChild(el("div","rv-empty","الآراء هتظهر هنا قريبًا."));return sec}
 var f=el("form","rv-form");f.noValidate=true;
 var nm=el("input","rv-in");nm.placeholder="الاسم";nm.maxLength=40;
 var rate=5,sr=el("div","rv-stars");
 function paint(){sr.textContent="";for(var i=1;i<=5;i++){(function(i){var b=el("button","rv-star",i<=rate?"★":"☆");b.type="button";b.setAttribute("aria-label",i+" نجوم");b.onclick=function(){rate=i;paint()};sr.appendChild(b)})(i)}}paint();
 var tx=el("textarea","rv-in");tx.placeholder="اكتب رأيك (٤٠٠ حرف بحد أقصى)";tx.maxLength=400;tx.rows=3;
 var hp=el("input","rv-hp");hp.tabIndex=-1;hp.autocomplete="off";hp.name="website";
 var msg=el("div","rv-msg");var go=el("button","rv-go","انشر رأيك");go.type="submit";
 [nm,sr,tx,hp,msg,go].forEach(function(x){f.appendChild(x)});
 f.onsubmit=function(e){e.preventDefault();if(hp.value)return;
  var n=nm.value.trim(),t=tx.value.trim();
  if(n.length<1||t.length<3){msg.textContent="اكتب اسمك ورأيك.";return}
  if(/https?:|www\.|\.(com|net|org|ru|io)\b/i.test(n+" "+t)){msg.textContent="ممنوع اللينكات في الآراء.";return}
  var last=+localStorage.getItem("bgrv")||0;if(Date.now()-last<30000){msg.textContent="استنى شوية وحاول تاني.";return}
  go.disabled=true;
  fetch(URL_,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({name:n,rating:rate,text:t,hp:""})})
  .then(function(r){return r.json()}).then(function(d){
   if(d&&d.ok){localStorage.setItem("bgrv",String(Date.now()));nm.value="";tx.value="";msg.textContent="شكرًا على رأيك!";load()}else msg.textContent="مقدرناش ننشر الرأي، جرّب تاني.";go.disabled=false})
  .catch(function(){msg.textContent="حصلت مشكلة، حاول تاني.";go.disabled=false})};
 sec.appendChild(f);load();return sec}
function mount(){if(document.getElementById("reviews"))return;var g=document.querySelector(".bg-gal");if(!g||!g.parentNode)return;
 g.parentNode.insertBefore(build(),g.nextSibling)}
function init(){mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

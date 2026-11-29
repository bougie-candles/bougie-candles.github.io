(function(){"use strict";
var N="201146485231",U="https://wa.me/"+N+"?text=";
function d(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
var ico='<svg viewBox="0 0 32 32"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.8 6.5L3 29l6.7-1.7A13 13 0 0 0 16 29c7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.7c-2 0-3.9-.6-5.600-1.600l-.4-.2-4 1 1.100-3.900-.3-.4A10.600 10.600 0 1 1 16 26.700zm5.800-7.900c-.3-.2-1.900-.9-2.200-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7.100a8.700 8.700 0 0 1-4.300-3.800c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.400 3.700 3.700 0 0 0-1.100 2.700c0 1.600 1.200 3.200 1.300 3.400s2.300 3.600 5.600 5c2.100.9 2.900 1 3.900.8.600-.1 1.900-.8 2.200-1.500s.3-1.400.2-1.500-.3-.2-.6-.4z"/></svg>';
function build(){
 if(document.querySelector(".ff-sec"))return true;
 var anchor=document.querySelector(".bg-vid");if(!anchor||!anchor.parentNode)return false;
 var a=d("a","ff-wa",ico+"<span>تواصل على واتساب</span>");a.href=U+encodeURIComponent("أهلاً Bougie، عندي استفسار.");a.target="_blank";a.rel="noopener";a.setAttribute("aria-label","تواصل على واتساب");document.body.appendChild(a);
 var f=d("section","ff-sec ff-faq");
 f.innerHTML='<h2>أسئلة بتتسأل كتير</h2>'+
 '<details><summary>أطلب إزاي؟</summary><p>افتح المنتج، اختار الكمية وضيفه للسلة. بعد ما تخلص اضغط "افتح واتساب" وابعت الرسالة الجاهزة. الطلب مش بيتبعت إلا لما تبعته انت.</p></details>'+
 '<details><summary>التوصيل والدفع؟</summary><p>التوصيل والدفع بنتفق عليهم على الواتساب.</p></details>'+
 '<details><summary>عايز حاجة مش موجودة على الموقع؟</summary><p>ابعتلنا على الواتساب واحنا نرد عليك.</p></details>';
 var ig=d("a","ff-ig",'<span class="ff-ig-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></span><span class="ff-ig-t"><small>تابعنا على إنستجرام</small><b>@bougie_candles_mea</b></span>');ig.setAttribute("aria-label","تابعنا على إنستجرام");ig.href="https://www.instagram.com/bougie_candles_mea";ig.target="_blank";ig.rel="noopener";f.appendChild(ig);anchor.parentNode.insertBefore(f,anchor);return true}
var iv=setInterval(function(){if(build())clearInterval(iv)},400);setTimeout(function(){clearInterval(iv)},15000);
})();

(function(){
  var n=0,iv=setInterval(function(){
    n++;
    var ft=document.querySelector("footer");
    if(ft){
      clearInterval(iv);
      if(ft.querySelector(".bg-credit"))return;
      var d=document.createElement("div");
      d.className="bg-credit";
      d.setAttribute("dir","ltr");
      d.style.cssText="margin-top:10px;font-size:11px;letter-spacing:.04em;opacity:.7;text-align:center;line-height:1.7;padding-bottom:70px";
      var a=document.createElement("a");
      a.href="https://wa.me/201091720234";
      a.target="_blank";
      a.rel="noopener";
      a.textContent="Yassa Elbadry";
      a.style.cssText="color:inherit;text-decoration:underline;text-decoration-color:rgba(212,175,95,.5);text-underline-offset:3px";
      d.appendChild(document.createTextNode("All rights reserved \u00b7 "));
      d.appendChild(a);
      ft.appendChild(d);
    } else if(n>80){clearInterval(iv)}
  },250);
})();

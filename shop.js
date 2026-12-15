var BASEURL=new URL("./",document.currentScript?document.currentScript.src:location.href).href;
(function(){
"use strict";
var WA="201146485231";
var P={
"Bonbon one night stand mini candles on a wooden slice":{n:"Bonbon One Night Stand Mini (بونبون ون نايت ستاند ميني)",p:20,unit:"للقطعة"},
"Green Christmas tree candle on a wooden slice":{n:"شمعة شجرة خضراء",p:35},
"Christmas candle set with a tree, golden bells and two bubble candles":{n:"سيت شموع الكريسماس",p:120},
"Green clover shaped candle with a star":{n:"شمعة كلوفر خضراء بنجمة",p:70},
"Two star candles, one pink and one coral with green":{n:"شموع نجمة",p:120},
"Santa candle card customized with a baby photo":{n:"Customized with your baby's photo (تخصيص بصورة بيبي)",p:25},
"Three candles, a green flower, a pink bubble flower and a teal bubble":{n:"سيت ٣ شموع",p:120},
"Gold-rimmed Bougie card with a red bells shape":{n:"كارد الأجراس",p:15},
"Christmas shapes next to a golden reindeer":{n:"مجموعة أشكال الكريسماس",p:null,disp:1},
"Gingerbread shape in a bag with a Bougie tag":{n:"جينجر بريد في كيس",p:35},
"Gift-box shape in a bag with a Bougie tag":{n:"هدية بوكس صغيرة في كيس",p:25},
"Cream Bougie card with a gold-flecked tree shape":{n:"كارد الشجرة",p:15},
"Glittery snowman shape in a bag":{n:"رجل الثلج الجليتر",p:45},
"Two jar candles with a flower and daisies":{n:"جارات الزهور",p:80,from:true,hide:1},
"Jar candle topped with a tree shape":{n:"جار الشجرة",p:80,from:true},
"Basket full of small Christmas shapes":{n:"سلة أشكال صغيرة",p:10,unit:"للقطعة"},
"Green and red star and berry shapes on a wood slice":{n:"نجمة وزهرة خضراء",p:130},
"White snowflake shape in a bag":{n:"سنو فليك أبيض في كيس",p:45},
"Gingerbread girl shape in a bag with a Bougie tag":{n:"جينجر بريد بنت في كيس",p:45},
"Green Bougie card with a chocolate snowflake shape":{n:"كارد النجمة الشوكولاتة",p:15},
"White Santa hat shape in hand":{n:"سانتا هات أبيض",p:45},
"Santa face shape in hand":{n:"وش سانتا",p:40},
"Purple and white star candle with a dome candle":{n:"النجمة والقبة",p:60},
"Red Santa hat candle in a bag":{n:"سانتا هات أحمر في كيس",p:45},
"Santa face candle on a Bougie card":{n:"وش سانتا بالكارت",p:40},
"Gift box with tree, snowflake and gingerbread candles":{n:"بوكس جيفت",p:170},
"White jar candle with dark red snowflake topper":{n:"جار بنجمة ثلج بوردو",p:180},
"Daisy jar candle on Bougie Merry Christmas card":{n:"جار ديزي على كارت",p:170},
"Wavy white candle with pink bows and hearts":{n:"تصميمات مخصوصة (Customized)",p:null,bd:3,imgs:["./wavy-bows.jpg?v=1","./zigzag-custom.jpg?v=1","./zigzag-blue.jpg?v=1","./zigzag-yellow.jpg?v=1","./zigzag-butterfly.jpg?v=1","./zigzag-sisu.jpg?v=1"]},
"Pink flower jar candle on Bougie Merry Christmas card":{n:"جار زهرة وردي على كارت",p:200},
"Gnome and Christmas tree jar candles with lids":{n:"جار جنوم + جار شجرة (الاتنين سوا)",p:280,bd:2},
"Pumpkin shaped concrete scented candles on a wooden stand":{n:"Pumpkin Concrete scented candle (شمعة قرع كونكريت)",p:200,unit:"للقطعة",vid:"./pumpkin-clip.mp4"},
"Black concrete jar scented candle with a wooden lid":{n:"Concrete Jar scented candle (شمعة جار كونكريت)",p:280,unit:"للقطعة"},
"Colorful half moon concrete candles on wood slices":{n:"Half Moon concrete candle (شمعة هاف مون كونكريت)",p:185,unit:"للقطعة"},
"White Christmas jar candle with gingerbread and candy cane design":{n:"Christmas jar candle (شمعة جار الكريسماس)",p:160,unit:"للقطعة"},
"Concrete set candle with red hearts on a matching tray":{n:"Concrete Set candle (شمعة سيت كونكريت)",p:240},
"Two white Christmas jar candles with garland and pine designs":{n:"Christmas jar (جار الكريسماس)",p:160,unit:"للقطعة"},
"Christmas shaped wax melts in Bougie Christmas cards":{n:"Christmas wax melts (واكس ميلتس أشكال الكريسماس)",p:15,unit:"للقطعة",vid:"./wax-melts-clip.mp4"}
};
var cart=[];try{cart=JSON.parse(localStorage.getItem("bgcart")||"[]")}catch(e){}
function save(){try{localStorage.setItem("bgcart",JSON.stringify(cart))}catch(e){}upd()}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ar(n){return String(n)}
var fab=el("button","sp-fab");fab.setAttribute("aria-label","السلة");
var fabN=el("span","",0);fab.appendChild(el("b","","السلة"));fab.appendChild(fabN);
var ov=el("div","sp-ov"),sheet=el("div","sp-sheet");ov.appendChild(sheet);
var toast=el("div","sp-toast");
function mount(){document.body.appendChild(fab);document.body.appendChild(ov);document.body.appendChild(toast)}
function say(t){toast.textContent=t;toast.classList.add("on");setTimeout(function(){toast.classList.remove("on")},1800)}
function close(){ov.classList.remove("on");document.documentElement.style.overflow=""}
function open(){ov.classList.add("on");document.documentElement.style.overflow="hidden"}
ov.addEventListener("click",function(e){if(e.target===ov)close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
var BA="جار بنجمة ثلج بوردو",BB="جار ديزي على كارت";
function disc(){return 0}
function count(){return cart.reduce(function(a,i){return a+i.q},0)}
function upd(){var c=count();fabN.textContent=c;fab.classList.toggle("on",c>0)}
function price(it){return (it.from?"تبدأ من ":"")+it.u+" جنيه"}
function product(alt,src){
 var d=P[alt];sheet.textContent="";
 var x=el("button","sp-x","×");x.onclick=close;sheet.appendChild(x);
 if(d.imgs){var st=el("div","sp-strip");d.imgs.forEach(function(u){var i2=el("img");i2.src=u;i2.alt=d.n;st.appendChild(i2)});sheet.appendChild(st)}else if(d.vid){var vd=document.createElement("video");vd.src=d.vid;vd.poster=src;vd.autoplay=true;vd.loop=true;vd.muted=true;vd.defaultMuted=true;vd.playsInline=true;vd.setAttribute("playsinline","");vd.setAttribute("webkit-playsinline","");vd.controls=true;vd.preload="metadata";vd.className="sp-vid";vd.setAttribute("aria-label",d.n);sheet.appendChild(vd);var pl=vd.play&&vd.play();if(pl&&pl.catch)pl.catch(function(){})}else{var im=el("img");im.src=src;im.alt=alt;sheet.appendChild(im)}
 sheet.appendChild(el("h3","",d.n));
 var size=d.sizes?0:null,q=1,pr=el("div","sp-price"),tot=el("div","sp-note");
 function cur(){return d.sizes?d.sizes[size][1]:d.p}
 function draw(){var u=cur();if(u==null){pr.textContent="السعر عند الطلب";tot.textContent="";return}
  pr.textContent="";pr.appendChild(document.createTextNode((d.from?"تبدأ من ":"")+u+" جنيه"+(d.unit?" / "+d.unit:"")));
  tot.textContent="الإجمالي: "+(u*q)+" جنيه"+(d.from?" (تقريبي)":"")}
 sheet.appendChild(pr);
 if(d.sizes){var sz=el("div","sp-sizes");d.sizes.forEach(function(s,i){var b=el("button",i===0?"sel":"",s[0]+" · "+s[1]+" جنيه");b.onclick=function(){size=i;[].forEach.call(sz.children,function(c){c.classList.remove("sel")});b.classList.add("sel");draw()};sz.appendChild(b)});sheet.appendChild(sz)}
 var row=el("div","sp-row");row.appendChild(el("span","","الكمية"));
 var qb=el("div","sp-qty"),m=el("button","","−"),pl=el("button","","+"),qs=el("span","",1);
 m.onclick=function(){if(q>1){q--;qs.textContent=q;draw()}};pl.onclick=function(){if(q<20){q++;qs.textContent=q;draw()}};
 qb.appendChild(pl);qb.appendChild(qs);qb.appendChild(m);row.appendChild(qb);sheet.appendChild(row);sheet.appendChild(tot);
 var add=el("button","sp-btn",cur()==null&&!d.sizes?"السعر عند الطلب":"أضف للسلة");
 if(d.p==null&&!d.sizes){add.disabled=true;sheet.appendChild(el("div","sp-note","السعر هيتحدد قريبًا، تقدر تسأل عنه."))}
 add.onclick=function(){var u=cur();if(u==null)return;var key=alt+"|"+(d.sizes?d.sizes[size][0]:"");
  var f=cart.filter(function(i){return i.k===key})[0];
  if(f)f.q=Math.min(20,f.q+q);else cart.push({k:key,n:d.n,s:d.sizes?d.sizes[size][0]:"",u:u,q:q,from:!!d.from,unit:d.unit||"",img:src});
  save();say("تمت الإضافة للسلة");if(window.bgBurst)window.bgBurst(add);close()};
 if(d.bd===3){add.disabled=false;add.textContent="اطلب تصميم مخصوص";add.onclick=function(){var key=alt+"|ask";var f=cart.filter(function(i){return i.k===key})[0];if(f)f.q=Math.min(20,f.q+q);else cart.push({k:key,n:d.n,s:"",u:0,q:q,from:false,ask:true,img:d.imgs[0].replace("./",BASEURL)});save();cartView()};
  var nn=sheet.querySelector(".sp-note:last-of-type");[].forEach.call(sheet.querySelectorAll(".sp-note"),function(n){if(/هيتحدد/.test(n.textContent))n.remove()});
  sheet.appendChild(add);
  var wb=el("a","sp-btn sp-btn2","اسأل عن السعر على واتساب");wb.href="https://wa.me/"+WA+"?text="+encodeURIComponent("أهلاً Bougie، عايز/ة أسأل عن سعر تصميم مخصوص.");wb.target="_blank";wb.rel="noopener";sheet.appendChild(wb);draw();open();return}
 sheet.appendChild(add);draw();open()}
function cartView(){
 sheet.textContent="";var x=el("button","sp-x","×");x.onclick=close;sheet.appendChild(x);
 sheet.appendChild(el("h3","","السلة"));sheet.lastChild.style.marginTop="38px";
 if(!cart.length){sheet.appendChild(el("div","sp-note","السلة فاضية."));open();return}
 var t=0,approx=false,asked=false;
 cart.forEach(function(it,idx){
  t+=it.u*it.q;if(it.from)approx=true;if(it.ask)asked=true;
  var r=el("div","sp-item");var im=el("img");im.src=it.img;im.alt="";r.appendChild(im);
  var d=el("div");d.appendChild(el("div","",it.n+(it.s?" ("+it.s+")":"")));d.appendChild(el("div","sp-note",it.ask?"السعر بنتفق عليه على الواتساب":(it.from?"تبدأ من ":"")+it.u+" جنيه"+(it.unit?" / "+it.unit:"")));
  var rm=el("button","sp-rm","إزالة");rm.onclick=function(){cart.splice(idx,1);save();cartView()};d.appendChild(rm);r.appendChild(d);
  var qb=el("div","sp-qty"),m=el("button","","−"),pl=el("button","","+"),qs=el("span","",it.q);
  m.onclick=function(){if(it.q>1){it.q--;save();cartView()}};pl.onclick=function(){if(it.q<20){it.q++;save();cartView()}};
  qb.appendChild(pl);qb.appendChild(qs);qb.appendChild(m);r.appendChild(qb);sheet.appendChild(r)});
 var dc=disc();if(dc){var dr=el("div","sp-total");dr.appendChild(el("span","","الاتنين سوا ٢٨٠ (خصم)"));dr.appendChild(el("span","","-"+dc+" جنيه"));sheet.appendChild(dr);t-=dc}
 var tt=el("div","sp-total");tt.appendChild(el("span","","الإجمالي"));tt.appendChild(el("span","",(asked&&!t?"":t+" جنيه")+(approx?" (تقريبي)":"")+(asked?(t?" + التصميمات المخصوصة":" (السعر بنتفق عليه)"):"")));sheet.appendChild(tt);
 var form=el("form");form.noValidate=true;
 function fld(lab,name,type,area){form.appendChild(el("label","sp-f",lab));var i=area?el("textarea","sp-in"):el("input","sp-in");if(!area)i.type=type;i.name=name;i.maxLength=area?300:80;if(area)i.rows=2;if(name==="phone"){i.inputMode="tel";i.maxLength=15}form.appendChild(i);return i}
 var nm=fld("الاسم","name","text"),ph=fld("رقم التليفون","phone","tel"),ad=fld("العنوان","address","text",true);
 var nt=fld("ملاحظات / تخصيص (اختياري)","note","text",true);
 var hp=el("input","sp-hp");hp.name="website";hp.tabIndex=-1;hp.autocomplete="off";form.appendChild(hp);
 var msg=el("div","sp-note");form.appendChild(msg);
var go=el("button","sp-btn","إرسال الطلب على واتساب");go.type="submit";form.appendChild(go);
 form.onsubmit=function(e){e.preventDefault();if(hp.value)return;
  var n=nm.value.trim(),p=ph.value.replace(/\s/g,""),a=ad.value.trim();
  if(n.length<2||!/^[0-9+]{8,15}$/.test(p)||a.length<6){msg.textContent="من فضلك اكتب الاسم ورقم التليفون والعنوان صح.";return}
  var no="BG-"+Math.floor(1000+Math.random()*9000);
  var lines=cart.map(function(i){return "• "+i.q+" × "+i.n+(i.s?" ("+i.s+")":"")+(i.ask?" (السعر بنتفق عليه)":" = "+(i.u*i.q)+" جنيه"+(i.unit?" ("+i.u+" "+i.unit+")":""))+(i.img&&i.img.indexOf(BASEURL)===0?"\n"+i.img:"")}).join("\n");
  var text="طلب جديد "+no+"\n\n"+lines+(dc?"\n\nالاتنين سوا ٢٨٠: خصم "+dc+" جنيه":"")+"\n\nالإجمالي: "+t+" جنيه"+(approx?" (تقريبي)":"")+(asked?" + التصميمات المخصوصة (السعر بنتفق عليه)":"")+"\n\nالاسم: "+n+"\nالتليفون: "+p+"\nالعنوان: "+a+(nt.value.trim()?"\n\nملاحظات / تخصيص: "+nt.value.trim().slice(0,300):"");
  var url="https://wa.me/"+WA+"?text="+encodeURIComponent(text);
  if(window.BG_DRY){window.BG_LAST=url}
  cart=[];save();sheet.textContent="";var x2=el("button","sp-x","×");x2.onclick=close;sheet.appendChild(x2);
  var h=el("h3","","طلبك جاهز");h.style.marginTop="38px";sheet.appendChild(h);
  sheet.appendChild(el("div","sp-total",no));
  sheet.appendChild(el("div","sp-note","اضغط الزرار لإرسال الطلب على واتساب. الطلب مش بيتبعت إلا لما تضغط إرسال هناك."));
  var wa=el("a","sp-btn","افتح واتساب وابعت الطلب");wa.href=url;wa.target="_blank";wa.rel="noopener";wa.style.textAlign="center";wa.style.display="block";wa.style.textDecoration="none";sheet.appendChild(wa);
  if(!window.BG_DRY)window.open(url,"_blank","noopener")};
 sheet.appendChild(form);open()}
fab.onclick=cartView;
var EXTRA=[
["Green Christmas tree candle on a wooden slice","./tree-single.jpg?v=1","Pink flower jar candle on Bougie Merry Christmas card"],
["Christmas candle set with a tree, golden bells and two bubble candles","./tree-set.jpg?v=1","Green Christmas tree candle on a wooden slice"],
["Green clover shaped candle with a star","./clover-star.jpg?v=1","Christmas candle set with a tree, golden bells and two bubble candles"],
["Two star candles, one pink and one coral with green","./star-pair.jpg?v=1","Green clover shaped candle with a star"],
["Santa candle card customized with a baby photo","./baby-card.jpg?v=1","Two star candles, one pink and one coral with green"],
["Three candles, a green flower, a pink bubble flower and a teal bubble","./three-set.jpg?v=1","Santa candle card customized with a baby photo"],["White snowflake shape in a bag","./snowflake-hand.jpg?v=1","Glittery snowman shape in a bag"],
["Gingerbread girl shape in a bag with a Bougie tag","./gingerbread-girl.jpg?v=1","Gingerbread shape in a bag with a Bougie tag"],
["Green Bougie card with a chocolate snowflake shape","./bg-n01.jpg","Cream Bougie card with a gold-flecked tree shape"],
["White Santa hat shape in hand","./santa-hat.jpg?v=1","White snowflake shape in a bag"],
["Santa face shape in hand","./santa-face.jpg?v=1","White Santa hat shape in hand"],
["Purple and white star candle with a dome candle","./purple-star.jpg?v=1","Santa face shape in hand"],
["Red Santa hat candle in a bag","./santa-hat-red.jpg?v=1","Purple and white star candle with a dome candle"],
["Santa face candle on a Bougie card","./santa-face-card.jpg?v=1","Red Santa hat candle in a bag"],
["Gift box with tree, snowflake and gingerbread candles","./gift-box-170.jpg?v=1","Santa face candle on a Bougie card"],
["White jar candle with dark red snowflake topper","./jar-snowflake-180.jpg?v=1","Gift box with tree, snowflake and gingerbread candles"],
["Daisy jar candle on Bougie Merry Christmas card","./jar-daisy-card-170.jpg?v=1","White jar candle with dark red snowflake topper"],
["Pink flower jar candle on Bougie Merry Christmas card","./jar-pink-200.jpg?v=1","Daisy jar candle on Bougie Merry Christmas card"],
["Gnome and Christmas tree jar candles with lids","./gnome-tree-jars.jpg?v=1","Pink flower jar candle on Bougie Merry Christmas card"],
["Wavy white candle with pink bows and hearts","./wavy-bows.jpg?v=1","Gnome and Christmas tree jar candles with lids"],
["Bonbon one night stand mini candles on a wooden slice","./bonbon-mini.jpg?v=1","Three candles, a green flower, a pink bubble flower and a teal bubble"],
["Pumpkin shaped concrete scented candles on a wooden stand","./pumpkin-concrete.jpg?v=1","Bonbon one night stand mini candles on a wooden slice"],
["Black concrete jar scented candle with a wooden lid","./concrete-jar.jpg?v=1","Pumpkin shaped concrete scented candles on a wooden stand"],
["Colorful half moon concrete candles on wood slices","./halfmoon-concrete.jpg?v=1","Black concrete jar scented candle with a wooden lid"],
["White Christmas jar candle with gingerbread and candy cane design","./christmas-jar.jpg?v=1","Colorful half moon concrete candles on wood slices"],
["Concrete set candle with red hearts on a matching tray","./concrete-set.jpg?v=1","White Christmas jar candle with gingerbread and candy cane design"],
["Two white Christmas jar candles with garland and pine designs","./christmas-jar-2.jpg?v=1","Concrete set candle with red hearts on a matching tray"],
["Christmas shaped wax melts in Bougie Christmas cards","./wax-melts.jpg?v=1","Two white Christmas jar candles with garland and pine designs"],
];
function addSnow(){var g=document.querySelector(".bg-gal");if(!g)return;
 EXTRA.forEach(function(x,k){if(g.querySelector('[data-ex="'+k+'"]'))return;
 var f=document.createElement("figure");f.className="bg-tall";f.setAttribute("data-ex",k);
 var i=document.createElement("img");i.loading="lazy";i.src=x[1];i.alt=x[0];f.appendChild(i);
 var ref=[].slice.call(g.querySelectorAll("img")).filter(function(y){return y.alt===x[2]})[0];
 if(ref&&ref.parentNode&&ref.parentNode.parentNode===g)g.insertBefore(f,ref.parentNode.nextSibling);else g.appendChild(f)})}
function enhance(){addSnow();
 var figs=document.querySelectorAll(".bg-gal figure:not([data-sp])");
 [].forEach.call(figs,function(f){var img=f.querySelector("img");if(!img)return;var d=P[img.alt];if(!d)return;if(d.hide){f.style.display="none";return}if(d.disp)return;
  f.setAttribute("data-sp","1");var b=el("div","sp-badge");
  var u=d.sizes?d.sizes[0][1]:d.p;
  if(u==null){b.className+=" ask";b.textContent="السعر عند الطلب"}
  else{if(d.sizes||d.from)b.appendChild(el("i","","من"));b.appendChild(el("b","",u));b.appendChild(el("small","","جنيه"));if(d.unit)b.appendChild(el("small","","/ "+d.unit))}
  if(d.bd){var bt=el("div","sp-bd",d.bd===3?"ممكن تخصيص":"الاتنين سوا ٢٨٠");f.appendChild(bt)}
  f.appendChild(b);f.tabIndex=0;f.setAttribute("role","button");
  var go=function(){product(img.alt,img.currentSrc||img.src)};f.addEventListener("click",go);f.addEventListener("keydown",function(e){if(e.key==="Enter")go()})})}
function init(){mount();upd();enhance();new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

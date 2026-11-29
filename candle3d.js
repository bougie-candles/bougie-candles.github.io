(function(){
"use strict";
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var force=/[?&]c3=1/.test(location.search);var lowEnd=!force&&((navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)||(navigator.deviceMemory&&navigator.deviceMemory<=2));
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
function webgl(){try{var c=document.createElement("canvas");return !!(window.WebGLRenderingContext&&(c.getContext("webgl")||c.getContext("experimental-webgl")))}catch(e){return false}}
var FB='<svg viewBox="0 0 60 150"><defs><linearGradient id="c3w" x1="0" x2="1"><stop offset="0" stop-color="#d9b88a"/><stop offset=".45" stop-color="#fff0d0"/><stop offset="1" stop-color="#b98f5c"/></linearGradient><radialGradient id="c3f" cx=".5" cy=".7"><stop offset="0" stop-color="#fff8d8"/><stop offset=".45" stop-color="#ffc94d"/><stop offset="1" stop-color="#e3283a"/></radialGradient></defs><rect x="12" y="62" width="36" height="84" rx="5" fill="url(#c3w)"/><ellipse cx="30" cy="62" rx="18" ry="4.5" fill="#f6dcae"/><rect x="8" y="100" width="44" height="9" fill="#c2182b"/><rect x="29" y="46" width="2.4" height="16" fill="#3a2418"/><g class="fx-fl"><path d="M30 8 C44 28 42 46 30 50 C18 46 16 28 30 8z" fill="url(#c3f)"/></g><g class="fx-fl2"><path d="M30 26 C36 36 35 46 30 48 C25 46 24 36 30 26z" fill="#fff8d8" opacity=".9"/></g></svg>';
var stage=null,started=false;
function mount(){
 if(stage&&document.body.contains(stage))return;
 var h=document.querySelector(".bg-hero");if(!h||!h.parentNode)return;
 stage=el("section","c3-stage");stage.setAttribute("aria-label","شمعة بوجي");
 var t=el("div","c3-title");t.textContent="شمعة بوجي";stage.appendChild(t);
 var cap=el("div","c3-cap");stage.appendChild(cap);
 h.parentNode.insertBefore(stage,h.nextSibling);
 if(rm||lowEnd||!webgl()){fallback(cap);return}
 cap.textContent="اسحب بإصبعك أو الماوس لتدوير الشمعة";
 started=false;
 var io=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!started){started=true;io.disconnect();load()}},{rootMargin:"300px"});io.observe(stage)}
function fallback(cap){var f=el("div","c3-fb");f.innerHTML=FB;stage.appendChild(f);cap.textContent=""}
function load(){
 if(window.THREE){run();return}
 var s=document.createElement("script");s.src="./three.min.js";s.onload=run;s.onerror=function(){fallback(stage.querySelector(".c3-cap"))};document.head.appendChild(s)}
function glowTex(THREE,stops){var c=document.createElement("canvas");c.width=c.height=128;var g=c.getContext("2d"),r=g.createRadialGradient(64,64,0,64,64,64);stops.forEach(function(s){r.addColorStop(s[0],s[1])});g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function run(){
 var THREE=window.THREE;if(!THREE){fallback(stage.querySelector(".c3-cap"));return}
 var small=innerWidth<700,renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:!small,alpha:true,powerPreference:"low-power"})}catch(e){fallback(stage.querySelector(".c3-cap"));return}
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,small?1.25:1.75));
 renderer.outputColorSpace=THREE.SRGBColorSpace||undefined;
 stage.insertBefore(renderer.domElement,stage.firstChild);
 var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,.1,50);cam.position.set(0,1.1,7.4);cam.lookAt(0,.5,0);
 scene.add(new THREE.HemisphereLight(0xffe3b0,0x2a0a14,.55));
 var key=new THREE.DirectionalLight(0xfff0d0,.7);key.position.set(3,4,5);scene.add(key);
 var rimR=new THREE.PointLight(0xe3283a,2.2,12);rimR.position.set(-4,1.5,-2);scene.add(rimR);
 var rimG=new THREE.PointLight(0xf3d58a,1.6,12);rimG.position.set(4,2,-3);scene.add(rimG);
 var fl=new THREE.PointLight(0xffa640,3.2,9,1.6);fl.position.set(0,2.55,0);scene.add(fl);
 var G=new THREE.Group();scene.add(G);
 /* wax body with melted top */
 var pts=[[0,-1.4],[.62,-1.4],[.66,-1.34],[.66,1.18],[.64,1.26],[.58,1.28],[.5,1.22],[0,1.2]].map(function(p){return new THREE.Vector2(p[0],p[1])});
 var wax=new THREE.Mesh(new THREE.LatheGeometry(pts,56),new THREE.MeshStandardMaterial({color:0xf6e6c6,roughness:.42,metalness:.02,emissive:0x4a2a0c,emissiveIntensity:.35}));G.add(wax);
 /* drips */
 var dm=wax.material;[[.0,1.15,.66,.5],[2.1,1.1,.66,.8],[4.0,1.12,.66,.35],[5.3,1.1,.66,.6]].forEach(function(d){var m=new THREE.Mesh(new THREE.CapsuleGeometry(.07,d[3],4,10),dm);m.position.set(Math.sin(d[0])*d[2],d[1]-d[3]/2-.06,Math.cos(d[0])*d[2]);G.add(m);var b=new THREE.Mesh(new THREE.SphereGeometry(.09,12,12),dm);b.position.set(m.position.x,m.position.y-d[3]/2-.06,m.position.z);G.add(b)});
 /* ribbon and bow */
 var red=new THREE.MeshStandardMaterial({color:0xc2182b,roughness:.35,metalness:.1,emissive:0x330508,emissiveIntensity:.5});
 var gold=new THREE.MeshStandardMaterial({color:0xd9b25f,roughness:.28,metalness:.9,emissive:0x3a2a08,emissiveIntensity:.4});
 var rb=new THREE.Mesh(new THREE.CylinderGeometry(.675,.675,.34,56,1,true),red);rb.position.y=-.55;G.add(rb);
 [-.2,.2].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(.675,.018,8,64),gold);t.rotation.x=Math.PI/2;t.position.y=-.55+y;G.add(t)});
 var bow=new THREE.Group();bow.position.set(0,-.55,.68);
 [-1,1].forEach(function(s){var l=new THREE.Mesh(new THREE.SphereGeometry(.2,20,16),red);l.scale.set(1.4,.8,.45);l.position.x=s*.24;l.rotation.z=s*.35;bow.add(l)});
 var kn=new THREE.Mesh(new THREE.SphereGeometry(.09,16,12),red);kn.scale.z=.8;bow.add(kn);G.add(bow);
 /* wick */
 var wick=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.34,8),new THREE.MeshStandardMaterial({color:0x2a1608}));wick.position.y=1.38;G.add(wick);
 /* pedestal */
 var ped=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.4,.22,64),gold);ped.position.y=-1.51;scene.add(ped);
 var ped2=new THREE.Mesh(new THREE.TorusGeometry(1.3,.03,8,80),gold);ped2.rotation.x=Math.PI/2;ped2.position.y=-1.39;scene.add(ped2);
 /* flame sprites */
 var ft=glowTex(THREE,[[0,"rgba(255,250,220,1)"],[.25,"rgba(255,200,90,.95)"],[.6,"rgba(255,110,40,.35)"],[1,"rgba(227,40,58,0)"]]);
 var flame=new THREE.Sprite(new THREE.SpriteMaterial({map:ft,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));flame.scale.set(.55,1.05,1);flame.position.set(0,1.95,0);scene.add(flame);
 var halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(THREE,[[0,"rgba(255,190,100,.5)"],[1,"rgba(255,150,60,0)"]]),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));halo.scale.set(4.2,4.2,1);halo.position.set(0,1.95,0);scene.add(halo);
 /* orbiting baubles */
 var bauble=[];var bm=[new THREE.MeshStandardMaterial({color:0xc2182b,roughness:.2,metalness:.85}),gold];
 for(var i=0;i<6;i++){var m=new THREE.Mesh(new THREE.SphereGeometry(.17+.05*(i%2),24,18),bm[i%2]);m.userData={a:i/6*6.283,r:1.9+(i%3)*.28,y:-.4+(i%3)*.7,s:.25+.05*i};scene.add(m);bauble.push(m)}
 /* gold dust */
 var N=small?50:110,pos=new Float32Array(N*3),vel=[];for(var k=0;k<N;k++){pos[k*3]=(Math.random()-.5)*6;pos[k*3+1]=Math.random()*5-1.5;pos[k*3+2]=(Math.random()-.5)*4;vel.push(.1+Math.random()*.25)}
 var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
 var dust=new THREE.Points(pg,new THREE.PointsMaterial({map:glowTex(THREE,[[0,"rgba(255,240,190,1)"],[1,"rgba(243,213,138,0)"]]),size:.16,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);
 /* interaction */
 var rot=0,vr=0,drag=false,lx=0,auto=1,visible=true;
 var cv=renderer.domElement;
 cv.addEventListener("pointerdown",function(e){drag=true;lx=e.clientX;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)});
 cv.addEventListener("pointermove",function(e){if(!drag)return;vr=(e.clientX-lx)*.012;rot+=vr;lx=e.clientX});
 function up(){drag=false}
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 function size(){var w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w<600?9.4:7.4;cam.updateProjectionMatrix()}
 size();addEventListener("resize",size);
 new IntersectionObserver(function(es){visible=es[0].isIntersecting}).observe(stage);
 var t0=performance.now(),lastS=scrollY;
 function loop(now){requestAnimationFrame(loop);if(!visible||document.hidden)return;
  var t=(now-t0)/1000;
  if(!drag){vr*=.95;rot+=vr+.006}
  G.rotation.y=rot+scrollY*.0012;G.position.y=Math.sin(t*.9)*.06;
  var f=.9+Math.sin(t*13)*.05+Math.sin(t*7.3)*.06+Math.random()*.04;
  flame.scale.set(.5*f*(1+Math.sin(t*5)*.06),1.05*f,1);flame.material.rotation=Math.sin(t*3.1)*.05;
  halo.material.opacity=.75+Math.sin(t*9)*.1;fl.intensity=3+Math.sin(t*11)*.5+Math.random()*.3;
  fl.position.x=Math.sin(t*4)*.04;
  bauble.forEach(function(b,i){var u=b.userData,a=u.a+t*u.s;b.position.set(Math.cos(a)*u.r,u.y+Math.sin(t*1.2+i)*.18,Math.sin(a)*u.r*.55)});
  var p=pg.attributes.position.array;for(var k=0;k<N;k++){p[k*3+1]+=vel[k]*.012;p[k*3]+=Math.sin(t+k)*.0015;if(p[k*3+1]>3.8)p[k*3+1]=-1.6}pg.attributes.position.needsUpdate=true;
  renderer.render(scene,cam)}
 requestAnimationFrame(loop)}
setInterval(mount,600);
})();

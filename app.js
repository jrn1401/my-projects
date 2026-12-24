"use strict";
var $=function(s){return document.querySelector(s)}, ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(tag,attr,kinder){var e=document.createElement(tag);for(var k in attr||{}){if(k==="text")e.textContent=attr[k];else e.setAttribute(k,attr[k])}(kinder||[]).forEach(function(c){e.appendChild(c)});return e}
function farbe(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
function datum(s){return new Date(s+"T12:00:00").toLocaleDateString("de-DE",{day:"numeric",month:"short",year:"numeric"})}
function leinwand(c){var r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}var x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);return{x:x,w:r.width,h:r.height}}
function flaeche(x,p,f){x.fillStyle=f;x.strokeStyle=f;x.lineWidth=.6;x.beginPath();p.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath();x.fill();x.stroke()}

/* 1401 aus Würfeln */
(function(){
  var c=$("#wuerfel"),Z={"1":["010","110","010","010","111"],"4":["101","101","111","001","001"],"0":["111","101","101","101","111"]},W=[],spalte=0;
  "1401".split("").forEach(function(z){Z[z].forEach(function(reihe,y){reihe.split("").forEach(function(v,x){if(v==="1")W.push({zx:spalte+x,zy:y})})});spalte+=4});
  var breite=spalte-1;
  W.forEach(function(w){w.zx-=(breite-1)/2;w.zy-=2;w.x=w.zx;w.y=w.zy;w.z=0;w.vx=w.vy=w.vz=0;if(!ruhig){w.x+=(Math.random()-.5)*14;w.y+=(Math.random()-.5)*10;w.z=Math.random()*10}});
  var zeiger=null,kipp={x:-.38,y:.34},ziel={x:-.38,y:.34},sichtbar=true,laeuft=false;
  function bild(){
    laeuft=false;var L=leinwand(c),x=L.x,g=Math.min(L.w/(breite+2.2),L.h/8),cx=L.w/2,cy=L.h/2,f=[farbe("--c-oben"),farbe("--c-vorne"),farbe("--c-seite")];
    kipp.x+=(ziel.x-kipp.x)*.08;kipp.y+=(ziel.y-kipp.y)*.08;
    var sa=Math.sin(kipp.y),ca=Math.cos(kipp.y),sb=Math.sin(kipp.x),cb=Math.cos(kipp.x),unruhe=Math.abs(ziel.x-kipp.x)+Math.abs(ziel.y-kipp.y);
    function p(px,py,pz){var X=px*ca+pz*sa,Z=-px*sa+pz*ca,Y=py*cb-Z*sb,T=py*sb+Z*cb,s=30/(30-T);return[cx+X*g*s,cy+Y*g*s,T]}
    W.forEach(function(w){
      var zz=0;if(zeiger){var q=p(w.zx,w.zy,0),d=Math.hypot(q[0]-zeiger[0],q[1]-zeiger[1])/g;if(d<2.4)zz=(2.4-d)*1.1}
      w.vx+=(w.zx-w.x)*.03;w.vy+=(w.zy-w.y)*.03;w.vz+=(zz-w.z)*.05;w.vx*=.86;w.vy*=.86;w.vz*=.84;w.x+=w.vx;w.y+=w.vy;w.z+=w.vz;
      unruhe+=Math.abs(w.vx)+Math.abs(w.vy)+Math.abs(w.vz);w.tiefe=p(w.x,w.y,w.z)[2]});
    W.slice().sort(function(a,b){return a.tiefe-b.tiefe}).forEach(function(w){
      var h=.43,E=[];[-h,h].forEach(function(dz){[[-h,-h],[h,-h],[h,h],[-h,h]].forEach(function(e){E.push(p(w.x+e[0],w.y+e[1],w.z+dz))})});
      if(sb<0)flaeche(x,[E[0],E[1],E[5],E[4]],f[0]);else flaeche(x,[E[3],E[2],E[6],E[7]],f[2]);
      if(sa<0)flaeche(x,[E[1],E[2],E[6],E[5]],f[2]);else flaeche(x,[E[0],E[3],E[7],E[4]],f[2]);
      flaeche(x,[E[4],E[5],E[6],E[7]],f[1])});
    if(unruhe>.004)los();
  }
  function los(){if(!laeuft&&sichtbar){laeuft=true;requestAnimationFrame(bild)}}
  function ort(e){var r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
  c.addEventListener("pointermove",function(e){if(ruhig)return;zeiger=ort(e);ziel.y=.34+(zeiger[0]/c.clientWidth-.5)*-.8;ziel.x=-.38+(zeiger[1]/c.clientHeight-.5)*.4;los()});
  c.addEventListener("pointerleave",function(){zeiger=null;ziel.x=-.38;ziel.y=.34;los()});
  c.addEventListener("click",function(e){if(ruhig)return;var o=ort(e),g=Math.min(c.clientWidth/(breite+2.2),c.clientHeight/8);W.forEach(function(w){var dx=c.clientWidth/2+w.x*g-o[0],dy=c.clientHeight/2+w.y*g-o[1],d=Math.hypot(dx,dy)/g+.6;w.vx+=dx/g/d*.9;w.vy+=dy/g/d*.9;w.vz+=2/d});los()});
  new IntersectionObserver(function(e){sichtbar=e[0].isIntersecting;los()}).observe(c);
  addEventListener("resize",los);matchMedia("(prefers-color-scheme: light)").addEventListener("change",los);
  new MutationObserver(los).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});los();
})();

if(!ruhig){var woerter=["Apps","Events","Geräte"],wi=0;setInterval(function(){var s=$("#wort");s.animate([{opacity:1},{opacity:0,transform:"translateY(-10px)"}],200).onfinish=function(){s.textContent=woerter[++wi%3];s.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1}],250)}},2600)}

/* Projekte */
function knoepfe(box,namen,wahl){namen.forEach(function(n,i){var b=el("button",{type:"button",text:n,"aria-pressed":String(i===0)});b.onclick=function(){[].forEach.call(box.children,function(k){k.setAttribute("aria-pressed",String(k===b))});wahl(n)};box.appendChild(b)})}
function karte(p){
  var innen=el("div",{class:"in"},[el("span",{class:"status "+p.status,text:p.statusText}),el("h3",{text:p.name}),el("p",{text:p.text})]);
  var mehr=el("details",{},[el("summary",{text:"Wofür und wie"}),el("p",{text:"Wofür: "+p.wofuer})]);
  if(p.nutzung)mehr.appendChild(el("p",{text:"Nutzung: "+p.nutzung}));
  mehr.appendChild(el("p",{text:"Wie: "+p.wie}));
  var fakten=[];if(p.seit)fakten.push("Seit "+datum(p.seit));if(p.commits)fakten.push(p.commits+" Commits");
  if(fakten.length)mehr.appendChild(el("p",{class:"klein",text:fakten.join(" · ")}));
  innen.appendChild(el("ul",{class:"tools"},p.tools.map(function(t){return el("li",{text:t})})));innen.appendChild(mehr);
  if(p.links.length)innen.appendChild(el("div",{class:"links"},p.links.map(function(l){return el("a",{href:l[1],text:l[0]+" →",target:"_blank",rel:"noopener"})})));
  var a=el("article",{class:"karte"});if(p.bild)a.appendChild(el("img",{class:"bild",src:p.bild,alt:"Bild zu "+p.name,loading:"lazy"}));a.appendChild(innen);return a}
function liste(art){var l=$("#liste");l.textContent="";SITE.projekte.filter(function(p){return art==="Alle"||p.art===art}).forEach(function(p){l.appendChild(karte(p))})}
knoepfe($("#filter"),["Alle"].concat(SITE.projekte.map(function(p){return p.art}).filter(function(a,i,x){return x.indexOf(a)===i})),liste);liste("Alle");

/* Zahlen */
var mit=SITE.projekte.filter(function(p){return p.commits});
function summe(k){return mit.reduce(function(s,p){return s+(p[k]||0)},0)}
[[SITE.projekte.length,"Projekte"],[summe("commits"),"Commits"],[summe("prs"),"Pull Requests"]].forEach(function(k){$("#kacheln").appendChild(el("div",{},[el("b",{text:k[0]}),el("span",{text:k[1]})]))});
function balken(modus){var k=modus==="Commits"?"commits":"prs",je=k==="commits"?10:5,b=$("#balken");b.textContent="";
  mit.slice().sort(function(a,c){return (c[k]||0)-(a[k]||0)}).forEach(function(p){var s=el("div",{class:"stapel","aria-hidden":"true"});for(var i=0;i<(p[k]?Math.max(1,Math.round(p[k]/je)):0);i++){var q=el("i");q.style.animationDelay=i*12+"ms";s.appendChild(q)}
    b.appendChild(el("div",{class:"zeile"},[el("span",{text:p.name}),s,el("span",{class:"r",text:p[k]||0})]))});
  b.appendChild(el("p",{class:"klein",text:"Ein Würfel sind etwa "+je+" "+modus+"."}))}
knoepfe($("#modus"),["Commits","Pull Requests"],balken);balken("Commits");
(function(){var heute=new Date(SITE.stand.split(".").reverse().join("-")+"T12:00:00"),von=new Date(SITE.githubSeit+"T12:00:00");
  SITE.projekte.filter(function(p){return p.seit}).sort(function(a,b){return a.seit<b.seit?-1:1}).forEach(function(p){var t=new Date(p.seit+"T12:00:00"),tage=Math.round((heute-t)/864e5),i=el("i");i.style.left=Math.min(97,(t-von)/(heute-von)*100)+"%";
    $("#zeit").appendChild(el("div",{class:"zeile",title:"Seit "+datum(p.seit)},[el("span",{text:p.name}),el("div",{class:"spur"},[i]),el("span",{class:"r",text:tage+" T."})]))});
  $("#stand").textContent="Auf GitHub seit "+datum(SITE.githubSeit)+". Zahlen vom "+SITE.stand+"."})();

/* So baue ich */
SITE.schritte.forEach(function(s,i){var b=el("button",{type:"button","aria-pressed":String(!i)},[el("b",{text:i+1}),document.createTextNode(s[0])]);b.onclick=function(){[].forEach.call($("#schritte").children,function(k){k.setAttribute("aria-pressed",String(k===b))});$("#schritt-text").textContent=s[1]};$("#schritte").appendChild(b)});$("#schritt-text").textContent=SITE.schritte[0][1];
SITE.kontakt.forEach(function(k){$("#kontakt").appendChild(el("a",{href:k[1],text:k[0],target:"_blank",rel:"noopener"}))});

/* Würfel-Baukasten */
(function(){
  var c=$("#bau"),N=6,H=5,feld=[],felder=[];
  function neu(f){feld=[];for(var i=0;i<N*N;i++)feld.push(f(i%N,Math.floor(i/N)))}
  neu(function(x,y){return (x===1&&y<5)||(y===4&&x<3)||(x===0&&y===1)?(x===1&&y===0?3:1):0});
  try{var alt=JSON.parse(localStorage.getItem("bau"));if(alt&&alt.length===N*N)feld=alt}catch(e){}
  function zeichne(){var L=leinwand(c),x=L.x,a=L.w/(N*2+.4),b=a/2,hh=a*.8,x0=L.w/2,y0=L.h-N*a-4,boden=farbe("--boden"),linie=farbe("--linie"),f=[farbe("--c-oben"),farbe("--c-vorne"),farbe("--c-seite")];felder=[];
    for(var s=0;s<2*N-1;s++)for(var i=0;i<N;i++){var j=s-i;if(j<0||j>=N)continue;var px=x0+(i-j)*a,py=y0+(i+j)*b,h=feld[j*N+i];
      var raute=[[px,py],[px+a,py+b],[px,py+a],[px-a,py+b]];flaeche(x,raute,boden);x.strokeStyle=linie;x.stroke();
      for(var k=0;k<h;k++){var t=py-(k+1)*hh;flaeche(x,[[px-a,t+b],[px,t+a],[px,t+a+hh],[px-a,t+b+hh]],f[1]);flaeche(x,[[px+a,t+b],[px,t+a],[px,t+a+hh],[px+a,t+b+hh]],f[2]);flaeche(x,[[px,t],[px+a,t+b],[px,t+a],[px-a,t+b]],f[0]);x.strokeStyle=f[2];x.beginPath();x.moveTo(px-a,t+b);x.lineTo(px,t+a);x.lineTo(px+a,t+b);x.stroke()}
      felder.push({i:j*N+i,px:px,oben:py-h*hh,unten:py,a:a,b:b})}}
  function merk(){try{localStorage.setItem("bau",JSON.stringify(feld))}catch(e){}zeichne()}
  c.addEventListener("click",function(e){var r=c.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
    for(var n=felder.length-1;n>=0;n--){var q=felder[n],dx=Math.abs(mx-q.px)/q.a;if(dx>1)continue;var rand=(1-dx)*q.b;if(my>=q.oben+q.b-rand&&my<=q.unten+q.b+rand){feld[q.i]=(feld[q.i]+1)%(H+1);merk();return}}});
  $("#zufall").onclick=function(){neu(function(){return Math.random()<.45?0:1+Math.floor(Math.random()*4)});merk()};
  $("#leer").onclick=function(){neu(function(){return 0});merk()};
  addEventListener("resize",zeichne);matchMedia("(prefers-color-scheme: light)").addEventListener("change",zeichne);
  new MutationObserver(zeichne).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  if(document.fonts)document.fonts.ready.then(zeichne);zeichne();
})();

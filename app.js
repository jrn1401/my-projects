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

document.documentElement.classList.add("js");
var projekt={};SITE.projekte.forEach(function(p){projekt[p.id]=p});
function beim(e,fn,anteil){if(!window.IntersectionObserver){fn();return}var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){o.disconnect();fn()}},{threshold:anteil||0,rootMargin:"0px 0px -8% 0px"});o.observe(e)}
function zeigen(e){beim(e,function(){e.classList.add("da")})}
function zaehl(b,ziel){if(ruhig){b.textContent=ziel;return}b.textContent="0";beim(b,function(){var t0=performance.now();(function s(t){var f=Math.min(1,(t-t0)/1400);b.textContent=Math.round(ziel*(1-Math.pow(1-f,3)));if(f<1)requestAnimationFrame(s)})(t0)})}
function summe(o){return Object.keys(o).reduce(function(s,k){return s+o[k]},0)}
function kacheln(box,werte){werte.forEach(function(k){var b=el("b",{text:""});box.appendChild(el("div",{},[b,el("span",{text:k[1]})]));zaehl(b,k[0])})}
var tage=Object.keys(ZAHLEN.tage);
kacheln($("#kurz"),[[SITE.projekte.length,"Projekte und Bausteine"],[summe(ZAHLEN.commits),"Commits"],[summe(ZAHLEN.prs),"gemergte Pull Requests"],[tage.length,"Tage mit neuem Code"]]);
kacheln($("#kacheln"),[[summe(ZAHLEN.commits),"Commits"],[summe(ZAHLEN.prs),"gemergte Pull Requests"],[tage.length,"Tage mit neuem Code"],[Math.max.apply(null,tage.map(function(t){return ZAHLEN.tage[t]})),"Commits am stärksten Tag"],[ZAHLEN.sprachen.length-1,"große Sprachen"],[ZAHLEN.testdateien,"Testdateien in Nexus"],[ZAHLEN.katalog,"Einträge im Skill-Katalog"],[SITE.projekte.filter(function(p){return p.status==="live"}).length,"Sachen, die laufen"]]);

(function(){var b=$("#band");for(var r=0;r<(ruhig?1:2);r++)SITE.werkzeuge.forEach(function(w){var s=el("span",{text:w});if(r)s.setAttribute("aria-hidden","true");b.appendChild(s)})})();

/* Medien */
function medium(p,alt){if(p.video){var v=el("video",{src:p.video,poster:p.poster,muted:"",loop:"",playsinline:"",preload:"none"});v.muted=true;if(ruhig)v.controls=true;else new IntersectionObserver(function(x){if(x[0].isIntersecting)v.play().catch(function(){v.controls=true});else v.pause()}).observe(v);v.setAttribute("aria-label",alt);return v}
  if(p.bild){var i=el("img",{src:p.bild,alt:alt,loading:"lazy"});if(/-dark\.webp$/.test(p.bild)){return el("picture",{},[el("source",{media:"(prefers-color-scheme: light)",srcset:p.bild.replace("-dark","-light")}),i])}return i}return null}
function link(l){return el("a",{href:l[1],text:l[0]+" →",target:"_blank",rel:"noopener"})}
function fakten(p){var d=el("dl");[["Das Problem",p.problem],["Wofür ich es nutze",p.wofuer],["Nutzung",p.nutzung],["So ist es gebaut",p.wie],["Schon fertig",p.fertig],["Als Nächstes",p.weiter],["Beispiel",p.beispiel]].forEach(function(f){if(!f[1])return;d.appendChild(el("dt",{text:f[0]}));d.appendChild(Array.isArray(f[1])?el("dd",{},[el("ul",{},f[1].map(function(x){return el("li",{text:x})}))]):el("dd",{text:f[1]}))});return d}
function tools(p){return el("ul",{class:"tools"},p.tools.map(function(t){return el("li",{text:t})}))}
function status(p){return el("span",{class:"status "+p.status,text:p.statusText})}

/* Highlights */
SITE.projekte.filter(function(p){return p.top}).forEach(function(p){
  var rechts=el("div",{},[status(p),el("h3",{text:p.name}),el("p",{class:"gross",text:p.text}),el("p",{text:p.problem+" "+p.wofuer}),tools(p),el("div",{class:"links"},p.links.map(link))]);
  var m=medium(p,"Bild zu "+p.name)||el("img",{src:"bilder/banner.webp",alt:""});
  if(p.id==="display")m=el("img",{src:"medien/display.webp",alt:"Entwurf des Status-Displays",loading:"lazy"});
  var s=el("article",{class:"spot","data-zeig":""},[el("div",{class:"medium"},[m]),rechts]);$("#spot").appendChild(s)});

/* Nexus-Bausteine */
(function(){var ids=["nexus","vault","draw","bau","werbung","qr","auto","netz"],box=$("#bausteine"),aus=$("#baustein");
  function wahl(id){var p=projekt[id];[].forEach.call(box.children,function(k){k.setAttribute("aria-pressed",String(k.dataset.id===id))});aus.textContent="";
    var links=el("div",{},[status(p),el("h3",{text:p.id==="nexus"?"Der Chat":p.name}),el("p",{text:p.text}),el("p",{text:p.wofuer}),el("p",{class:"klein",text:"Beispiel: "+p.beispiel})]);
    var m=medium(p,"Bild zu "+p.name);if(p.id==="werbung")m=el("div",{},["cafe","dj","verein","portfolio"].map(function(v){return el("img",{src:"medien/vorlage-"+v+".webp",alt:"Vorlage "+v,style:"width:50%;display:inline-block"})}));
    if(p.id==="netz"||p.id==="qr")m=el("img",{src:p.id==="qr"?"medien/projekt.webp":"medien/tablet.webp",alt:"Bild aus Nexus"});
    aus.appendChild(links);if(m)aus.appendChild(el("div",{class:"medium"},[m]));aus.style.animation="none";void aus.offsetWidth;aus.style.animation=""}
  ids.forEach(function(id){var b=el("button",{type:"button","data-id":id,text:id==="nexus"?"Chat":projekt[id].name.replace("Automatisierungen","Automati\u00adsierungen")});b.onclick=function(){wahl(id)};box.appendChild(b)});wahl("nexus")})();

/* KI-Staffel */
(function(){var lauf=0,kis=[].slice.call(document.querySelectorAll(".ki")),v=$(".tresor"),txt=$("#staffeltext"),stand=$("#vaultstand");
  var S=[[0,100,"Claude baut die Startseite …","leer"],[-1,0,"Limit voll. Der Stand liegt im Vault.","Startseite fertig"],[1,100,"ChatGPT liest den Vault und macht die Kontaktseite.","Startseite fertig"],[-1,0,"Auch das kommt in den Vault.","2 Seiten fertig"],[2,100,"Mein PC übernimmt den Feinschliff.","2 Seiten fertig"],[-1,0,"Fertig. Niemand hat bei null angefangen.","Website fertig"]];
  $("#staffel").onclick=function(){var n=++lauf,i=0;kis.forEach(function(k){k.querySelector("i").style.setProperty("--v","0%")});(function weiter(){if(n!==lauf||i>=S.length)return;var s=S[i++];kis.forEach(function(k,j){k.classList.toggle("an",j===s[0])});v.classList.toggle("an",s[0]<0);if(s[0]>=0)kis[s[0]].querySelector("i").style.setProperty("--v",s[1]+"%");txt.textContent=s[2];stand.textContent=s[3];setTimeout(weiter,1500)})()}})();

/* KI im Alltag */
(function(){var box=$("#ki-wahl"),aus=$("#ki-text");
  function wahl(n){var k=SITE.ki.filter(function(x){return x.name===n})[0];aus.textContent="";
    aus.appendChild(el("div",{},[el("p",{class:"merksatz",text:k.satz}),el("ul",{class:"tools"},k.kis.map(function(t){return el("li",{text:t})}))]));
    aus.appendChild(el("ul",{class:"jetzt"},k.beispiele.map(function(b){return el("li",{text:b})})));aus.style.animation="none";void aus.offsetWidth;aus.style.animation=""}
  knoepfe(box,SITE.ki.map(function(k){return k.name}),wahl);wahl(SITE.ki[0].name)})();

/* Alle Projekte */
function knoepfe(box,namen,wahl){namen.forEach(function(n,i){var b=el("button",{type:"button",text:n,"aria-pressed":String(i===0)});b.onclick=function(){[].forEach.call(box.children,function(k){k.setAttribute("aria-pressed",String(k===b))});wahl(n)};box.appendChild(b)})}
function einmal(a){return a.filter(function(x,i){return a.indexOf(x)===i})}
function karte(p){var a=el("article",{class:"karte"+(p.top?" top":"")});
  var m=medium(p,"Bild zu "+p.name);if(m){if(m.tagName==="IMG")m.className="bild";else if(m.tagName==="PICTURE")m.lastChild.className="bild";a.appendChild(m)}
  else{var k=el("div",{class:"wuerfelkopf","aria-hidden":"true"});for(var i=0;i<3+p.name.length%5;i++)k.appendChild(el("i"));a.appendChild(k)}
  var kopf=[status(p)];if(p.teil)kopf.push(el("span",{class:"teil",text:"Teil von "+p.teil}));
  var innen=el("div",{class:"in"},kopf.concat([el("h3",{text:p.name}),el("p",{text:p.text}),tools(p),el("details",{},[el("summary",{text:"Mehr dazu"}),fakten(p),el("p",{class:"klein",text:"Seit "+p.seit})])]));
  if(p.links.length)innen.appendChild(el("div",{class:"links"},p.links.map(link)));a.appendChild(innen);return a}
(function(){var art="Alle",st="Jeder Status",namen={live:"Läuft",bald:"Kommt bald",arbeit:"In Arbeit",idee:"Entwurf"};
  function liste(){var l=$("#liste");l.textContent="";var x=SITE.projekte.filter(function(p){return(art==="Alle"||p.art===art)&&(st==="Jeder Status"||namen[p.status]===st)});x.forEach(function(p){l.appendChild(karte(p))});$("#anzahl").textContent=x.length?x.length+" angezeigt":"Dazu gibt es noch nichts."}
  knoepfe($("#filter-art"),["Alle"].concat(einmal(SITE.projekte.map(function(p){return p.art}))),function(n){art=n;liste()});
  knoepfe($("#filter-status"),["Jeder Status","Läuft","Kommt bald","In Arbeit","Entwurf"],function(n){st=n;liste()});liste()})();

/* Kalender, Kurve, Sprachen, Balken */
function tag(s){return new Date(s+"T12:00:00")}
function iso(d){return d.toISOString().slice(0,10)}
(function(){var k=$("#kalender"),von=tag(ZAHLEN.von),bis=tag(ZAHLEN.bis);for(var i=0;i<(von.getDay()+6)%7;i++)k.appendChild(el("span"));
  var punkte=[],sum=0;
  for(var d=new Date(von);d<=bis;d.setDate(d.getDate()+1)){(function(s){var n=ZAHLEN.tage[s]||0;sum+=n;punkte.push(sum);var t=tag(s).toLocaleDateString("de-DE",{day:"numeric",month:"long"})+": "+(n?n+" Commits":"Pause");
    var b=el("button",{type:"button",class:"l"+(!n?0:n<8?1:n<25?2:n<60?3:4),"aria-label":t,title:t});b.onclick=function(){[].forEach.call(k.querySelectorAll("button"),function(x){x.setAttribute("aria-pressed",String(x===b))});$("#tagtext").textContent=t};k.appendChild(b)})(iso(d))}
  $("#tagtext").textContent="Die letzten zwei Tage vor Heiligabend waren die wildesten.";
  var svg=$("#kurve"),NS="http://www.w3.org/2000/svg";function s(t,a,txt){var e=document.createElementNS(NS,t);for(var x in a)e.setAttribute(x,a[x]);if(txt)e.textContent=txt;svg.appendChild(e);return e}
  var max=punkte[punkte.length-1],pfad=punkte.map(function(v,i){return(i?"L":"M")+(i/(punkte.length-1)*600).toFixed(1)+" "+(190-v/max*175).toFixed(1)}).join(" ");
  s("path",{d:pfad+" L600 190 L0 190Z",fill:"var(--gold)",opacity:".12"});s("path",{d:pfad,class:"linie",pathLength:"1"});s("text",{x:0,y:212},"26. Okt.");s("text",{x:600,y:212,"text-anchor":"end"},"24. Dez.");s("text",{x:600,y:6,"text-anchor":"end"},max+" Commits");beim(svg,function(){svg.classList.add("da")},.3)})();
(function(){var farben=["#e2a65b","#f6cd8c","#9a6a2f","#c98a3c","#7d7d86","#b9b9c0","#55555c","#d9b98a"],box=$("#sprachen");
  ZAHLEN.sprachen.forEach(function(s,i){var b=el("button",{type:"button","aria-label":s[0]+" "+s[1]+" Prozent"});b.style.flex=s[1];b.style.background=farben[i%8];b.onclick=function(){[].forEach.call(box.children,function(x){x.setAttribute("aria-pressed",String(x===b))});$("#sprachtext").textContent=s[0]+": "+String(s[1]).replace(".",",")+" % des Codes"};box.appendChild(b)});box.firstChild.click()})();
function balken(modus){var o=modus==="Commits"?ZAHLEN.commits:ZAHLEN.prs,je=modus==="Commits"?10:5,b=$("#balken");b.textContent="";
  Object.keys(o).sort(function(a,c){return o[c]-o[a]}).forEach(function(n){var s=el("div",{class:"stapel","aria-hidden":"true"});for(var i=0;i<Math.max(1,Math.round(o[n]/je));i++){var q=el("i");q.style.animationDelay=i*14+"ms";s.appendChild(q)}b.appendChild(el("div",{class:"zeile"},[el("span",{text:n}),s,el("span",{class:"r",text:o[n]})]))});
  b.appendChild(el("p",{class:"klein",text:"Ein Würfel sind etwa "+je+" "+modus+"."}))}
knoepfe($("#modus"),["Commits","Pull Requests"],balken);balken("Commits");$("#stand").textContent="Gezählt am "+ZAHLEN.stand+". Vieles davon entsteht zusammen mit KI.";

/* Zeitleiste, Schritte, Kontakt, Scrollen */
SITE.meilensteine.forEach(function(m){$("#zeit").appendChild(el("li",{"data-zeig":"",class:m[3]?"kommt":""},[el("time",{text:m[0]}),el("b",{text:m[1]}),document.createTextNode(m[2])]))});
SITE.schritte.forEach(function(s,i){var b=el("button",{type:"button","aria-pressed":String(!i)},[el("b",{text:i+1}),document.createTextNode(s[0])]);b.onclick=function(){[].forEach.call($("#schritte").children,function(k){k.setAttribute("aria-pressed",String(k===b))});$("#schritt-text").textContent=s[1]};$("#schritte").appendChild(b)});$("#schritt-text").textContent=SITE.schritte[0][1];
SITE.kontakt.forEach(function(k){$("#kontakt").appendChild(el("a",{href:k[1],text:k[0],target:"_blank",rel:"noopener"}))});
document.querySelectorAll("[data-zeig]").forEach(zeigen);
(function(){var links=[].slice.call(document.querySelectorAll("#menu a")),menu=$("#menu"),alt;
  function s(){var h=document.documentElement,max=h.scrollHeight-innerHeight;$("#fortschritt").style.transform="scaleX("+(max?scrollY/max:0)+")";
    var z=$("#zeit"),r=z.getBoundingClientRect();z.style.setProperty("--lauf",Math.max(0,Math.min(100,(innerHeight*.7-r.top)/r.height*100))+"%");
    var hier=null;links.forEach(function(a){if($(a.getAttribute("href")).getBoundingClientRect().top<innerHeight*.4)hier=a});
    if(hier!==alt){links.forEach(function(a){a.classList.toggle("hier",a===hier)});if(hier)menu.scrollTo({left:hier.offsetLeft-menu.offsetLeft-40,behavior:ruhig?"auto":"smooth"});alt=hier}}
  addEventListener("scroll",s,{passive:true});s()})();

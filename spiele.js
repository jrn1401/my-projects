"use strict";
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

/* 3D-Gehäuse aus den STL-Dateien */
(function(){
  var c=$("#stl"),modelle={},teil="1_front",ry=-.5,rx=.55,zieh=null,offen=false,sichtbar=false,selbst=!ruhig,warte=false;
  function lies(buf){var v=new DataView(buf),n=v.getUint32(80,true),t=[],mi=[1e9,1e9,1e9],ma=[-1e9,-1e9,-1e9];
    if(84+n*50!==buf.byteLength){var z=new TextDecoder().decode(buf).match(/vertex\s+\S+\s+\S+\s+\S+/g)||[];for(var a=0;a<z.length;a+=3)t.push([0,1,2].map(function(j){return z[a+j].split(/\s+/).slice(1).map(Number)}))}
    else for(var i=0;i<n;i++){var o=84+i*50+12,d=[];for(var k=0;k<3;k++)d.push([v.getFloat32(o+k*12,true),v.getFloat32(o+k*12+4,true),v.getFloat32(o+k*12+8,true)]);t.push(d)}
    t.forEach(function(d){d.forEach(function(p){for(var j=0;j<3;j++){mi[j]=Math.min(mi[j],p[j]);ma[j]=Math.max(ma[j],p[j])}})});
    var m=mi.map(function(a,j){return(a+ma[j])/2}),g=Math.max(ma[0]-mi[0],ma[1]-mi[1],ma[2]-mi[2]);
    return t.map(function(d){return d.map(function(p){return[(p[0]-m[0])/g,(p[1]-m[1])/g,(p[2]-m[2])/g]})})}
  function zeichne(){var t=modelle[teil];if(!t)return;var L=leinwand(c),x=L.x,s=Math.min(L.w*.9,L.h*1.15),cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
    var liste=t.map(function(d){var q=d.map(function(p){var X=p[0]*cy-p[1]*sy,Y=p[0]*sy+p[1]*cy,Z=p[2];return[X,Y*cx-Z*sx,Y*sx+Z*cx]});var a=q[0],b=q[1],e=q[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=e[0]-a[0],vy=e[1]-a[1],vz=e[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1;return{q:q,z:(a[2]+b[2]+e[2])/3,n:nz/l,h:(nx*-.4+ny*-.5+nz*.77)/l}}).filter(function(f){return f.n>0}).sort(function(a,b){return a.z-b.z});
    liste.forEach(function(f){var h=Math.max(0,f.h),col="rgb("+Math.round(80+150*h)+","+Math.round(56+115*h)+","+Math.round(32+62*h)+")";flaeche(x,f.q.map(function(p){return[L.w/2+p[0]*s,L.h/2-p[1]*s]}),col)})}
  function neu(){if(warte)return;warte=true;requestAnimationFrame(function(){warte=false;zeichne()})}
  function lade(n){teil=n;if(modelle[n]){neu();return}fetch("medien/"+n+".stl").then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){modelle[n]=lies(b);neu()}).catch(function(){var L=leinwand(c);L.x.fillStyle=farbe("--leise");L.x.font="14px system-ui";L.x.fillText("Modell konnte nicht geladen werden.",10,30)})}
  var letzte=0;function drehen(t){if(!sichtbar||!selbst)return;if(t-letzte>50){letzte=t;ry+=.025;zeichne()}requestAnimationFrame(drehen)}
  c.addEventListener("pointerdown",function(e){zieh=[e.clientX,e.clientY];selbst=false;c.setPointerCapture(e.pointerId)});
  c.addEventListener("pointermove",function(e){if(!zieh)return;ry+=(e.clientX-zieh[0])*.012;rx+=(e.clientY-zieh[1])*.012;zieh=[e.clientX,e.clientY];neu()});
  c.addEventListener("pointerup",function(){zieh=null});c.addEventListener("pointercancel",function(){zieh=null});
  c.addEventListener("keydown",function(e){var k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];if(!k)return;e.preventDefault();selbst=false;ry+=k[0];rx+=k[1];neu()});
  document.querySelectorAll("[data-teil]").forEach(function(b){b.onclick=function(){lade(b.dataset.teil)}});
  new IntersectionObserver(function(x){sichtbar=x[0].isIntersecting;if(sichtbar){if(!offen){offen=true;lade(teil)}requestAnimationFrame(drehen)}}).observe(c);
  addEventListener("resize",neu);
})();

/* Status-Display */
(function(){var P=[["Website","Arbeitet",42,3,5],["Nexus","Fertig",61,8,8],["Display","Wartet auf mich",17,1,4]],i=0;
  function z(){var p=P[i];$("#d-projekt").textContent="Projekt: "+p[0];$("#d-status").textContent="● "+p[1];$("#d-zahl").textContent=p[2]+" %";$("#d-balken").style.width=p[3]/p[4]*100+"%";$("#d-schritt").textContent="Schritt "+p[3]+" von "+p[4]}
  document.querySelectorAll("[data-d]").forEach(function(b){b.onclick=function(){var d=+b.dataset.d,s=$(".schirm");if(!d){s.classList.toggle("aus");return}s.classList.remove("aus");i=(i+d+P.length)%P.length;z()}});z()})();

/* Makropad */
(function(){var log=["› Claude wartet …"];[["Freigeben","⏎  Erlaubt. Claude macht weiter."],["Stopp","esc  Angehalten."],["Modus","⇧⇥  Modus gewechselt: Plan"],["Kompakt","/compact  Verlauf zusammengefasst."]].forEach(function(k){var b=el("button",{type:"button",text:k[0]});b.onclick=function(){log.push("› "+k[1]);log=log.slice(-4);$("#term").textContent=log.join("\n")};$("#pad").appendChild(b)})})();

/* Beat-Pad */
(function(){var box=$("#beat"),R=["Kick","Snare","Hi-Hat","Bass"],muster=[],zellen=[],ac=null,takt=0,uhr=null,rausch;
  R.forEach(function(n,r){muster.push([]);zellen.push([]);for(var s=0;s<8;s++)(function(s){var b=el("button",{type:"button","aria-label":n+", Schlag "+(s+1),"aria-pressed":"false"});b.onclick=function(){setz(r,s,!muster[r][s])};box.appendChild(b);zellen[r].push(b)})(s)});
  function setz(r,s,v){muster[r][s]=v;zellen[r][s].setAttribute("aria-pressed",String(v))}
  function grund(f){R.forEach(function(n,r){for(var s=0;s<8;s++)setz(r,s,f(r,s))})}
  grund(function(r,s){return r===0?s%2===0:r===1?s%4===2:r===2?s%2===1:s===3||s===7});
  function ton(r,t){var g=ac.createGain();g.connect(ac.destination);var dauer=[.18,.12,.05,.2][r],laut=[.6,.25,.12,.25][r];g.gain.setValueAtTime(laut,t);g.gain.exponentialRampToValueAtTime(.001,t+dauer);
    if(r===0||r===3){var o=ac.createOscillator();o.type=r?"sawtooth":"sine";o.frequency.setValueAtTime(r?55:140,t);if(!r)o.frequency.exponentialRampToValueAtTime(40,t+dauer);o.connect(g);o.start(t);o.stop(t+dauer)}
    else{var q=ac.createBufferSource(),f=ac.createBiquadFilter();q.buffer=rausch;f.type="highpass";f.frequency.value=r===2?7000:1500;q.connect(f);f.connect(g);q.start(t);q.stop(t+dauer)}}
  function schritt(){var s=takt++%8;zellen.forEach(function(z,r){z.forEach(function(b,i){b.classList.toggle("jetzt",i===s)});if(muster[r][s])ton(r,ac.currentTime)})}
  function stopp(){clearInterval(uhr);uhr=null;$("#play").textContent="Start";zellen.forEach(function(z){z.forEach(function(b){b.classList.remove("jetzt")})})}
  $("#play").onclick=function(){if(uhr){stopp();return}try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();rausch=ac.createBuffer(1,ac.sampleRate/4,ac.sampleRate);var d=rausch.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}ac.resume()}catch(e){return}takt=0;uhr=setInterval(schritt,214);this.textContent="Stopp"};
  $("#beat-neu").onclick=function(){grund(function(r,s){return r===0?s%2===0||Math.random()<.1:Math.random()<.3})};
  document.addEventListener("visibilitychange",function(){if(document.hidden&&uhr)stopp()});
})();

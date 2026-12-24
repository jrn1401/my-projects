// Alles, was auf der Website und im README steht. Neues Projekt = neuer Block in "projekte".
// Zahlen (commits, prs) stammen aus GitHub, Stand siehe "stand". "nutzung" wird nur gezeigt, wenn ausgefüllt.
var SITE = {
  stand: "24.12.2026",
  githubSeit: "2026-10-26",
  projekte: [
    { id:"nexus", name:"JOPML Nexus", art:"Apps", status:"live", statusText:"Live", seit:"2026-11-10", commits:295, prs:146,
      text:"Claude, ChatGPT, Gemini und andere KIs arbeiten am selben Stand weiter.",
      wofuer:"Meine Projekte, Events und Dateien an einem Ort.", nutzung:"",
      wie:"Web-App, die man am Handy installieren kann. Gebaut mit KI, Schritt für Schritt, jede Änderung als Pull Request.",
      tools:["JavaScript","TypeScript","SQL","Supabase","GitHub Pages","Claude Code"],
      bild:"bilder/nexus.webp", links:[["Ansehen","https://jrn1401.github.io/jopml-nexus/start.html"]] },
    { id:"ravenation", name:"Ravenation VOL.001", art:"Events", status:"bald", statusText:"9. Januar 2027", seit:"",
      text:"16+ Techno-Rave in Berlin, Marmorbar.",
      wofuer:"Mein eigenes Event.", nutzung:"",
      wie:"Eigene Seite mit Infos und Beat-Baukasten, Tickets über Eventfrog, Planung in Nexus.",
      tools:["Netlify","Eventfrog","JOPML Nexus"],
      bild:"bilder/ravenation.webp", links:[["Infos & Tickets","https://raveanation.netlify.app/"],["Instagram","https://www.instagram.com/raveanation/"],["TikTok","https://www.tiktok.com/@raveanation"]] },
    { id:"makro", name:"Makro-Launcher", art:"Apps", status:"live", statusText:"Verfügbar", seit:"2026-10-28", commits:19, prs:4,
      text:"Windows-Programm für Makros und Automationen.",
      wofuer:"Wiederkehrende Klicks am PC erledigen.", nutzung:"",
      wie:"Python-Programm mit Installer und automatischen Updates.",
      tools:["Python","Inno Setup","Supabase"],
      links:[["Download","https://jrn1401.github.io/jopml-nexus/#/download"]] },
    { id:"suite", name:"Creator Suite", art:"Apps", status:"arbeit", statusText:"Läuft auf meinem PC", seit:"2026-11-29", commits:164, prs:38,
      text:"Werkzeuge für Video, Audio und KI-Modelle. Wandert gerade in den Nexus-Chat.",
      wofuer:"Inhalte erstellen mit eigenen und fremden KIs.", nutzung:"",
      wie:"Oberfläche in TypeScript, die Arbeit macht mein eigener Rechner.",
      tools:["TypeScript","PowerShell","Python"], links:[] },
    { id:"launcher", name:"Nexus-Launcher", art:"Apps", status:"arbeit", statusText:"Im Test", seit:"2026-12-23", commits:1,
      text:"Verbindet den PC mit Nexus, Dateien landen auf dem eigenen Rechner.",
      wofuer:"Eigener Speicher statt fremder Cloud.", nutzung:"",
      wie:"Komplett neu geschrieben in Rust mit Tauri. Download folgt.",
      tools:["Rust","Tauri"], bild:"bilder/nexus-launcher.webp", links:[] },
    { id:"homelab", name:"Homelab", art:"Geräte", status:"arbeit", statusText:"Im Aufbau", seit:"2026-12-12", commits:2, prs:1,
      text:"Passwörter, Fotos, Suche und Code auf eigenen Geräten.",
      wofuer:"Unabhängig von fremden Diensten werden.", nutzung:"",
      wie:"Ein Baukasten richtet jeden Rechner gleich ein.",
      tools:["Docker","Python","PowerShell","Shell"], links:[] },
    { id:"display", name:"Claude-Status-Display", art:"Geräte", status:"arbeit", statusText:"In Arbeit", seit:"2026-12-13",
      text:"Kleines Display, das zeigt, woran meine KI arbeitet.",
      wofuer:"Fortschritt sehen, ohne aufs Handy zu schauen.", nutzung:"",
      wie:"ESP32 gesteckt statt gelötet, Gehäuse aus dem 3D-Drucker.",
      tools:["ESP32","C++","3D-Druck"], links:[] }
  ],
  schritte: [
    ["Idee","Ich schreibe auf oder zeichne, was mir fehlt."],
    ["Bauen","Ich baue es zusammen mit KI, vor allem Claude Code."],
    ["Testen","Automatische Tests und Ausprobieren am Handy und PC."],
    ["Online","Veröffentlichen, benutzen, weiter verbessern."]
  ],
  kontakt: [["Linktree","https://linktr.ee/jrnwle"],["Instagram","https://instagram.com/jrn.1401"],["TikTok","https://tiktok.com/@jrn1401"],["GitHub","https://github.com/jrn1401"]]
};
if (typeof module !== "undefined") module.exports = SITE;

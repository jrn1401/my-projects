// Schreibt README.md aus data.js:  node tools/readme.js
const fs=require("fs"),path=require("path"),S=require("../data.js");
const punkt={live:"🟢",bald:"🟡",arbeit:"🟠",idee:"⚪"};
let r=`![Jaron 1401: Apps, Events, Geräte](bilder/banner.webp)\n\n# Meine Projekte\n\nIch baue Apps, KI-Werkzeuge, Events und Geräte.\n\n**[Zur Website →](https://jrn1401.github.io/my-projects/)**\n\n| Projekt | Status | Worum es geht |\n|---|---|---|\n`;
for(const p of S.projekte)r+=`| ${p.links[0]?`[${p.name}](${p.links[0][1]})`:p.name} | ${punkt[p.status]} ${p.statusText} | ${p.text} |\n`;
r+=`\n${S.kontakt.map(k=>`[${k[0]}](${k[1]})`).join(" · ")}\n`;
fs.writeFileSync(path.join(__dirname,"..","README.md"),r);

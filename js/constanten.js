// Vaste gegevens van Carom Tracker: kleuren, opmerkingenlijsten, opslagsleutel, niveaus per
// discipline, tafelmaten en mijlpalen. Gewone JavaScript (geen JSX), geladen vóór de JSX-bestanden in
// index.html; alles hier is daardoor overal in de app beschikbaar.

// Laken-kleur per discipline: alle groentinten van de app zijn CSS-variabelen (--c-<hex>, standaard groen in
// css/app.css). zetThema() zet ze om naar blauw (driebanden), grijs (bandstoten) of rood (kader); libre blijft
// groen. Goud, wit en de signaalkleuren ROOD/GRNT blijven overal gelijk. In SVG var() alleen via style={{}}.
const THEMA_KLEUREN=["1a2e1a","22341f","3a5c35","2d4a1e","0d1f0d","1e3a1e","182e14","152015","1a3019","1a2e10",
  "1c3019","2a4a1e","5a7a55","1c2c1c","1c2e18","24401f","132613","1a3a1a","2a3d20","2d4a22",
  "3f8a3a","1d4a1d"]; // laatste twee: het laken in het logo (licht midden, donkere rand)
const G="var(--c-1a2e1a)",GOUD="#c9a84c",GOUDL="#e8c96a",WIT="#f5f0e8",WITD="#e3ded4"; // WITD lichter voor beter contrast (was #d4cfc5)
const KBG="var(--c-22341f)",KBDR="var(--c-3a5c35)",ROOD="#e05555",GRNT="#4caf50";
// Tekstgrootte (Stats > Weergave): vergroot de hele app inclusief knoppen via CSS zoom op .app
const TEKSTGROOTTES=[["normaal","Normaal",1],["groot","Groot",1.15],["extra","Extra groot",1.3]];
function tekstZoom(k){const x=TEKSTGROOTTES.find(function(t){return t[0]===k;});return x?x[2]:1;}
// Tint (graden), verzadiging- en lichtheidsfactor per laken; null = groen zoals de kleuren zelf
function themaVan(discipline){
  if(discipline==="driebanden")return{tint:212,verz:1.35,licht:1.08};       // biljartblauw
  if(discipline==="bandstoten")return{tint:210,verz:0.18,licht:1.05};       // grijs
  if(String(discipline).indexOf("kader")===0)return{tint:356,verz:1.25,licht:1.05}; // rood
  if(discipline==="vierbal")return{tint:272,verz:0.9,licht:1.1};            // paars
  return null;
}
function themaKleur(hex,th){
  if(!th)return"#"+hex;
  const r=parseInt(hex.slice(0,2),16)/255,g=parseInt(hex.slice(2,4),16)/255,b=parseInt(hex.slice(4,6),16)/255;
  const max=Math.max(r,g,b),min=Math.min(r,g,b),l0=(max+min)/2,d=max-min;
  const s0=d===0?0:d/(1-Math.abs(2*l0-1));
  const l=Math.min(1,l0*th.licht),s=Math.min(1,s0*th.verz),h=th.tint/360;
  const q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;
  const kan=function(t){t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
  return"#"+[kan(h+1/3),kan(h),kan(h-1/3)].map(function(x){return("0"+Math.round(x*255).toString(16)).slice(-2);}).join("");
}
function zetThema(discipline){
  if(typeof document==="undefined")return;
  const th=themaVan(discipline),st=document.documentElement.style;
  THEMA_KLEUREN.forEach(function(h){st.setProperty("--c-"+h,themaKleur(h,th));});
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute("content",themaKleur("1a2e1a",th));
}


const GEMIST=[
  {label:"Trekstoot",emoji:"↩️"},{label:"Direct",emoji:"➤"},
  {label:"Bandstoot",emoji:"💢"},{label:"Driebanden",emoji:"🔺"},
  {label:"Achterom",emoji:"🔙"},{label:"Te zacht",emoji:"🐌"},
  {label:"Doorstoot",emoji:"➡️"},{label:"Moeilijk",emoji:"😓"},
  {label:"Onnodige fout",emoji:"😌"},{label:"Verzamelen",emoji:"🔄"},
  {label:"Positioneren",emoji:"📍"},{label:"Slechte positie",emoji:"⚠️"},
  {label:"Klos",emoji:"💥"},{label:"Slechte keuze",emoji:"🤔"},
  {label:"Snijden",emoji:"✂️"},{label:"Amorti",emoji:"🪃"},
  {label:"Massé",emoji:"🌀"},{label:"Piqué",emoji:"🎯"},
  {label:"Dun",emoji:"🪶"},{label:"Acquit",emoji:"🎬"},
  {label:"Los",emoji:"🍃"},
];
const GOED=[
  {label:"Verzamelen",emoji:"🔄"},{label:"Positioneren",emoji:"📍"},
  {label:"Compact gehouden",emoji:"🤏"},{label:"Trekstoot",emoji:"↩️"},
  {label:"Direct",emoji:"➤"},{label:"Driebanden",emoji:"🔺"},
  {label:"Bandstoot",emoji:"💢"},{label:"Snijden",emoji:"✂️"},
  {label:"Dun",emoji:"🪶"},{label:"Amorti",emoji:"🪃"},
  {label:"Massé",emoji:"🌀"},{label:"Piqué",emoji:"🎯"},
  {label:"Doorstoot",emoji:"➡️"},{label:"Acquit",emoji:"🎬"},
  {label:"Los",emoji:"🍃"},
];

// Opmerkingen per spelsoort (14 dec 2026). Libre en vierbal gebruiken GEMIST/GOED hierboven; driebanden, bandstoten en
// kader hebben eigen lijsten met de stoten en fouten van die spelsoort. Opgeslagen labels blijven Nederlands; oude
// labels in bestaande partijen blijven gewoon staan (ze worden alleen niet meer aangeboden).
const OPM_LIJSTEN={
  driebanden:{gemist:[{label:"Rondom",emoji:"🔁"},{label:"Dubbel",emoji:"⏸️"},{label:"Renversé",emoji:"🔃"},{label:"Voorband",emoji:"📐"},{label:"Ticky",emoji:"⚡"},{label:"Trekstoot",emoji:"↩️"},{label:"Doorstoot",emoji:"➡️"},{label:"Tegeneffect",emoji:"↪️"},{label:"Te dik",emoji:"⬛"},{label:"Te dun",emoji:"▫️"},{label:"Te zacht",emoji:"🐌"},{label:"Te hard",emoji:"🔨"},{label:"Klos",emoji:"💥"},{label:"Slechte keuze",emoji:"🤔"},{label:"Moeilijk",emoji:"😓"},{label:"Onnodige fout",emoji:"😌"},{label:"Acquit",emoji:"🎬"},{label:"Los",emoji:"🍃"}],
    goed:[{label:"Rondom",emoji:"🔁"},{label:"Dubbel",emoji:"⏸️"},{label:"Renversé",emoji:"🔃"},{label:"Voorband",emoji:"📐"},{label:"Ticky",emoji:"⚡"},{label:"Trekstoot",emoji:"↩️"},{label:"Doorstoot",emoji:"➡️"},{label:"Tegeneffect",emoji:"↪️"},{label:"Positioneren",emoji:"📍"},{label:"Verdediging",emoji:"🛡️"},{label:"Goed tempo",emoji:"⏱️"},{label:"Acquit",emoji:"🎬"},{label:"Los",emoji:"🍃"}]},
  bandstoten:{gemist:[{label:"Voorband",emoji:"📐"},{label:"Via band",emoji:"↗️"},{label:"Ticky",emoji:"⚡"},{label:"Dubbel",emoji:"⏸️"},{label:"Trekstoot",emoji:"↩️"},{label:"Doorstoot",emoji:"➡️"},{label:"Dun",emoji:"🪶"},{label:"Te dik",emoji:"⬛"},{label:"Geen band",emoji:"🚫"},{label:"Te zacht",emoji:"🐌"},{label:"Te hard",emoji:"🔨"},{label:"Klos",emoji:"💥"},{label:"Verzamelen",emoji:"🔄"},{label:"Positioneren",emoji:"📍"},{label:"Slechte positie",emoji:"⚠️"},{label:"Slechte keuze",emoji:"🤔"},{label:"Moeilijk",emoji:"😓"},{label:"Onnodige fout",emoji:"😌"},{label:"Acquit",emoji:"🎬"},{label:"Los",emoji:"🍃"}],
    goed:[{label:"Verzamelen",emoji:"🔄"},{label:"Positioneren",emoji:"📍"},{label:"Compact gehouden",emoji:"🤏"},{label:"Voorband",emoji:"📐"},{label:"Via band",emoji:"↗️"},{label:"Ticky",emoji:"⚡"},{label:"Dubbel",emoji:"⏸️"},{label:"Trekstoot",emoji:"↩️"},{label:"Doorstoot",emoji:"➡️"},{label:"Dun",emoji:"🪶"},{label:"Acquit",emoji:"🎬"},{label:"Los",emoji:"🍃"}]},
  kader:{gemist:[{label:"Trekstoot",emoji:"↩️"},{label:"Bandstoot",emoji:"💢"},{label:"Doorstoot",emoji:"➡️"},{label:"Snijden",emoji:"✂️"},{label:"Dun",emoji:"🪶"},{label:"Amorti",emoji:"🪃"},{label:"Massé",emoji:"🌀"},{label:"Piqué",emoji:"🎯"},{label:"Uitspelen",emoji:"📤"},{label:"Terughalen",emoji:"📥"},{label:"À cheval",emoji:"🐎"},{label:"Vakfout",emoji:"🚧"},{label:"Anker",emoji:"⚓"},{label:"Verzamelen",emoji:"🔄"},{label:"Positioneren",emoji:"📍"},{label:"Slechte positie",emoji:"⚠️"},{label:"Klos",emoji:"💥"},{label:"Slechte keuze",emoji:"🤔"},{label:"Moeilijk",emoji:"😓"},{label:"Onnodige fout",emoji:"😌"},{label:"Acquit",emoji:"🎬"}],
    goed:[{label:"Verzamelen",emoji:"🔄"},{label:"Positioneren",emoji:"📍"},{label:"Compact gehouden",emoji:"🤏"},{label:"Uitspelen",emoji:"📤"},{label:"Terughalen",emoji:"📥"},{label:"À cheval",emoji:"🐎"},{label:"Anker",emoji:"⚓"},{label:"Trekstoot",emoji:"↩️"},{label:"Direct",emoji:"➤"},{label:"Bandstoot",emoji:"💢"},{label:"Snijden",emoji:"✂️"},{label:"Dun",emoji:"🪶"},{label:"Amorti",emoji:"🪃"},{label:"Massé",emoji:"🌀"},{label:"Piqué",emoji:"🎯"},{label:"Doorstoot",emoji:"➡️"},{label:"Acquit",emoji:"🎬"}]}
};
const KADER_MET_ANKER=["kader47","kader471","kader71"]; // ankers horen bij het grote biljart
// Lijst voor het invoeren: soort = "gemist" of "goed"
function opmLijst(soort,discipline){
  const groep=(DISCIPLINES[discipline]||{}).groep==="kader"?"kader":discipline;
  const eigen=OPM_LIJSTEN[groep];
  let lijst=eigen?eigen[soort]:(soort==="gemist"?GEMIST:GOED);
  if(groep==="kader"&&KADER_MET_ANKER.indexOf(discipline)===-1)lijst=lijst.filter(function(o){return o.label!=="Anker";});
  return lijst;
}
// Alle bekende labels van één soort, over alle spelsoorten (voor Inzicht: wat is een techniek, wat is zelf getypt)
function alleOpmLabels(soort){
  const uit=(soort==="gemist"?GEMIST:GOED).map(function(o){return o.label;});
  Object.keys(OPM_LIJSTEN).forEach(function(k){OPM_LIJSTEN[k][soort].forEach(function(o){if(uit.indexOf(o.label)===-1)uit.push(o.label);});});
  return uit;
}

// Spelelement (badges, punten, slechtste partijen schrappen) en animaties/vieringen zijn uit de app gehaald
// (wens eigenaar, 14 dec 2026: zo eenvoudig mogelijk). De code staat er nog, maar is voor geen enkele gebruiker te
// bereiken: geen instelling, geen taal of regio. Alleen de browsertests zetten window.__testExtras om ze te blijven testen.
function extrasAan(){return typeof window!=="undefined"&&window.__testExtras===true;}

const SK="biljart-tracker-v2";
// Openbare adressen van de app, o.a. voor "Deel deze app" vanuit de iOS-app (App Store sinds 21 okt 2026).
// Eenmalige aanvulling (14 okt 2026): in partijen op de 2,30 tot deze datum begon iedereen met de acquit,
// dus beurt 1 is daar de acquit. Voor latere partijen geldt dat niet vanzelf (bijv. met z'n tweeën).
const ACQUIT_AANVULLING_TOT="2026-10-15T00:00:00";
const WEB_URL="https://ferro842.github.io/Biljart-tracker/";
const APP_STORE_URL="https://apps.apple.com/app/id6824048820";

// Niveautabellen op basis van de officiële KNBB-klassegrenzen (moyennetabel dagbiljarten, libre/
// driebanden/bandstoten klein). Boven de hoogste officiële "klein"-klasse (waar de top overstapt op
// groot-tafels) is een redelijke inschatting gebruikt — expliciet als zodanig gelabeld.
const NIVEAUS_LIBRE=[
  {naam:"5e klasse",gemDrempel:0,emoji:"🔰",kleur:"#9aa89a"},
  {naam:"4e klasse",gemDrempel:1.20,emoji:"⭐",kleur:"#a8b0c0"},
  {naam:"3e klasse",gemDrempel:1.70,emoji:"🥉",kleur:"#c9915a"},
  {naam:"2e klasse",gemDrempel:2.50,emoji:"🥈",kleur:"#c4c4cf"},
  {naam:"1e klasse",gemDrempel:4.00,emoji:"🥇",kleur:"#e8c96a"},
  {naam:"Hoofdklasse",gemDrempel:11.00,emoji:"🏆",kleur:"#7fd8e0"},
  {naam:"Ereklasse",gemDrempel:13.20,emoji:"💎",kleur:"#ff9fd1"}
];
const NIVEAUS_DRIEBANDEN=[
  {naam:"3e klasse",gemDrempel:0,emoji:"🥉",kleur:"#c9915a"},
  {naam:"2e klasse",gemDrempel:0.350,emoji:"🥈",kleur:"#c4c4cf"},
  {naam:"1e klasse",gemDrempel:0.500,emoji:"🥇",kleur:"#e8c96a"},
  {naam:"Hoofdklasse",gemDrempel:0.800,emoji:"🏆",kleur:"#7fd8e0"},
  {naam:"Ereklasse",gemDrempel:1.100,emoji:"👑",kleur:"#b18cf0"},
  {naam:"Topklasse*",gemDrempel:1.500,emoji:"💎",kleur:"#ff9fd1"}
];
const NIVEAUS_BANDSTOTEN=[
  {naam:"3e klasse",gemDrempel:0,emoji:"🥉",kleur:"#c9915a"},
  {naam:"2e klasse",gemDrempel:1.00,emoji:"🥈",kleur:"#c4c4cf"},
  {naam:"1e klasse",gemDrempel:2.00,emoji:"🥇",kleur:"#e8c96a"},
  {naam:"Extraklasse",gemDrempel:4.00,emoji:"🏆",kleur:"#7fd8e0"},
  {naam:"Ereklasse*",gemDrempel:6.00,emoji:"💎",kleur:"#ff9fd1"}
];
// Kader kent geen nette "5e klasse t/m Ereklasse"-systeem zoals Libre — de KNBB gebruikt hier losse
// letter-intervallen en toernooiniveaus per variant, geen doorlopende klassenreeks. Onderstaande is
// daarom een praktische, zelf opgezette indeling op basis van de officiële interval/partijlengte-
// tabellen, geen letterlijke KNBB-klassenaam. Genummerd aflopend (3→2→1), net als bij Driebanden en
// Bandstoten, zodat medaille en klassenummer overeenkomen (🥉=3, 🥈=2, 🥇=1).
// 38/2 en 47/2 hebben 9 (grotere) vakken en zijn de instapvarianten; 57/2 en 71/2 hebben 6 (kleinere,
// dus lastigere) vakken en liggen een niveau hoger. De Duitse varianten op het kleine biljart volgen
// hun Nederlandse tegenhanger: 35/2 (9 vakken) als 38/2, 52/2 (6 vakken) als 57/2. 47/1 (groot biljart,
// maar 1 carambole per vak) is de lastigste en volgt 71/2.
const NIVEAUS_KADER38=[
  {naam:"Klasse 3",gemDrempel:0,emoji:"🥉",kleur:"#c9915a"},
  {naam:"Klasse 2",gemDrempel:2.00,emoji:"🥈",kleur:"#c4c4cf"},
  {naam:"Klasse 1",gemDrempel:4.00,emoji:"🥇",kleur:"#e8c96a"},
  {naam:"Hoofdklasse*",gemDrempel:7.00,emoji:"🏆",kleur:"#7fd8e0"},
  {naam:"Ereklasse*",gemDrempel:11.00,emoji:"💎",kleur:"#ff9fd1"}
];
const NIVEAUS_KADER47=[
  {naam:"Klasse 3",gemDrempel:0,emoji:"🥉",kleur:"#c9915a"},
  {naam:"Klasse 2",gemDrempel:2.00,emoji:"🥈",kleur:"#c4c4cf"},
  {naam:"Klasse 1",gemDrempel:4.00,emoji:"🥇",kleur:"#e8c96a"},
  {naam:"Hoofdklasse*",gemDrempel:7.00,emoji:"🏆",kleur:"#7fd8e0"},
  {naam:"Ereklasse*",gemDrempel:11.00,emoji:"💎",kleur:"#ff9fd1"}
];
const NIVEAUS_KADER57=[
  {naam:"Klasse 3",gemDrempel:0,emoji:"🥉",kleur:"#c9915a"},
  {naam:"Klasse 2",gemDrempel:1.00,emoji:"🥈",kleur:"#c4c4cf"},
  {naam:"Klasse 1",gemDrempel:2.00,emoji:"🥇",kleur:"#e8c96a"},
  {naam:"Hoofdklasse*",gemDrempel:3.50,emoji:"🏆",kleur:"#7fd8e0"},
  {naam:"Ereklasse*",gemDrempel:5.50,emoji:"💎",kleur:"#ff9fd1"}
];
const NIVEAUS_KADER71=[
  {naam:"Klasse 3",gemDrempel:0,emoji:"🥉",kleur:"#c9915a"},
  {naam:"Klasse 2",gemDrempel:1.00,emoji:"🥈",kleur:"#c4c4cf"},
  {naam:"Klasse 1",gemDrempel:2.00,emoji:"🥇",kleur:"#e8c96a"},
  {naam:"Hoofdklasse*",gemDrempel:3.50,emoji:"🏆",kleur:"#7fd8e0"},
  {naam:"Ereklasse*",gemDrempel:5.50,emoji:"💎",kleur:"#ff9fd1"}
];
const NIVEAUS_KADER35=NIVEAUS_KADER38.map(function(n){return Object.assign({},n);});
const NIVEAUS_KADER52=NIVEAUS_KADER57.map(function(n){return Object.assign({},n);});
const NIVEAUS_KADER471=NIVEAUS_KADER71.map(function(n){return Object.assign({},n);});
// Vierbal (Korea "sagu", Japan "yotsudama"): klassen naar de Koreaanse handicap (다마). Een speler met handicap 150
// moet 15 caramboles maken (1 carambole = 10 punten). Grens = handicap / 200 als gemiddelde per beurt: dat gaat uit
// van ongeveer 20 beurten om je handicap uit te spelen. Een praktische schatting, geen officiële tabel.
const VIERBAL_HANDICAPS=[30,50,80,100,120,150,200,250,300,400,500,700,1000];
const NIVEAUS_VIERBAL=VIERBAL_HANDICAPS.map(function(h,i){
  const kleuren=["#c9915a","#c9915a","#c4c4cf","#c4c4cf","#c4c4cf","#e8c96a","#e8c96a","#e8c96a","#7fd8e0","#7fd8e0","#ff9fd1","#ff9fd1","#ff9fd1"];
  const emoji=["🥉","🥉","🥈","🥈","🥈","🥇","🥇","🥇","🏆","🏆","💎","💎","💎"];
  return{naam:"Handicap "+h,gemDrempel:i===0?0:h/200,emoji:emoji[i],kleur:kleuren[i]};
});
const DISCIPLINES={
  libre:{naam:"Libre",niveaus:NIVEAUS_LIBRE},
  driebanden:{naam:"Driebanden",niveaus:NIVEAUS_DRIEBANDEN},
  bandstoten:{naam:"Bandstoten",niveaus:NIVEAUS_BANDSTOTEN},
  kader38:{naam:"Kader 38/2",niveaus:NIVEAUS_KADER38,groep:"kader",tafel:"230"},
  kader47:{naam:"Kader 47/2",niveaus:NIVEAUS_KADER47,groep:"kader",tafel:"284"},
  kader57:{naam:"Kader 57/2",niveaus:NIVEAUS_KADER57,groep:"kader",tafel:"230"},
  kader71:{naam:"Kader 71/2",niveaus:NIVEAUS_KADER71,groep:"kader",tafel:"284"},
  kader35:{naam:"Kader 35/2",niveaus:NIVEAUS_KADER35,groep:"kader",tafel:"210"},
  kader471:{naam:"Kader 47/1",niveaus:NIVEAUS_KADER471,groep:"kader",tafel:"284"},
  kader52:{naam:"Kader 52/2",niveaus:NIVEAUS_KADER52,groep:"kader",tafel:"210"},
  vierbal:{naam:"Vierbal",niveaus:NIVEAUS_VIERBAL}
};
// De hoofdknoppen bovenin de app: Libre/Driebanden/Bandstoten zijn losse disciplines, Kader is één
// knop die daarna een sub-keuze toont tussen de vier varianten.
const HOOFDDISCIPLINES=["libre","driebanden","bandstoten"];
// Vierbal staat als extra knop in de balk, in elke taal (sinds 16 nov 2026; daarvoor standaard alleen in het Koreaans
// en Japans, wat voor Apple op een verborgen functie leek). Te verbergen in Info (data.vierbal===false). Wie al op
// vierbal staat, ziet de knop altijd.
function vierbalZichtbaar(data,discipline){
  if(discipline==="vierbal")return true;
  return !(data&&data.vierbal===false);
}
function hoofdDisciplines(data,discipline){
  return vierbalZichtbaar(data,discipline)?HOOFDDISCIPLINES.concat(["vierbal"]):HOOFDDISCIPLINES;
}
// Op volgorde van de getallen (35/2 en 52/2: Duits klein biljart; 47/1: groot biljart)
const KADER_VARIANTEN=["kader35","kader38","kader471","kader47","kader52","kader57","kader71"];
// Elke kadervariant hoort bij één tafelmaat (KNBB/CEB): 47/1, 47/2 en 71/2 op de grote matchtafel, 38/2 en 57/2 op de
// kleine matchtafel, 35/2 en 52/2 op het (Duitse) kleine biljart. Daar kies je de tafel dus niet zelf (DISCIPLINES[..].tafel).
function vasteTafel(disc){const d=DISCIPLINES[disc];return d&&d.tafel?d.tafel:null;}
// Kadervarianten met kleinere vakken of 1 carambole per vak: lagere drempels, zoals Bandstoten
const KADER_LAAG=["kader52","kader57","kader471","kader71"];
const MAX_SCHRAP_AANDEEL=0.1; // nooit meer dan 1 op de 10 partijen schrappen, hoeveel punten je ook hebt
const PUNTEN_PER_DROP=1000; // elke 1000 badge-punten ontgrendelt het schrappen van 1 extra slechte partij

// Officiële KNBB-tafelmaten voor carambole: café-biljart, kleine matchtafel, halve match, grote
// matchtafel (wedstrijdbiljart).
const TAFELS={
  "210":{label:"2,10",vol:"2,10 x 1,05",naam:"Café-biljart"},
  "230":{label:"2,30",vol:"2,30 x 1,15",naam:"Kleine matchtafel"},
  "255":{label:"2,55",vol:"2,55 x 1,275",naam:"Halve match"},
  "284":{label:"2,84",vol:"2,84 x 1,42",naam:"Grote matchtafel"}
};
function tafelLabel(t){return(TAFELS[t]||TAFELS["230"]).label;}
function tafelVol(t){return(TAFELS[t]||TAFELS["230"]).vol;}

// Mijlpaal-badges: puur voor trouw blijven spelen, los van hoe goed je speelt. Tellen NIET mee voor
// niveau of badge-punten — alleen decoratief, om te laten zien dat je erbij blijft.
const MIJLPALEN=[
  {type:"partijen",aantal:10,naam:"10 partijen",emoji:"🎮"},
  {type:"partijen",aantal:25,naam:"25 partijen",emoji:"🎮"},
  {type:"partijen",aantal:50,naam:"50 partijen",emoji:"🎮"},
  {type:"partijen",aantal:100,naam:"100 partijen",emoji:"🎮"},
  {type:"partijen",aantal:250,naam:"250 partijen",emoji:"🎮"},
  {type:"caramboles",aantal:1000,naam:"1.000 caramboles",emoji:"🔴"},
  {type:"caramboles",aantal:5000,naam:"5.000 caramboles",emoji:"🔴"},
  {type:"caramboles",aantal:10000,naam:"10.000 caramboles",emoji:"🔴"},
  {type:"caramboles",aantal:25000,naam:"25.000 caramboles",emoji:"🔴"}
];

// Wedstrijdbriefje inlezen (Spelen → 📷): de vraag die de speler met een foto van het briefje naar zijn eigen
// AI-chat (ChatGPT, Claude, ...) stuurt. Het antwoord heeft een vast formaat dat leesBriefje() leest; de app
// zelf praat nooit met een AI.
const BRIEFJE_PROMPT=[
  "Dit is een foto van een carambole-wedstrijdbriefje. Lees voor elke speler zijn kolom uit, in de volgorde van links naar rechts op het briefje.",
  "Per beurt staan er twee getallen: links het aantal caramboles in die beurt, rechts het totaal na die beurt.",
  "Elke genummerde rij is een beurt. Een streep (—), haakje of ander teken zonder getal in een rij is een poedel en telt WEL als beurt,",
  "ook in de laatste rij. Het einde van de partij is de laatste rij met een teken, vaak gevolgd door een afsluitstreep.",
  "Beide spelers hebben in een partij meestal evenveel beurten (bijvoorbeeld 25 bij een partij op beurten).",
  "Een streepje, een lege beurt met een streep of een 0 betekent een poedel (0 caramboles; het totaal blijft gelijk).",
  "Lees alle gespeelde beurten, ook de poedels, en stop na de laatste gespeelde beurt. Neem ook poedels aan het eind mee:",
  "beide spelers hebben meestal evenveel beurten, ook als de laatste beurt alleen een streepje of haakje is.",
  "",
  "Zet je hele antwoord in één codeblok (tussen ``` ), zodat ik het met de kopieerknop kan kopiëren.",
  "Antwoord ALLEEN in precies dit formaat, zonder uitleg, één blok per speler (eerst de linker kolom):",
  "",
  "SPELER: <naam> | TE MAKEN: <getal>",
  "1: <caramboles> / <totaal>",
  "2: <caramboles> / <totaal>",
  "(enzovoort, één regel per beurt)",
  "",
  "BEURTEN: <het aantal beurten van de partij: tel de rijen tot en met de laatste beurt met een getal of teken>",
  "DATUM: <dd-mm-jjjj als die op het briefje staat, anders leeg laten>"
].join("\n");

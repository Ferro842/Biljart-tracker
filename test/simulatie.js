// Test van de simulatie (Dash > Inzicht), de tussenstand en de bevestiging tijdens het spelen.
// Draaien: await eval(await fetch("/test/simulatie.js").then(r=>r.text())) met testdata geladen
(async function(){
  const w=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
  const k=function(tx){return Array.from(document.querySelectorAll("#root button")).find(function(b){return b.innerText.trim()===tx;});};
  const q=function(s){return document.querySelector("#root "+s);};
  const uit={};
  // Rekenwerk: vaste uitkomst per zaad, band klopt met de uitslagen
  const maak=function(rij,tafel){return{tafel:tafel||"230",beurten:rij.map(function(c){return{caramboles:c};})};};
  const bron=[maak([0,2,4]),maak([1,3,5]),maak([0,0,9]),maak([2,2,2]),maak([10,0,1])];
  const a=simuleerPartijen(bron,"libre",30,7),b=simuleerPartijen(bron,"libre",30,7),c=simuleerPartijen(bron,"libre",30,8);
  uit.vastPerZaad=JSON.stringify(a)===JSON.stringify(b)&&JSON.stringify(a)!==JSON.stringify(c);
  const binnen=a.totalen.filter(function(x){return x>=a.laag&&x<=a.hoog;}).length;
  uit.band=a.totalen.length===1000&&binnen>=800&&binnen<870&&a.laag<=a.midden&&a.midden<=a.hoog;
  uit.teWeinig=simuleerPartijen(bron.slice(1),"libre",30,1)===null;
  const st=berekenTussenstand([maak([1,1,1]),maak([3,3,3]),maak([2,2,2]),maak([50],"210")],"230");
  uit.tussenstand=st.gem===2&&st.beste===null&&berekenTussenstand(bron.slice(3),"230")===null;
  // Scherm
  k("Libre").click();await w(200);k("Dash").click();await w(400);if(k("✨ Inzicht")){k("✨ Inzicht").click();await w(300);}
  uit.kaart=!!q("[data-simulatie]");
  const start=q("[data-sim-start]");
  let gewacht=0;
  if(start){start.click();while(gewacht<6000&&!q("[data-sim-klaar=ja]")){await w(100);gewacht+=100;}}
  uit.uitkomst=!!q("[data-sim-klaar=ja]")&&!!q("[data-sim-uitkomst]")&&/8/.test(q("[data-sim-uitkomst]").innerText)&&q("[data-sim-teller]").innerText.split("1000").length===3;
  // Spelen: nodig telt af terwijl je invult, bevestiging na een poedel en na terug
  k("Spelen").click();await w(300);k("Start partij").click();await w(400);
  const nodig=function(){const e=q("[data-nodig]");return e?parseInt(e.getAttribute("data-nodig")):null;};
  const n0=nodig();k("+").click();await w(60);uit.nodigTeltAf=n0>0&&nodig()===n0-1;k("-").click();await w(60);
  k("Noteer").click();await w(200);
  if(k("Opslaan")){k("Opslaan").click();await w(200);}
  const bev=function(){return q("[data-bevestiging]").innerText;};
  uit.poedelBevestigd=/Beurt 1 genoteerd: Poedel/.test(bev())&&q("[data-bevestiging]").classList.contains("beurt-flits");
  k("Noteer").click();await w(200);if(k("Opslaan")){k("Opslaan").click();await w(200);}
  uit.tweedePoedel=/Beurt 2 genoteerd: Poedel/.test(bev());
  uit.volgendeKlasse=!!q("[data-volgende-klasse]")&&/klasse|Klasse/.test(q("[data-volgende-klasse]").innerText);
  uit.tafelGenoemd=/2,10|2,30|2,55|2,84/.test(q("[data-tussenstand-tafel]").innerText);
  uit.lijnGetallen=document.querySelectorAll("#root [data-lijn-getal]").length>=3;
  uit.gemLijn=!!q("[data-gem-lijn]");
  k("terug").click();await w(200);uit.terugGemeld=/Beurt 2 weggehaald/.test(bev());
  // Scherm aan tijdens het tellen (met een nagemaakt slot), los zodra je het telscherm verlaat
  const echt=Object.getOwnPropertyDescriptor(Navigator.prototype,"wakeLock");let open=0;
  Object.defineProperty(navigator,"wakeLock",{configurable:true,value:{request:async function(){open++;return{addEventListener:function(){},release:async function(){open--;}};}}});
  k("terug").click();await w(200);k("terug").click();await w(300);
  if(SCHERM.slot)schermLos();
  open=0;k("Start partij").click();await w(300);uit.schermAan=SCHERM.gewenst&&open===1;
  k("terug").click();await w(300);uit.schermLos=!SCHERM.gewenst&&open===0&&!SCHERM.slot;
  delete navigator.wakeLock;
  // Winkans: even sterk ± de helft, sterker = hoger, dubbel zo sterk met dubbel te maken weer ± de helft
  const spelers=Array.from({length:10},function(_,i){return maak([0,0,1,2,0,4,1,3,0,(i%5)+1,6,0,2,1,5]);});
  const gemS=spelers.reduce(function(x,p){return x+p.beurten.reduce(function(y,b){return y+b.caramboles;},0);},0)/150;
  const even=berekenWinkans(spelers,60,60,gemS,1),zwak=berekenWinkans(spelers,60,60,gemS*2,1),hand=berekenWinkans(spelers,60,120,gemS*2,1);
  uit.winkans=even.gewonnen+even.gelijk+even.verloren===1000&&Math.abs(even.gewonnen-even.verloren)<150&&zwak.gewonnen<250&&Math.abs(hand.gewonnen-hand.verloren)<200
    &&berekenWinkans(spelers,60,60,0,1)===null&&berekenWinkans(spelers.slice(6),60,60,2,1)===null;
  // De weg: 10 partijen van gemiddeld 1 (5 poedels, 5 keer 2); 5 poedels minder = gemiddeld 2, dus 1,5 na de helft van het venster
  const weg=Array.from({length:10},function(){return maak([0,0,0,0,0,2,2,2,2,2]);});
  const wg=berekenWeg(weg,"libre",10,1.5,5,0),w0=berekenWeg(weg,"libre",10,1.5,0,0);
  uit.weg=wg.gem===1&&wg.nieuw===2&&wg.na===5&&w0.nieuw===1&&w0.na===null&&berekenWeg(weg,"libre",null,1.5,5,0).na===10;
  // Winkans op het scherm: alleen bij Wedstrijd, invullen geeft een uitkomst, niets wordt bewaard
  const voor=localStorage.getItem("biljart-tracker-v2"),aantalP=JSON.parse(voor).partijen.length;
  const soortKnop=function(i){return document.querySelectorAll("#root [data-soort-keuze] button")[i];};
  const training=Array.from(document.querySelectorAll("#root [data-soort-keuze] button")).findIndex(function(b){return/Training/.test(b.innerText);}),wedstrijd=1-training;
  soortKnop(wedstrijd).click();await w(200);uit.winkansKnop=!!q("[data-winkans-knop]");
  q("[data-winkans-knop]").click();await w(200);
  const vul=function(n,x){const e=q("[data-winkans-veld="+n+"]");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(e,x);e.dispatchEvent(new Event("input",{bubbles:true}));};
  if(q("[data-winkans-veld=mijn]")){vul("mijn","60");vul("hun","60");await w(50);uit.winkansLeeg=!q("[data-winkans-uitkomst]");vul("gem","0,1");await w(200);}
  uit.winkansScherm=!!q("[data-winkans-uitkomst]")&&parseInt(q("[data-winkans-uitkomst]").getAttribute("data-winkans-uitkomst"))>90;
  k("Sluiten").click();await w(150);soortKnop(training).click();await w(200);
  uit.winkansWeg=!q("[data-winkans]")&&!q("[data-winkans-knop]")&&JSON.parse(localStorage.getItem("biljart-tracker-v2")).partijen.length===aantalP;
  uit.goed=Object.keys(uit).every(function(n){return uit[n]===true;});
  return uit;
})()

// De app zoals gebruikers hem zien (14 dec 2026): spelelement (badges, punten, schrappen) en animaties/vieringen zijn
// eruit. Ook met data waarin ze "aan" staan mag er niets van te zien of in te stellen zijn. Draait vóór de andere tests,
// die window.__testExtras zetten om de uitgezette code te blijven testen.
(async function(){
  const w=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
  const k=function(tx){return Array.from(document.querySelectorAll("#root button")).find(function(b){return b.innerText.trim()===tx;});};
  const tekst=function(){return document.querySelector("#root").innerText;};
  const uit={};
  window.__testExtras=false;
  uit.schakelaarUit=extrasAan()===false;
  k("Info").click();await w(300);
  uit.infoZonder=tekst().indexOf("Spelelement")===-1&&tekst().indexOf("Animaties en vieringen")===-1;
  k("Dash").click();await w(400);
  uit.geenPuntenTab=!k("Punten");
  k("Stats").click();await w(400);
  uit.statsZonder=!/badge|spelelement/i.test(tekst());
  uit.rustig=document.documentElement.classList.contains("rustig");
  document.querySelector("[data-kop] button").click();await w(400);
  uit.watAls=!!document.querySelector("[data-wat-als]");
  uit.geenSchrapKeuze=tekst().indexOf("Slechtste partijen schrappen met je punten")===-1;
  const laag=Array.from(document.querySelectorAll("div")).find(function(d){return d.style.position==="fixed";});if(laag)laag.click();
  await w(200);
  // Geen eenvoudige modus als keuze meer: Dash toont altijd alles, Noteer slaat direct op en "+ opmerking" staat ernaast
  k("Info").click();await w(300);
  uit.geenEenvoudigKeuze=tekst().indexOf("Eenvoudige modus")===-1&&tekst().indexOf("eenvoudige modus")===-1;
  k("Dash").click();await w(400);
  uit.dashVolledig=!!k("Patronen")&&!!k("Vergelijk")&&!!k("Kalender");
  k("Spelen").click();await w(300);
  uit.geenWeergaveTip=tekst().indexOf("kies zelf hoe je de app ziet")===-1;
  k("Start partij").click();await w(400);
  uit.plusOpmerking=!!k("+ opmerking");
  const voor=JSON.parse(localStorage.getItem("biljart-tracker-v2")).lopendePartij;
  k("Noteer").click();await w(400);
  const na=JSON.parse(localStorage.getItem("biljart-tracker-v2")).lopendePartij;
  uit.noteerDirect=!voor&&!!na&&na.beurten.length===1&&!!k("Noteer");
  // terug: eerst de beurt weghalen, dan terug naar het startscherm; er blijft geen lopende partij achter
  k("terug").click();await w(300);
  k("terug").click();await w(300);
  uit.partijLeeg=!JSON.parse(localStorage.getItem("biljart-tracker-v2")).lopendePartij&&!!k("Start partij");
  uit.goed=Object.keys(uit).every(function(n){return uit[n]===true;});
  return uit;
})()

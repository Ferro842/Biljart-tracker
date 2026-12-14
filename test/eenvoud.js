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
  k("Spelen").click();await w(300);
  uit.goed=Object.keys(uit).every(function(n){return uit[n]===true;});
  return uit;
})()

// Vensters (overlays) van Carom Tracker: samenvatting na een partij, welkomstflow, seizoensarchief,
// badgecatalogus en niveau-overzicht. JSX (vooraf omgezet door bouw-jsx.js), geladen na jsx/onderdelen.jsx.

function PartijSamenvatting({partij,st,prestatie,infoNa,nieuweDrop,niveauOmhoog,discipline,onClose}){
  const spel=useContext(SpelContext);
  const punten=prestatie?prestatie.punten:0;
  const dec=discipline==="driebanden"?3:2;
  return(
    <div onClick={onClose} style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.75)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:20,cursor:"pointer"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:18,padding:"18px 16px",maxWidth:380,width:"100%",maxHeight:"calc(85vh / var(--zoom,1))",overflowY:"auto",boxShadow:"0 10px 40px rgba(0,0,0,0.6)"}}>
        {niveauOmhoog&&(
          <div style={{background:"linear-gradient(160deg,var(--c-2a4a1e),var(--c-0d1f0d))",border:"2px solid "+niveauOmhoog.naar.kleur,borderRadius:14,padding:"16px 12px",marginBottom:14,textAlign:"center",animation:"badgePopIn 0.5s cubic-bezier(0.34,1.56,0.64,1)",boxShadow:"0 0 30px "+niveauOmhoog.naar.kleur+"66"}}>
            <div style={{fontSize:13,color:WITD,marginBottom:8}}>🎉 {t("Niveau omhoog!")}</div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:14}}>
              <div style={{textAlign:"center",opacity:0.6}}>
                <div style={{fontSize:24}}>{niveauOmhoog.van.emoji}</div>
                <div style={{fontSize:12,color:WITD}}>{niveauOmhoog.van.naam}</div>
              </div>
              <div style={{fontSize:18,color:niveauOmhoog.naar.kleur}}>→</div>
              <div style={{textAlign:"center"}}>
                <div style={{width:48,height:48,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,"+niveauOmhoog.naar.kleur+"ee,"+niveauOmhoog.naar.kleur+"55)",border:"2px solid "+niveauOmhoog.naar.kleur,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,margin:"0 auto 4px",boxShadow:"0 0 16px "+niveauOmhoog.naar.kleur+"aa"}}>
                  {niveauOmhoog.naar.emoji}
                </div>
                <div style={{fontSize:13,fontWeight:"bold",color:niveauOmhoog.naar.kleur}}>{niveauOmhoog.naar.naam}</div>
              </div>
            </div>
          </div>
        )}
        {spel&&nieuweDrop&&(
          <div style={{background:"linear-gradient(135deg,"+GOUD+","+GOUDL+")",borderRadius:14,padding:"14px",marginBottom:14,textAlign:"center",animation:"badgePopIn 0.5s cubic-bezier(0.34,1.56,0.64,1)",boxShadow:"0 0 30px "+GOUD+"aa"}}>
            <div style={{fontSize:28}}>🎉🥇🎉</div>
            <div style={{fontSize:15,fontWeight:"bold",color:G,marginTop:4}}>{t("Slechtste-partij-drop ontgrendeld!")}</div>
            <div style={{fontSize:13,color:G,marginTop:4}}>{t("p{n} (gem {g}) is geschrapt uit je gemiddelde",{n:nieuweDrop.nr,g:getalTekst(nieuweDrop.gem,dec)})}</div>
          </div>
        )}
        <div style={{fontSize:15,fontWeight:"bold",color:GOUD,marginBottom:4,textAlign:"center"}}>{t("Partij afgesloten")}</div>
        <div style={{fontSize:12,color:WITD,textAlign:"center",marginBottom:partijSoort(partij)==="wedstrijd"?8:14}}>{new Date(partij.datum).toLocaleDateString(taalLocale(),{weekday:"long",day:"numeric",month:"long"})}</div>
        {partijSoort(partij)==="wedstrijd"&&<div style={{textAlign:"center",marginBottom:14}}><UitslagLabel p={partij} stijl={{marginLeft:0,fontSize:15,padding:"3px 10px"}}/></div>}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:14}}>
          <div style={{background:"rgba(0,0,0,0.2)",borderRadius:8,padding:"8px 4px",textAlign:"center"}}>
            <div style={{fontSize:18,fontWeight:"bold",color:GOUD}}>{st.totCar}</div>
            <div style={{fontSize:11,color:WITD}}>{t("caramboles")}</div>
          </div>
          <div style={{background:"rgba(0,0,0,0.2)",borderRadius:8,padding:"8px 4px",textAlign:"center"}}>
            <div style={{fontSize:18,fontWeight:"bold",color:GOUD}}>{decTekst(st.gemPerBeurt)}</div>
            <div style={{fontSize:11,color:WITD}}>{t("gemiddelde")}</div>
          </div>
          <div style={{background:"rgba(0,0,0,0.2)",borderRadius:8,padding:"8px 4px",textAlign:"center"}}>
            <div style={{fontSize:18,fontWeight:"bold",color:GOUD}}>{st.max}</div>
            <div style={{fontSize:11,color:WITD}}>{t("hoogste beurt")}</div>
          </div>
        </div>
        <div style={{textAlign:"center",fontSize:13,color:WITD,marginBottom:14}}>{t("{b} beurten · {p}x poedel",{b:st.aantalBeurten,p:st.poedels})}{strafTotaal(partij)>0&&<span style={{color:ROOD}}> · {t("{n}x straf",{n:strafTotaal(partij)})}</span>}{spel&&<> · <span style={{color:GOUD,fontWeight:"bold"}}>{t("{n}pt aan badges",{n:punten})}</span></>}</div>
        {infoNa&&(
          <div style={{marginBottom:14,background:"rgba(0,0,0,0.2)",borderRadius:10,padding:"10px 12px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <span style={{fontSize:12,color:WITD}}>📊 {t("Je vorm nu")}</span>
              <span style={{fontSize:15,fontWeight:"bold",color:GOUD}}>{getalTekst(infoNa.effectiefGemiddelde,dec)}</span>
            </div>
            <div style={{fontSize:11,color:WITD,marginTop:-3,marginBottom:6}}>{vormUitleg(infoNa,dec)}</div>
            {spel&&<>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <span style={{fontSize:12,color:WITD}}>🎖️ {infoNa.venster?t("Punten in je laatste {n} partijen",{n:infoNa.aantalPartijen}):t("Badge-punten")}</span>
                <span style={{fontSize:13,fontWeight:"bold",color:GOUD}}>{infoNa.badgePunten} / {infoNa.aantalDrops*PUNTEN_PER_DROP+PUNTEN_PER_DROP}pt</span>
              </div>
              <DashBalk pct={(infoNa.badgePunten%PUNTEN_PER_DROP)/PUNTEN_PER_DROP*100} kleur={GOUD} hoogte={5}/>
              <div style={{textAlign:"center",marginTop:6,fontSize:11,color:WITD,opacity:0.8}}>
                {infoNa.plafondBereikt?t("Maximum bereikt: nooit meer dan 1 op de 10 partijen geschrapt"):t("Nog {n}pt tot je volgende slechtste-partij-drop",{n:infoNa.puntenTotVolgendeDrop})}
              </div>
            </>}
          </div>
        )}
        {spel&&<PrestatieOverzicht prestatie={prestatie}/>}
        <div onClick={function(e){e.stopPropagation();}} style={{display:"flex",justifyContent:"center",marginTop:14}}>
          <DeelKaartKnop partij={partij} discipline={discipline} niveauNaam={infoNa?bepaalNiveau(infoNa.effectiefGemiddelde,discipline).huidig.naam:null} stijl={{padding:"11px 18px",fontSize:15}}/>
        </div>
        <div onClick={onClose} style={{textAlign:"center",marginTop:16,fontSize:13,color:WITD,opacity:0.7,cursor:"pointer",padding:"6px 0"}}>{t("Tik om te sluiten")}</div>
      </div>
    </div>
  );
}

function WelkomstFlow({stap,setStap,discipline,wisselDiscipline,onKlaar,tekstgrootte,eenvoudig,setWeergave}){
  const schermen=[
    {
      titel:t("Welkom! Hoe wil je het zien?"),
      body:t("Kies de tekstgrootte die prettig leest; je ziet het meteen. Eenvoudige modus houdt alleen het belangrijkste over: per beurt je caramboles en Noteer. Standaard staat alles aan. Je kunt dit later altijd wijzigen bij Info → Weergave."),
      weergave:true
    },
    // Website op een iPhone: naar de App Store-app verwijzen in plaats van het beginscherm-icoon
    isIPhoneWeb()?{
      titel:t("Gebruik de app uit de App Store"),
      body:t("Op een iPhone werkt de gratis app uit de App Store het best. Die bewaart je partijen veilig en maakt vanzelf een back-up in iCloud. Op de website kan je iPhone je gegevens na een tijd wissen."),
      appStore:true,
      alleenWeb:true
    }:{
      titel:t("Zet de app op je beginscherm"),
      body:t("Voor het beste gebruik installeer je de app als een normale app-icoon op je beginscherm — dat opent sneller dan steeds de link opzoeken, en voelt als een echte app. Na de eerste keer opent de app ook zonder internet."),
      installeer:true,
      alleenWeb:true
    },
    {
      titel:t("Welkom bij Carom Tracker"),
      body:t("Een app om je carambole-partijen bij te houden. Je noteert per beurt je caramboles; de app rekent je gemiddelde, je vorm en je klasse uit volgens de echte KNBB-grenzen.")
    },
    {
      titel:t("Kies je discipline"),
      body:t("Libre, Driebanden, Bandstoten en Kader (35/2, 38/2, 47/1, 47/2, 52/2, 57/2 en 71/2) zijn losse trajecten — elk met een eigen gemiddelde en niveau, helemaal gescheiden van elkaar. Je kunt in de app altijd van discipline wisselen."),
      kies:true
    },
    {
      titel:t("Een partij invoeren"),
      body:t("Zo noteer je een partij, beurt voor beurt:"),
      lijst:[
        [t("Start"),t("Kies tafelmaat en tik op Start partij.")],
        [t("Per beurt"),t("Vul je caramboles in en tik op Noteer. Kies daarna waardoor de serie eindigde, en bij caramboles ook wat goed ging.")],
        [t("Klaar"),t("Tik rechtsboven op Afsluiten en dan op Opslaan.")]
      ],
      alleenApp:true
    },
    {
      titel:t("De tabbladen"),
      body:t("Alles wat je invoert wordt direct automatisch op dit toestel bewaard. Via de tabbladen bovenin bekijk je het:"),
      lijst:[
        [t("Stats"),t("Je niveau, elke partij met badges en je seizoenen.")],
        [t("Dash"),t("Grafieken van trend, consistentie, patronen, vergelijking en punten.")],
        [t("Log"),t("Al je partijen beurt voor beurt terugkijken, met notities.")],
        [t("Info"),t("Uitleg, weergave en instellingen, AI-analyse, en Exporteer/Importeer data voor een extra kopie of om over te zetten.")]
      ],
      alleenApp:true
    },
    {
      titel:t("Hoe niveau werkt"),
      body:t("Je niveau volgt je vorm: het gemiddelde van je laatste partijen (standaard 20; ook 10, 30 of alle, in te stellen bij je klasse rechtsboven), met de officiële KNBB-klassegrenzen. Je moyenne over al je partijen zie je ernaast.")
    },
    {
      titel:t("Klaar om te beginnen!"),
      body:t("Dat is het zo'n beetje — de rest ontdek je vanzelf tijdens het spelen. Kom je er niet uit? Onder Start partij staat altijd ℹ️ Zo werkt de app. Veel plezier!")
    }
  ].filter(function(s){return IS_NATIVE?!s.alleenWeb:!s.alleenApp;});
  const s=schermen[stap];
  const laatste=stap===schermen.length-1;
  const kaderActief=KADER_VARIANTEN.indexOf(discipline)!==-1;
  const [kaderOpen,setKaderOpen]=useState(kaderActief);
  return(
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.85)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:18,padding:"22px 20px",maxWidth:380,width:"100%",boxShadow:"0 10px 40px rgba(0,0,0,0.6)"}}>
        <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:16}}>
          {schermen.map(function(_,i){
            return <div key={i} style={{width:i===stap?18:7,height:7,borderRadius:4,background:i===stap?GOUD:KBDR,transition:"all 0.25s"}}/>;
          })}
        </div>
        <div style={{fontSize:19,fontWeight:"bold",color:GOUD,textAlign:"center",marginBottom:10}}>{s.titel}</div>
        <div style={{fontSize:14,color:WITD,textAlign:"center",lineHeight:1.5,marginBottom:16}}>{s.body}</div>
        {s.kies&&(
          <div style={{marginBottom:16}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {hoofdDisciplines(null,discipline).map(function(d){
                return(
                  <button key={d} onClick={function(){wisselDiscipline(d);setKaderOpen(false);}}
                    style={{padding:"9px 4px",background:discipline===d?"var(--c-2d4a1e)":"none",border:"1px solid "+(discipline===d?GOUD:KBDR),borderRadius:8,color:discipline===d?GOUD:WITD,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>
                    {DISCIPLINES[d].naam}
                  </button>
                );
              })}
              {/* Kader kiezen = meteen kader (laken rood, Kader actief), daarna eventueel een andere variant */}
              <button onClick={function(){if(!kaderActief){wisselDiscipline("kader38");setKaderOpen(true);}else setKaderOpen(function(v){return !v;});}}
                style={{gridColumn:hoofdDisciplines(null,discipline).length%2===0?"1 / -1":"auto",padding:"9px 4px",background:kaderActief?"var(--c-2d4a1e)":"none",border:"1px solid "+(kaderActief||kaderOpen?GOUD:KBDR),borderRadius:8,color:kaderActief?GOUD:WITD,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>
                {kaderActief?DISCIPLINES[discipline].naam:t("Kader")} {kaderOpen?"▴":"▾"}
              </button>
            </div>
            {kaderOpen&&(
              <div data-welkom-kader="" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:6,marginTop:6}}>
                {KADER_VARIANTEN.map(function(k){
                  const actief=discipline===k;
                  return(
                    <button key={k} onClick={function(){wisselDiscipline(k);}}
                      style={{padding:"8px 2px",background:actief?"var(--c-2d4a1e)":"none",border:"1px solid "+(actief?GOUD:KBDR),borderRadius:8,color:actief?GOUD:WITD,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>
                      {DISCIPLINES[k].naam.replace(/^\D+/,"")}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
        {s.weergave&&(
          <div style={{marginBottom:16}}>
            {/* Taal: standaard die van de telefoon */}
            <div style={{fontSize:13,color:WIT,marginBottom:6}}>{t("Taal")}{TAAL!=="en"?" · Language":""}</div>
            <div data-taalkeuze="" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:12}}>
              {TALEN.map(function(x){
                const actief=TAAL===x.code;
                return <button key={x.code} onClick={function(){setWeergave("taal",x.code);}}
                  style={{padding:"9px 2px",background:actief?"var(--c-2d4a1e)":"none",border:"1px solid "+(actief?GOUD:KBDR),borderRadius:8,color:actief?GOUD:WITD,fontSize:13,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"}}>{x.vlag} {x.naam}</button>;
              })}
            </div>
            <div style={{fontSize:13,color:WIT,marginBottom:6}}>{t("Tekstgrootte")}</div>
            <div style={{display:"flex",gap:6,marginBottom:12}}>
              {TEKSTGROOTTES.map(function(x){
                const actief=tekstgrootte===x[0];
                return <button key={x[0]} onClick={function(){setWeergave("tekstgrootte",x[0]);}}
                  style={{flex:1,padding:"10px 2px",background:actief?"var(--c-2d4a1e)":"none",border:"1px solid "+(actief?GOUD:KBDR),borderRadius:8,color:actief?GOUD:WITD,fontSize:12+(x[2]-1)*20,cursor:"pointer",fontFamily:"inherit"}}>{t(x[1])}</button>;
              })}
            </div>
            <div style={{fontSize:13,color:WIT,marginBottom:6}}>{t("Eenvoudige modus")}</div>
            <div style={{display:"flex",gap:6}}>
              {[[false,t("Alles laten zien")],[true,t("Eenvoudig")]].map(function(x){
                const actief=eenvoudig===x[0];
                return <button key={x[1]} onClick={function(){setWeergave("eenvoudig",x[0]);}}
                  style={{flex:1,padding:"10px 2px",background:actief?"var(--c-2d4a1e)":"none",border:"1px solid "+(actief?GOUD:KBDR),borderRadius:8,color:actief?GOUD:WITD,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>{x[1]}</button>;
              })}
            </div>
          </div>
        )}
        {s.lijst&&(
          <div style={{background:"rgba(0,0,0,0.2)",borderRadius:10,padding:"12px 12px",marginBottom:16,fontSize:13,color:WITD,lineHeight:1.5}}>
            {s.lijst.map(function(r,i){
              return <div key={r[0]} style={{marginBottom:i<s.lijst.length-1?8:0}}><span style={{color:GOUD,fontWeight:"bold"}}>{r[0]}</span> — {r[1]}</div>;
            })}
          </div>
        )}
        {s.appStore&&(
          <a data-appstore-welkom href={APP_STORE_URL} target="_blank" rel="noopener"
            style={{display:"block",textAlign:"center",textDecoration:"none",padding:13,marginBottom:16,background:"rgba(0,0,0,0.2)",border:"1px solid "+GOUD,borderRadius:12,color:GOUD,fontSize:15,fontWeight:"bold"}}>
             {t("Open de App Store")}
          </a>
        )}
        {s.installeer&&(
          <div style={{background:"rgba(0,0,0,0.2)",borderRadius:10,padding:"12px 12px",marginBottom:16,fontSize:13,color:WITD,lineHeight:1.6}}>
            <div style={{color:GOUD,fontWeight:"bold",marginBottom:4}}>📱 iPhone/iPad (Safari)</div>
            <div style={{marginBottom:10}}>{t("Tik rechtsonderin op •••  (of het deel-icoontje) → \"Deel\" → eventueel \"Toon meer\" → \"Zet op beginscherm\" → \"Voeg toe\"")}</div>
            <div style={{color:GOUD,fontWeight:"bold",marginBottom:4}}>🤖 Android (Chrome)</div>
            <div>{t("Menu (⋮) rechtsboven → \"App installeren\" (verschijnt soms ook automatisch als balkje onderin)")}</div>
          </div>
        )}
        <div style={{display:"flex",gap:8}}>
          {!laatste&&(
            <button onClick={onKlaar} style={{padding:"12px 10px",background:"none",border:"none",color:WITD,fontSize:13,cursor:"pointer",fontFamily:"inherit",opacity:0.7}}>
              {t("Overslaan")}
            </button>
          )}
          <button className="plusmin-btn" onClick={function(){laatste?onKlaar():setStap(function(n){return n+1;});}}
            style={{flex:1,padding:13,background:"linear-gradient(135deg,"+GOUD+","+GOUDL+")",border:"none",borderRadius:12,color:G,fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"}}>
            {laatste?t("Eerste partij starten"):t("Volgende")}
          </button>
        </div>
      </div>
    </div>
  );
}

// "Zo werkt de app": vaste uitleg in gewone taal, altijd te openen (onder Start partij en bovenaan Info)
function UitlegVenster({eenvoudig,onClose}){
  const blokken=[
    ["logo",t("Een partij spelen"),[
      t("Kies de tafel en tik op Start partij."),
      t("Per beurt: zet je caramboles met + en − (of typ ze) en tik op Noteer."),
      t("Vergist? Tik op terug; de laatste beurt wordt weggehaald."),
      t("Tijdens een partij zie je bovenin alleen een smalle balk, zodat alles goed in beeld past. Via ☰ Menu kom je bij de andere tabbladen; je partij blijft gewoon staan."),
      t("Klaar: tik rechtsboven op Afsluiten en dan op Opslaan. Stop je tussendoor, dan onthoudt de app de partij."),
      t("Kies Training of Wedstrijd. Bij een wedstrijd kun je bij Afsluiten de score van je tegenstander invullen; dan zie je of je gewonnen hebt. Eerdere partijen vink je aan via Log → Wedstrijden aanvinken."),
      t("Op papier gespeeld? Tik op 📷 Partij van een wedstrijdbriefje: je eigen AI-chat leest de foto, jij controleert de beurten en slaat op.")
    ]],
    ["✍️",t("Opmerkingen (mag, hoeft niet)"),[
      t("Na Noteer kun je aanvinken waardoor je serie eindigde en wat er goed ging."),
      eenvoudig
        ?t("Je staat in de eenvoudige modus: die stap wordt overgeslagen. Wil je bij een beurt toch iets aanvinken, tik dan op + opmerking in plaats van Noteer.")
        :t("In de eenvoudige modus wordt die stap overgeslagen; daar tik je + opmerking als je bij een beurt toch iets wilt aanvinken."),
      t("Je hoeft niet altijd opmerkingen te zetten. Een partij telt als bijgehouden als ongeveer een kwart van de beurten een opmerking heeft. Alleen die partijen gebruikt Dash → Inzicht voor je technieken; hoe vaker je het doet, hoe meer de app je kan vertellen.")
    ]],
    ["📊",t("Waar vind je wat"),[
      t("Spelen: een partij invoeren."),
      t("Stats: je niveau, je seizoenen en al je partijen."),
      t("Dash: Inzicht (wat je data zegt, je hoogste series, je poedels) en grafieken."),
      t("Log: elke partij beurt voor beurt terugkijken."),
      t("Info: deze uitleg, weergave (grotere letters, eenvoudige modus), instellingen en je back-up.")
    ]],
    ["🏅",t("Je niveau"),[
      t("Je vorm is het gemiddelde van je laatste 20 partijen (of 10, 30 of alle: tik op je klasse rechtsboven); daarop is je klasse gebaseerd (KNBB-grenzen)."),
      t("Je moyenne is het gemiddelde van al je partijen, zoals officieel.")
    ]],
    ["✨",t("Extra"),[
      t("📤 Deel als kaart: na het opslaan van een partij (en bij elke partij in Stats en Log) maak je er een mooie afbeelding van voor WhatsApp of de mail."),
      t("🎬 Je seizoen in beeld: Stats → Seizoen → Bekijk je seizoen (ook in het Archief). Tik rechts voor verder, links terug."),
      t("📅 Kalender: Dash → Kalender laat per dag zien wanneer je speelde, gekleurd naar je gemiddelde."),
      t("🎯 Doel: tik op je klasse rechtsboven → Stel een doel. Daar laat een ring zien hoe ver je bent, en kies je ook op hoeveel partijen je vorm gebaseerd is."),
      t("🎉 Bij een topserie, record, hogere klasse of gehaald doel volgt een korte viering. Uitzetten kan bij Info → Weergave."),
      t("🔴 Vierbal (Korea, Japan): met −1 strafpunt noteer je dat je speelbal die van je tegenstander raakte; dat gaat van je partijscore af, niet van je gemiddelde. Speel je geen vierbal, dan verberg je het bij Info.")
    ]],
    ["🔎",t("Weergave"),[
      t("Info → Weergave: kies Normaal, Groot of Extra groot voor grotere letters en knoppen."),
      t("Eenvoudige modus: alleen caramboles en Noteer, en in Dash alleen het belangrijkste."),
      t("Spelelement (badges en punten) zet je los aan of uit, ook in de eenvoudige modus.")
    ]],
    ["💾",t("Je gegevens"),[
      t("Alles staat alleen op dit toestel. Maak af en toe een back-up: Info → Exporteer, en bewaar die bijvoorbeeld in iCloud Drive of je mail. De app herinnert je eraan na 10 nieuwe partijen of een maand."),
      t("Nieuw toestel of opnieuw installeren? Info → Importeer zet de back-up terug.")
    ].concat(icloudPlugin()?[t("In de iPhone-app gaat er vanzelf een kopie naar je iCloud Drive (map Carom Tracker), als iCloud Drive aan staat. Terugzetten: Info → Importeer data en kies het bestand in iCloud Drive.")]:[])]
  ];
  return(
    <div onClick={onClose} style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.85)",zIndex:300,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"20px 14px",overflowY:"auto"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:16,padding:"18px 16px",maxWidth:420,width:"100%"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{fontSize:20,fontWeight:"bold",color:GOUD}}>ℹ️ {t("Zo werkt de app")}</div>
          <button onClick={onClose} style={{background:"none",border:"1px solid "+KBDR,borderRadius:8,color:WIT,fontSize:16,padding:"4px 12px",cursor:"pointer",fontFamily:"inherit"}}>✕</button>
        </div>
        {blokken.map(function(b){
          return(
            <div key={b[1]} style={{background:"rgba(0,0,0,0.2)",borderRadius:10,padding:"10px 12px",marginBottom:10}}>
              <div style={{fontSize:16,color:GOUD,fontWeight:"bold",marginBottom:6,display:"flex",alignItems:"center",gap:6}}>
                {b[0]==="logo"?<Logo maat={20}/>:<span>{b[0]}</span>}<span>{b[1]}</span>
              </div>
              {b[2].map(function(r,i){
                return <div key={i} style={{fontSize:15,color:WIT,lineHeight:1.5,marginBottom:i<b[2].length-1?6:0,paddingLeft:12,position:"relative"}}><span style={{position:"absolute",left:0,color:GOUD}}>•</span>{r}</div>;
              })}
            </div>
          );
        })}
        <button className="plusmin-btn" onClick={onClose} style={{width:"100%",padding:13,background:"linear-gradient(135deg,"+GOUD+","+GOUDL+")",border:"none",borderRadius:12,color:G,fontSize:16,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"}}>{t("Sluiten")}</button>
      </div>
    </div>
  );
}

// Partij van een wedstrijdbriefje (Spelen → 📷): de speler stuurt een foto met BRIEFJE_PROMPT naar zijn eigen
// AI-chat en plakt het antwoord hier. leesBriefje() leest het, controleerBriefje() vergelijkt elke beurt met de
// lopende totalen op het briefje. In het controlescherm kies je je kolom, verbeter je cijfers en vul je datum,
// tafel en doel aan; pas bij Opslaan komt de partij erbij (via onOpslaan).
function BriefjeImport({discipline,tafelStandaard,onOpslaan,onClose}){
  const [stap,setStap]=useState("plakken");
  const [tekst,setTekst]=useState("");
  const [fout,setFout]=useState("");
  const [gekopieerd,setGekopieerd]=useState(false);
  const [gelezen,setGelezen]=useState(null);
  const [spelerIdx,setSpelerIdx]=useState(0);
  const [beurten,setBeurten]=useState([]); // per beurt {nr,car,totaal,gemist,goed}
  // Acquit: links begon met de acquit (beurt 1), rechts heeft hem als laatste beurt. "geen" = niet aanvullen.
  const [acquit,setAcquit]=useState("eerste");
  const [openBeurt,setOpenBeurt]=useState(null); // beurt waarvan de opmerkingen open staan
  const [aangevuld,setAangevuld]=useState(0); // aantal beurten aangevuld tot het aantal van de tegenstander
  const vandaag=new Date();
  const tweeCijfers=function(n){return("0"+n).slice(-2);};
  const [datum,setDatum]=useState(vandaag.getFullYear()+"-"+tweeCijfers(vandaag.getMonth()+1)+"-"+tweeCijfers(vandaag.getDate()));
  const [tafel,setTafel]=useState(tafelStandaard||"230");
  const [doel,setDoel]=useState("");

  function kopieerVraag(){
    const klaar=function(){setGekopieerd(true);setTimeout(function(){setGekopieerd(false);},2500);};
    const oud=function(){
      const el=document.createElement("textarea");el.value=t(BRIEFJE_PROMPT);el.setAttribute("readonly","");
      el.style.position="absolute";el.style.left="-9999px";document.body.appendChild(el);el.select();
      try{document.execCommand("copy");}catch(e){}document.body.removeChild(el);klaar();
    };
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t(BRIEFJE_PROMPT)).then(klaar).catch(oud);else oud();
  }
  function kiesSpeler(r,i){
    const s=r.spelers[i];
    setSpelerIdx(i);setOpenBeurt(null);
    setAcquit(i===0?"eerste":"laatste");
    // Beide spelers maken evenveel beurten: mist jouw kolom de laatste beurt(en) (vaak alleen een streepje op het
    // briefje), dan aanvullen met poedels tot het aantal van de tegenstander
    // ... en tot het aantal beurten dat de AI-chat opgaf (BEURTEN:), als dat meer is
    const meeste=Math.max.apply(null,r.spelers.map(function(x){return x.beurten.length;}).concat([r.aantalBeurten||0]));
    const eigen=s.beurten.map(function(b){return{nr:b.nr,car:b.car,totaal:b.totaal,gemist:[],goed:[]};});
    const laatsteTotaal=eigen.reduce(function(t,b){return b.totaal!==null?b.totaal:t;},null);
    for(let n=eigen.length+1;n<=meeste;n++)eigen.push({nr:n,car:0,totaal:laatsteTotaal,gemist:[],goed:[],aangevuld:true});
    setAangevuld(meeste-s.beurten.length);
    setBeurten(eigen);
    setDoel(s.teMaken?String(s.teMaken):"");
  }
  function inlezen(){
    const r=leesBriefje(tekst);
    if(!r){setFout(t("Ik kan hier geen beurten in vinden. Plak het hele antwoord van je AI-chat, met de regels \"SPELER:\" en \"1: … / …\"."));return;}
    setFout("");setGelezen(r);kiesSpeler(r,0);
    if(r.datum&&r.datum.jaar>2000)setDatum(r.datum.jaar+"-"+tweeCijfers(r.datum.maand)+"-"+tweeCijfers(r.datum.dag));
    setStap("controle");
  }
  // Aantal beurten zelf zetten (snelknoppen 20/25/30): aanvullen met poedels of de laatste weghalen
  const zetAantal=function(n){
    if(n<1)return;
    if(n<beurten.length){setBeurten(beurten.slice(0,n));return;}
    const extra=[];const laatste=beurten.reduce(function(t,b){return b.totaal!==null?b.totaal:t;},null);
    for(let i=beurten.length+1;i<=n;i++)extra.push({nr:i,car:0,totaal:laatste,gemist:[],goed:[]});
    setBeurten(beurten.concat(extra));
  };
  const zetCar=function(i,v){setBeurten(beurten.map(function(b,j){return j===i?Object.assign({},b,{car:Math.max(0,v)}):b;}));};
  // Opmerkingen met de acquit erbij: in de acquitbeurt "Acquit" bij Goed (caramboles) of Gemist (poedel)
  const acquitIdx=acquit==="eerste"?0:acquit==="laatste"?beurten.length-1:-1;
  const metAcquit=beurten.map(function(b,i){
    const gemist=(b.gemist||[]).filter(function(l){return l!=="Acquit";}),goed=(b.goed||[]).filter(function(l){return l!=="Acquit";});
    if(i===acquitIdx){if(b.car>0)goed.unshift("Acquit");else gemist.unshift("Acquit");}
    return Object.assign({},b,{gemist:gemist,goed:b.car>0?goed:[]});
  });
  // Opmerkingen kiezen met hetzelfde raster als tijdens het spelen (sleutels G__/P__)
  const wisselOpm=function(i,sleutel){
    const veld=sleutel.indexOf("G__")===0?"gemist":"goed",label=sleutel.slice(3);
    setBeurten(beurten.map(function(b,j){
      if(j!==i)return b;
      const lijst=b[veld]||[];
      return Object.assign({},b,{[veld]:lijst.indexOf(label)!==-1?lijst.filter(function(l){return l!==label;}):lijst.concat([label])});
    }));
  };

  const controle=controleerBriefje(beurten);
  const afwijkend=controle.filter(function(c){return!c.klopt;});
  const totaal=beurten.reduce(function(s,b){return s+b.car;},0);
  const hoogste=beurten.reduce(function(m,b){return Math.max(m,b.car);},0);
  const dec=discipline==="driebanden"?3:2;
  const gem=beurten.length?getalTekst(totaal/beurten.length,dec):"–";
  const doelGetal=parseInt(doel,10); // te maken caramboles van het briefje (niet zichtbaar; wordt als doel bewaard)

  function opslaan(){
    const d=datum.split("-").map(function(x){return parseInt(x,10);});
    const iso=new Date(d[0],d[1]-1,d[2],20,0,0).toISOString();
    onOpslaan({beurten:metAcquit.map(function(b){return{car:b.car,gemist:b.gemist,goed:b.goed};}),datum:iso,tafel:tafel,
      doel:doelGetal>0?doelGetal:beurten.length,doelType:doelGetal>0?"caramboles":"beurten"});
  }

  const knop=function(tekst,klik,stijl){return <button onClick={klik} style={Object.assign({padding:"11px 12px",borderRadius:10,border:"1px solid "+KBDR,background:"none",color:WIT,fontSize:15,cursor:"pointer",fontFamily:"inherit"},stijl||{})}>{tekst}</button>;};
  const goud={background:"linear-gradient(135deg,"+GOUD+","+GOUDL+")",border:"none",color:G,fontWeight:"bold"};
  const kopje=function(tekst){return <div style={{fontSize:12,color:GOUDL,textTransform:"uppercase",letterSpacing:1,margin:"14px 0 6px"}}>{tekst}</div>;};
  const stapRegel=function(nr,tekst){return(
    <div style={{display:"flex",gap:10,marginBottom:8,alignItems:"flex-start"}}>
      <span style={{flexShrink:0,width:24,height:24,borderRadius:"50%",border:"1.5px solid "+GOUD,color:GOUD,fontSize:13,fontWeight:"bold",textAlign:"center",lineHeight:"21px"}}>{nr}</span>
      <span style={{fontSize:14,color:WIT,lineHeight:1.45}}>{tekst}</span>
    </div>
  );};

  return(
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.85)",zIndex:300,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"18px 12px",overflowY:"auto"}}>
      <div style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:16,padding:"16px 14px",maxWidth:440,width:"100%"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,gap:8}}>
          <div style={{fontSize:19,fontWeight:"bold",color:GOUD}}>📷 {t("Partij van een briefje")}</div>
          <button onClick={onClose} aria-label="Sluiten" style={{background:"none",border:"1px solid "+KBDR,borderRadius:8,color:WIT,fontSize:16,padding:"4px 12px",cursor:"pointer",fontFamily:"inherit"}}>✕</button>
        </div>

        {stap==="plakken"&&<>
          {stapRegel(1,t("Maak een foto van het wedstrijdbriefje, zo recht en scherp mogelijk."))}
          {stapRegel(2,t("Tik hieronder op Kopieer de vraag. Open je eigen AI-chat (bijvoorbeeld ChatGPT of Claude), voeg de foto toe, plak de vraag en verstuur."))}
          {stapRegel(3,t("Kopieer het antwoord, plak het in het vak hieronder en tik op Inlezen. Daarna controleer je alles voordat het wordt opgeslagen."))}
          {knop(gekopieerd?"✓ "+t("Vraag gekopieerd"):"📋 "+t("Kopieer de vraag"),kopieerVraag,{width:"100%",marginTop:4,borderColor:GOUD,color:GOUD})}
          <textarea value={tekst} onChange={function(e){setTekst(e.target.value);}} placeholder={t("Plak hier het antwoord")}
            style={{width:"100%",minHeight:150,marginTop:12,padding:10,borderRadius:10,border:"1px solid "+KBDR,background:"rgba(0,0,0,0.3)",color:WIT,fontSize:14,fontFamily:"Menlo,monospace",lineHeight:1.4,resize:"vertical"}}/>
          {fout&&<div style={{fontSize:13,color:ROOD,marginTop:6,lineHeight:1.4}}>{fout}</div>}
          <div style={{display:"flex",gap:8,marginTop:12}}>
            {knop(t("Annuleer"),onClose,{flex:1})}
            {knop(t("Inlezen"),inlezen,Object.assign({flex:2},goud,tekst.trim()?{}:{opacity:0.5}))}
          </div>
          <div style={{fontSize:11,color:WITD,opacity:0.75,marginTop:10,lineHeight:1.4}}>{t("De app stuurt zelf niets naar internet; de foto gaat alleen naar je eigen AI-chat.")}</div>
        </>}

        {stap==="controle"&&gelezen&&<>
          {gelezen.spelers.length>1&&<>
            {kopje(t("Welke kolom is van jou?"))}
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {gelezen.spelers.map(function(s,i){const aan=i===spelerIdx;return(
                <button key={i} onClick={function(){kiesSpeler(gelezen,i);}} style={{flex:1,minWidth:110,padding:"9px 8px",borderRadius:10,cursor:"pointer",fontFamily:"inherit",fontSize:15,
                  background:aan?"linear-gradient(180deg,var(--c-2d4a1e),var(--c-1e3a1e))":"none",border:"1px solid "+(aan?GOUD:KBDR),color:aan?GOUD:WIT,fontWeight:aan?"bold":"normal"}}>
                  {s.naam}<div style={{fontSize:11,color:WITD,fontWeight:"normal"}}>{t("{n} beurten",{n:s.beurten.length})}{s.teMaken?" · "+t("te maken {n}",{n:s.teMaken}):""}</div>
                </button>);})}
            </div>
          </>}

          {/* Samenvatting en controle */}
          <div style={{marginTop:12,background:"rgba(0,0,0,0.25)",borderRadius:10,padding:"10px 12px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:4,textAlign:"center"}}>
            {[[t("car."),totaal],[t("beurten"),beurten.length],[t("gem."),gem],[t("hoogste"),hoogste]].map(function(x){return(
              <div key={x[0]}><div style={{fontSize:18,fontWeight:"bold",color:WIT}}>{x[1]}</div><div style={{fontSize:11,color:WITD}}>{x[0]}</div></div>);})}
          </div>
          <div style={{marginTop:8,fontSize:13,lineHeight:1.4,color:afwijkend.length?GOUDL:GRNT}}>
            {afwijkend.length
              ?"⚠️ "+(afwijkend.length>1?t("{n} beurten wijken af van de totalen op het briefje. Controleer ze met de foto, of tik op het voorstel.",{n:afwijkend.length}):t("1 beurt wijkt af van de totalen op het briefje. Controleer hem met de foto, of tik op het voorstel."))
              :"✓ "+t("Alle beurten kloppen met de totalen op het briefje.")}
          </div>

          {/* Aantal beurten: telt de AI-chat een streep in de laatste beurt niet mee, dan hier met één tik goedzetten */}
          <div style={{marginTop:10,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
            <span style={{fontSize:13,color:WIT,marginRight:2}}>{t("Aantal beurten:")} <b style={{color:GOUD}}>{beurten.length}</b></span>
            {[20,25,30].map(function(n){const aan=beurten.length===n;return(
              <button key={n} onClick={function(){zetAantal(n);}} style={{padding:"5px 10px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",fontSize:14,
                background:aan?"var(--c-2d4a1e)":"none",border:"1px solid "+(aan?GOUD:KBDR),color:aan?GOUD:WITD,fontWeight:aan?"bold":"normal"}}>{n}</button>);})}
          </div>
          {kopje(t("Beurten"))}
          {aangevuld>0&&<div style={{fontSize:12,color:GOUDL,marginBottom:6,lineHeight:1.4}}>
            ℹ️ {aangevuld===1?t("De laatste beurt ontbrak in je kolom; aangevuld als poedel tot {n} beurten, evenveel als je tegenstander. Klopt dat niet, haal hem weg met \"− laatste beurt\".",{n:beurten.length}):t("De laatste {a} beurten ontbraken in je kolom; aangevuld als poedel tot {n} beurten, evenveel als je tegenstander. Klopt dat niet, haal ze weg met \"− laatste beurt\".",{a:aangevuld,n:beurten.length})}
          </div>}
          <div style={{fontSize:12,color:WITD,marginBottom:6,lineHeight:1.4}}>{t("Tik op een beurtnummer (✎) om opmerkingen toe te voegen, net als tijdens het spelen.")}</div>
          <div style={{display:"flex",fontSize:10,color:WITD,textTransform:"uppercase",letterSpacing:0.5,padding:"0 4px 4px"}}>
            <span style={{width:44}}>{t("beurt")}</span><span style={{flex:1,textAlign:"center"}}>{t("caramboles")}</span><span style={{width:44,textAlign:"right"}}>{t("briefje")}</span><span style={{width:62}}></span>
          </div>
          <div style={{border:"1px solid "+KBDR,borderRadius:10,overflow:"hidden"}}>
            {controle.map(function(c,i){
              const rond={width:30,height:30,borderRadius:"50%",border:"1.5px solid "+GOUD,background:"none",color:GOUD,fontSize:17,lineHeight:"26px",padding:0,cursor:"pointer",fontFamily:"inherit"};
              const b=metAcquit[i],open=openBeurt===i,opm=b.gemist.length+b.goed.length;
              const sel=new Set(b.gemist.map(function(l){return"G__"+l;}).concat(b.goed.map(function(l){return"P__"+l;})));
              return(
                <div key={c.nr} style={{background:c.klopt?(open?"rgba(201,168,76,0.08)":i%2?"rgba(255,255,255,0.03)":"none"):"rgba(224,85,85,0.16)",borderTop:i?"1px solid rgba(255,255,255,0.05)":"none"}}>
                  <div style={{display:"flex",alignItems:"center",padding:"6px 8px",gap:4}}>
                    {/* Beurtnummer + opmerkingen: tik om opmerkingen te kiezen */}
                    <button onClick={function(){setOpenBeurt(open?null:i);}} aria-label={"Opmerkingen beurt "+c.nr}
                      style={{width:44,textAlign:"left",background:"none",border:"none",padding:0,cursor:"pointer",fontFamily:"inherit",color:WITD,fontSize:13}}>
                      {c.nr} <span style={{fontSize:12,color:opm?GOUDL:"rgba(255,255,255,0.35)"}}>{open?"▴":"✎"}</span>
                    </button>
                    <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
                      <button onClick={function(){zetCar(i,c.car-1);}} style={rond} aria-label="min">−</button>
                      <span style={{width:28,textAlign:"center",fontSize:18,fontWeight:"bold",color:c.car===0?WITD:beurtKleur(c.car,discipline)}}>{c.car===0?"–":c.car}</span>
                      <button onClick={function(){zetCar(i,c.car+1);}} style={rond} aria-label="plus">+</button>
                    </div>
                    <span style={{width:44,textAlign:"right",fontSize:13,color:WITD}}>{c.totaal===null?"":c.totaal}</span>
                    <span style={{width:62,textAlign:"right"}}>
                      {c.klopt?<span style={{color:GRNT,fontSize:14}}>✓</span>
                        :<button onClick={function(){zetCar(i,c.verwacht);}} style={{fontSize:12,padding:"4px 6px",borderRadius:6,border:"1px solid "+GOUDL,background:"none",color:GOUDL,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"}}>→ {c.verwacht}</button>}
                    </span>
                  </div>
                  {opm>0&&!open&&<div onClick={function(){setOpenBeurt(i);}} style={{padding:"0 8px 6px 52px",fontSize:11,lineHeight:1.4,cursor:"pointer"}}>
                    {b.goed.length>0&&<span style={{color:GRNT}}>✓ {b.goed.join(", ")} </span>}
                    {b.gemist.length>0&&<span style={{color:ROOD}}>✗ {b.gemist.join(", ")}</span>}
                  </div>}
                  {open&&<div style={{padding:"2px 0 8px",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
                    <div style={{fontSize:12,color:ROOD,padding:"6px 12px 0"}}>{c.car===0?t("Waardoor was het een poedel?"):t("Waardoor eindigde de serie?")}</div>
                    <OpmGrid lijst={opmLijst("gemist",discipline).filter(function(o){return o.label!=="Acquit";})} prefix="G__" kleur={ROOD} geselecteerd={sel} toggle={function(k){wisselOpm(i,k);}}/>
                    {c.car>0&&<>
                      <div style={{fontSize:12,color:GRNT,padding:"2px 12px 0"}}>{t("Wat ging goed?")}</div>
                      <OpmGrid lijst={opmLijst("goed",discipline).filter(function(o){return o.label!=="Acquit";})} prefix="P__" kleur={GRNT} geselecteerd={sel} toggle={function(k){wisselOpm(i,k);}}/>
                    </>}
                    {i===acquitIdx&&<div style={{fontSize:11,color:WITD,padding:"0 12px"}}>🎬 {c.car>0?t("Acquit staat er automatisch bij (goed); wijzigen kan bij Acquit hieronder."):t("Acquit staat er automatisch bij (gemist); wijzigen kan bij Acquit hieronder.")}</div>}
                    <div style={{padding:"6px 12px 0"}}>{knop(t("Klaar"),function(){setOpenBeurt(null);},{width:"100%",padding:"8px",fontSize:14,borderColor:GOUD,color:GOUD})}</div>
                  </div>}
                </div>
              );
            })}
          </div>
          <div style={{display:"flex",gap:8,marginTop:8}}>
            {knop("+ "+t("beurt"),function(){setBeurten(beurten.concat([{nr:beurten.length+1,car:0,totaal:null}]));},{flex:1,fontSize:14,padding:"8px"})}
            {knop("− "+t("laatste beurt"),function(){if(beurten.length>1)setBeurten(beurten.slice(0,-1));},{flex:1,fontSize:14,padding:"8px",opacity:beurten.length>1?1:0.4})}
          </div>

          {kopje(t("Partij"))}
          <label style={{display:"block",fontSize:12,color:WITD}}>{t("Datum")}
            <input type="date" value={datum} onChange={function(e){setDatum(e.target.value);}}
              style={{display:"block",width:"100%",boxSizing:"border-box",marginTop:4,padding:"10px 10px",borderRadius:8,border:"1px solid "+KBDR,background:"rgba(0,0,0,0.3)",color:WIT,fontSize:16,fontFamily:"inherit",colorScheme:"dark",minHeight:44}}/>
          </label>
          <div style={{fontSize:12,color:WITD,margin:"10px 0 4px"}}>{t("Tafel")}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>
            {Object.keys(TAFELS).map(function(k){const aan=k===tafel;return(
              <button key={k} onClick={function(){setTafel(k);}} style={{padding:"8px 2px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",fontSize:15,
                background:aan?"var(--c-2d4a1e)":"none",border:"1px solid "+(aan?GOUD:KBDR),color:aan?GOUD:WITD,fontWeight:aan?"bold":"normal"}}>{TAFELS[k].label}</button>);})}
          </div>
          <div style={{fontSize:12,color:WITD,margin:"12px 0 4px"}}>🎬 {t("Acquit")} {gelezen.spelers.length>1?(spelerIdx===0?t("(je stond links)"):t("(je stond rechts)")):""}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6}}>
            {[["eerste",t("Beurt {n}",{n:1})],["laatste",t("Laatste beurt")],["geen",t("Niet")]].map(function(x){const aan=acquit===x[0];return(
              <button key={x[0]} onClick={function(){setAcquit(x[0]);}} style={{padding:"8px 2px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",fontSize:13,
                background:aan?"var(--c-2d4a1e)":"none",border:"1px solid "+(aan?GOUD:KBDR),color:aan?GOUD:WITD,fontWeight:aan?"bold":"normal"}}>{x[1]}</button>);})}
          </div>
          {acquitIdx>=0&&beurten[acquitIdx]&&<div style={{fontSize:12,marginTop:4,color:beurten[acquitIdx].car>0?GRNT:ROOD}}>
            {t("Beurt {n}",{n:acquitIdx+1})}: {beurten[acquitIdx].car>0?"✓ "+t("acquit gelukt ({n})",{n:beurten[acquitIdx].car}):"✗ "+t("acquit gemist (poedel)")}
          </div>}
          <div style={{fontSize:12,color:WITD,marginTop:8}}>{t("Discipline:")} <span style={{color:WIT}}>{DISCIPLINES[discipline].naam}</span> {t("(de discipline die nu bovenaan gekozen is)")}</div>

          <div style={{display:"flex",gap:8,marginTop:16}}>
            {knop(t("Terug"),function(){setStap("plakken");},{flex:1})}
            {knop(afwijkend.length?t("Toch opslaan"):t("Partij opslaan"),opslaan,Object.assign({flex:2},goud))}
          </div>
        </>}
      </div>
    </div>
  );
}

function SeizoenArchief({seizoenen,alleP,discipline,onClose,onOngedaan,onVerhaal}){
  const spel=useContext(SpelContext);
  // Samenvoegen staat hier (niet direct onder de knoppen in Stats), met bevestiging: minder kans op per ongeluk
  const [confOngedaan,setConfOngedaan]=useState(false);
  const afgesloten=seizoenen.filter(function(s){return s.eindDatum!==null;});
  const huidig=seizoenen[seizoenen.length-1];
  return(
    <div onClick={onClose} style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.75)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:20,cursor:"pointer"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:18,padding:"18px 16px",maxWidth:380,width:"100%",maxHeight:"calc(85vh / var(--zoom,1))",overflowY:"auto",boxShadow:"0 10px 40px rgba(0,0,0,0.6)"}}>
        <div style={{fontSize:15,fontWeight:"bold",color:GOUD,marginBottom:4,textAlign:"center"}}>{t("Seizoensarchief")}</div>
        <div style={{fontSize:12,color:WITD,textAlign:"center",marginBottom:14}}>{t("Elke afgesloten periode, met de eindstand van dat seizoen")}</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {seizoenen.filter(function(s){return s.eindDatum!==null;}).slice().reverse().map(function(s){
            const stats=berekenSeizoenStats(alleP,s,discipline,!spel,{});
            return(
              <div key={s.id} style={{background:"rgba(0,0,0,0.2)",border:"1px solid "+KBDR,borderRadius:10,padding:"10px 12px"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,"+stats.niveau.kleur+"cc,"+stats.niveau.kleur+"33)",border:"2px solid "+stats.niveau.kleur,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>
                    {stats.niveau.emoji}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:14,fontWeight:"bold",color:WIT}}>{seizoenNaam(s)}</div>
                    <div style={{fontSize:11,color:WITD}}>
                      {s.startDatum?new Date(s.startDatum).toLocaleDateString(taalLocale(),{day:"numeric",month:"short",year:"numeric"}):t("begin")} – {new Date(s.eindDatum).toLocaleDateString(taalLocale(),{day:"numeric",month:"short",year:"numeric"})}
                    </div>
                  </div>
                </div>
                <div style={{fontSize:13,color:WITD}}>
                  {t("{n} partijen · gem {g}",{n:stats.aantalPartijen,g:getalTekst(stats.gemiddelde,discipline==="driebanden"?3:2)})} · {spel&&<>{stats.badgePunten}pt · </>}<span style={{color:stats.niveau.kleur,fontWeight:"bold"}}>{stats.niveau.naam}</span>
                </div>
                {onVerhaal&&<button onClick={function(){onVerhaal(s);}} style={{marginTop:8,padding:"6px 12px",background:"none",border:"1px solid "+GOUD,borderRadius:8,color:GOUD,cursor:"pointer",fontFamily:"inherit",fontSize:13}}>🎬 {t("Bekijk dit seizoen")}</button>}
                {stats.aantalDrops>0&&<div style={{fontSize:11,color:WITD,opacity:0.8,marginTop:2}}>{t("Gemiddelde")} {gemUitleg(stats,discipline==="driebanden"?3:2,t(" van dit seizoen"))}</div>}
              </div>
            );
          })}
        </div>
        {onOngedaan&&afgesloten.length>0&&(!confOngedaan
          ?<button onClick={function(){setConfOngedaan(true);}} style={{display:"block",margin:"14px auto 0",padding:"4px 0",background:"none",border:"none",color:WITD,cursor:"pointer",fontSize:12,fontFamily:"inherit",textDecoration:"underline",opacity:0.75}}>Laatste seizoensgrens ongedaan maken</button>
          :<div style={{marginTop:12,background:"rgba(0,0,0,0.25)",border:"1px solid "+KBDR,borderRadius:8,padding:"9px 10px"}}>
            <div style={{fontSize:13,color:WITD,marginBottom:8,lineHeight:1.4}}>{t("{a} en {b} weer samenvoegen tot één lopend seizoen?",{a:seizoenNaam(huidig),b:seizoenNaam(afgesloten[afgesloten.length-1])})}</div>
            <div style={{display:"flex",gap:6}}>
              <button onClick={onOngedaan} style={{flex:1,padding:8,background:"var(--c-2d4a1e)",border:"none",borderRadius:6,color:GOUD,cursor:"pointer",fontFamily:"inherit",fontSize:13}}>{t("Ja, samenvoegen")}</button>
              <button onClick={function(){setConfOngedaan(false);}} style={{flex:1,padding:8,background:"none",border:"1px solid "+KBDR,borderRadius:6,color:WITD,cursor:"pointer",fontFamily:"inherit",fontSize:13}}>{t("Annuleer")}</button>
            </div>
          </div>)}
        <div onClick={onClose} style={{textAlign:"center",marginTop:14,fontSize:13,color:WITD,opacity:0.7,cursor:"pointer",padding:"6px 0"}}>{t("Tik om te sluiten")}</div>
      </div>
    </div>
  );
}

function BadgeCatalogus({discipline,onClose}){
  const BADGE_CATALOGUS=bouwBadgeCatalogus(discipline);
  const categorieen=[];
  BADGE_CATALOGUS.forEach(function(b){if(categorieen.indexOf(b.categorie)===-1)categorieen.push(b.categorie);});
  return(
    <div onClick={onClose} style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.75)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:20,cursor:"pointer"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:18,padding:"18px 16px",maxWidth:400,width:"100%",maxHeight:"calc(85vh / var(--zoom,1))",overflowY:"auto",boxShadow:"0 10px 40px rgba(0,0,0,0.6)"}}>
        <div style={{fontSize:15,fontWeight:"bold",color:GOUD,marginBottom:4,textAlign:"center"}}>{t("Alle badges")}</div>
        <div style={{fontSize:12,color:WITD,textAlign:"center",marginBottom:14}}>{t("Elke badge die je kunt verdienen, en wat ervoor nodig is")}</div>
        {categorieen.map(function(cat){
          return(
            <div key={cat} style={{marginBottom:14}}>
              <div style={{fontSize:12,color:GOUD,textTransform:"uppercase",letterSpacing:1,marginBottom:6,borderBottom:"1px solid "+KBDR,paddingBottom:4}}>{t(cat)}</div>
              {BADGE_CATALOGUS.filter(function(b){return b.categorie===cat;}).map(function(b){
                return(
                  <div key={b.label} style={{display:"flex",alignItems:"flex-start",gap:8,padding:"6px 0"}}>
                    <span style={{fontSize:18,flexShrink:0}}>{b.emoji}</span>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",justifyContent:"space-between",gap:8}}>
                        <span style={{fontSize:13,fontWeight:"bold",color:WIT}}>{badgeLabel(b.label)}</span>
                        <span style={{fontSize:12,color:GOUD,flexShrink:0}}>{b.punten}</span>
                      </div>
                      <div style={{fontSize:12,color:WITD,marginTop:1}}>{b.uitleg}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
        <div onClick={onClose} style={{textAlign:"center",marginTop:6,fontSize:13,color:WITD,opacity:0.7,cursor:"pointer",padding:"6px 0"}}>{t("Tik om te sluiten")}</div>
      </div>
    </div>
  );
}

// Klasse-overzicht (knop rechtsboven): je klasse, waarop je vorm gebaseerd is (10/20/30/alle) en je doel, alles op één plek.
// mijnDoel/openDoel/vormVenster/setVormVenster zijn optioneel (vanuit Dash → Punten alleen de klassen).
// Met alleP: tafels kiezen (TafelKeuze); dan klasse, vorm en de lijst voor alleen die tafels. Het doel blijft over alle tafels.
function NiveauOverzicht({niveau:niveauAlle,discipline,onClose,mijnDoel,openDoel,vormVenster,setVormVenster,schrappen,setSchrappen,alleP,schrapt}){
  const [tafelKeuze,setTafelKeuze]=useState([]);
  const [watAls,setWatAls]=useState(0); // "wat als": zoveel slechtste partijen niet meetellen (alleen kijken)
  const gespeeld=alleP?gespeeldeTafels(alleP):[];
  const tafelSel=tafelSelectie(gespeeld,tafelKeuze);
  const niveau=useMemo(function(){
    if(tafelSel==="alle")return niveauAlle;
    return berekenVolledigNiveau(alleP.filter(function(p){return tafelSel.indexOf(p.tafel||"230")!==-1;}),discipline,schrapt,vormVenster||20);
  },[niveauAlle,tafelSel.toString(),alleP,discipline,schrapt,vormVenster]);
  const niveaus=(DISCIPLINES[discipline]||DISCIPLINES.libre).niveaus;
  const decimalen=discipline==="driebanden"?3:2;
  return(
    <div onClick={onClose} style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.75)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:20,cursor:"pointer"}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:18,padding:"18px 16px",maxWidth:380,width:"100%",maxHeight:"calc(85vh / var(--zoom,1))",overflowY:"auto",boxShadow:"0 10px 40px rgba(0,0,0,0.6)"}}>
        {alleP&&<TafelKeuze gespeeld={gespeeld} keuze={tafelKeuze} setKeuze={setTafelKeuze}/>}
        <NiveauKaart niveau={niveau} discipline={discipline}/>
        {tafelSel!=="alle"&&<div data-overzicht-tafel style={{fontSize:11,color:GOUDL,marginTop:6,textAlign:"center"}}>{t("Alleen je partijen op de {tafel}. Je niveau bovenin de app gaat over alle tafels.",{tafel:tafelLabels(tafelSel)})}</div>}
        {setVormVenster&&<div style={{marginTop:12}}>
          <div style={{fontSize:13,color:WITD,marginBottom:6}}>{t("Je vorm (en klasse) volgt je laatste:")}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>
            {[[10,"10"],[20,"20"],[30,"30"],["alles",t("Alle")]].map(function(x){
              const actief=vormVenster===x[0];
              return <button key={x[1]} onClick={function(){if(!actief)setVormVenster(x[0]);}}
                style={{padding:"8px 0",background:actief?"var(--c-2d4a1e)":"none",border:"1px solid "+(actief?GOUD:KBDR),borderRadius:8,color:actief?GOUD:WITD,cursor:"pointer",fontFamily:"inherit",fontSize:14}}>{x[1]}</button>;
            })}
          </div>
          <div style={{fontSize:12,color:WITD,marginTop:4,textAlign:"center"}}>{t("partijen")}</div>
        </div>}
        {/* Schrappen (alleen met het spelelement aan): uit = alle partijen tellen; bij Alle is je vorm dan je moyenne */}
        {setSchrappen&&schrappen!==null&&schrappen!==undefined&&<div style={{marginTop:12}}>
          <div style={{fontSize:13,color:WITD,marginBottom:6}}>{t("Slechtste partijen schrappen met je punten:")}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
            {[[true,t("Aan")],[false,t("Uit")]].map(function(x){
              const actief=schrappen===x[0];
              return <button key={x[1]} onClick={function(){if(!actief)setSchrappen(x[0]);}}
                style={{padding:"8px 0",background:actief?"var(--c-2d4a1e)":"none",border:"1px solid "+(actief?GOUD:KBDR),borderRadius:8,color:actief?GOUD:WITD,cursor:"pointer",fontFamily:"inherit",fontSize:14}}>{x[1]}</button>;
            })}
          </div>
          <div style={{fontSize:12,color:WITD,marginTop:4,lineHeight:1.4}}>
            {schrappen?t("Per {n} verdiende punten valt je slechtste partij weg (hoogstens 1 op de 10).",{n:PUNTEN_PER_DROP}):t("Alle partijen tellen mee; je punten en badges blijven gewoon.")}
          </div>
        </div>}
        {/* Wat als (alleen als er niets met punten geschrapt wordt): kijken wat je vorm zonder je slechtste partijen zou zijn */}
        {alleP&&!schrapt&&(function(){
          const set=tafelSel==="alle"?alleP:alleP.filter(function(x){return tafelSel.indexOf(x.tafel||"230")!==-1;});
          if(set.length<4)return null;
          const r=watAls?vormZonderSlechtste(set,vormVenster||20,watAls):null;
          return <div data-wat-als style={{marginTop:12}}>
            <div style={{fontSize:13,color:WITD,marginBottom:6}}>{t("Wat als je slechtste partijen niet meetellen?")}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>
              {[0,1,2,3].map(function(n){
                const actief=watAls===n;
                return <button key={n} onClick={function(){setWatAls(n);}}
                  style={{padding:"8px 0",background:actief?"var(--c-2d4a1e)":"none",border:"1px solid "+(actief?GOUD:KBDR),borderRadius:8,color:actief?GOUD:WITD,cursor:"pointer",fontFamily:"inherit",fontSize:14}}>{n}</button>;
              })}
            </div>
            {r&&<div data-wat-als-uitkomst style={{marginTop:8,textAlign:"center"}}>
              <div style={{fontSize:20,fontWeight:"bold",color:GOUD}}>{getalTekst(r.gem,decimalen)} · {bepaalNiveau(r.gem,discipline).huidig.naam}</div>
              <div style={{fontSize:12,color:WITD,marginTop:2,lineHeight:1.4}}>{r.weg===1?t("zonder je slechtste partij"):t("zonder je {n} slechtste partijen",{n:r.weg})}. {t("Alleen om te kijken: je klasse verandert er niet door.")}</div>
            </div>}
          </div>;
        })()}
        {openDoel&&<div style={{marginTop:12}}>
          {mijnDoel
            ?<DoelRing doel={mijnDoel} vorm={niveauAlle.effectiefGemiddelde} discipline={discipline} onWijzig={openDoel}/>
            :<button onClick={openDoel} style={{width:"100%",padding:"11px 12px",background:"none",border:"1px dashed "+GOUD,borderRadius:12,color:GOUD,cursor:"pointer",fontFamily:"inherit",fontSize:14}}>🎯 {t("Stel een doel")}</button>}
        </div>}
        <div style={{fontSize:13,fontWeight:"bold",color:GOUD,marginTop:16,marginBottom:8,textAlign:"center",textTransform:"uppercase",letterSpacing:1}}>{t("Alle niveaus")} — {(DISCIPLINES[discipline]||DISCIPLINES.libre).naam}</div>
        {discipline==="vierbal"&&<div style={{fontSize:12,color:WITD,textAlign:"center",lineHeight:1.45,marginBottom:8}}>{t("Koreaanse handicap: met handicap 150 maak je 15 caramboles (1 carambole = 10 punten). De grenzen zijn een schatting: handicap ÷ 200 als gemiddelde per beurt.")}</div>}
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {niveaus.map(function(n,i){
            const bereikt=i<niveau.index;
            const isHuidig=i===niveau.index;
            const toekomstig=i>niveau.index;
            return(
              <div key={n.naam} style={{display:"flex",alignItems:"center",gap:10,background:isHuidig?"rgba(201,168,76,0.12)":"transparent",border:"1px solid "+(isHuidig?GOUD:KBDR),borderRadius:10,padding:"8px 10px",opacity:toekomstig?0.6:1}}>
                <div style={{width:38,height:38,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,"+n.kleur+"cc,"+n.kleur+"33)",border:"2px solid "+n.kleur,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
                  {n.emoji}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:"bold",color:isHuidig?GOUD:WIT}}>{n.naam}{isHuidig&&<span style={{fontSize:12,color:WITD,fontWeight:"normal"}}> — {t("jouw niveau")}</span>}</div>
                  <div style={{fontSize:12,color:WITD}}>{t("vanaf gemiddelde {g}",{g:getalTekst(n.gemDrempel,decimalen)})}</div>
                </div>
                <div style={{fontSize:14}}>{bereikt?"✅":toekomstig?"🔒":""}</div>
              </div>
            );
          })}
        </div>
        <div onClick={onClose} style={{textAlign:"center",marginTop:14,fontSize:13,color:WITD,opacity:0.7,cursor:"pointer",padding:"6px 0"}}>{t("Tik om te sluiten")}</div>
      </div>
    </div>
  );
}

// Opmerkingen van een opgeslagen partij achteraf aanvullen of wijzigen (Log/Stats → partij → ✎ Opmerkingen aanvullen).
// Werkt als tijdens het spelen: lijst met beurten → tik een beurt → stap 1 "Waardoor eindigde de serie?" → stap 2 "Wat
// ging goed?" (niet bij een poedel) → Klaar = terug naar de lijst. Pas in de lijst sla je alles in één keer op.
// Zelf getypte opmerkingen blijven gewoon staan.
function OpmerkingenBewerken({partij,discipline,onOpslaan,onClose}){
  const [beurten,setBeurten]=useState(function(){return partij.beurten.map(function(b){return Object.assign({},b,{gemist:(b.gemist||[]).slice(),goed:(b.goed||[]).slice()});});});
  const [stap,setStap]=useState(null); // null = lijst, anders {i, soort:"gemist"|"goed"}
  const gewijzigd=JSON.stringify(beurten.map(function(b){return[b.gemist,b.goed];}))!==JSON.stringify(partij.beurten.map(function(b){return[b.gemist||[],b.goed||[]];}));
  const wissel=function(i,sleutel){
    setBeurten(function(oud){return oud.map(function(b,j){
      if(j!==i)return b;
      const gem=sleutel.indexOf("G__")===0,label=sleutel.slice(3),lijst=(gem?b.gemist:b.goed).slice(),k=lijst.indexOf(label);
      if(k===-1)lijst.push(label);else lijst.splice(k,1);
      return Object.assign({},b,gem?{gemist:lijst}:{goed:lijst});
    });});
  };
  const metOpm=beurten.filter(function(b){return b.gemist.length+b.goed.length>0;}).length;
  const knopStijl=function(hoofd,kleur){return hoofd
    ?{flex:1,padding:13,background:"linear-gradient(135deg,"+(kleur||GOUD)+","+(kleur===GRNT?"#66bb6a":GOUDL)+")",border:"none",borderRadius:10,color:kleur===GRNT?WIT:G,fontSize:15,fontWeight:"bold",cursor:"pointer",fontFamily:"inherit"}
    :{padding:"13px 14px",background:"none",border:"1px solid "+KBDR,borderRadius:10,color:WITD,fontSize:14,cursor:"pointer",fontFamily:"inherit"};};
  const onderbalk={display:"flex",gap:8,padding:"10px 12px",borderTop:"1px solid "+KBDR,flexShrink:0,background:"var(--c-152015)"};
  const b=stap?beurten[stap.i]:null;
  return(
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.85)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:"14px 10px"}}>
      <div data-opm-bewerken="" style={Object.assign({background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:16,maxWidth:440,width:"100%",
        maxHeight:"calc(92vh / var(--zoom,1))",display:"flex",flexDirection:"column",overflow:"hidden"},stap?{height:"calc(92vh / var(--zoom,1))"}:null)}>
        {!stap&&<>
          <div style={{padding:"14px 14px 8px",borderBottom:"1px solid "+KBDR,flexShrink:0}}>
            <div style={{fontSize:16,fontWeight:"bold",color:GOUD}}>✎ {t("Opmerkingen aanvullen")}</div>
            <div style={{fontSize:12,color:WITD,marginTop:2}}>{fmtDatum(partij.datum)} · {tafelLabel(partij.tafel||"230")} · {t("{a} van {b} beurten met opmerking. Tik op een beurt.",{a:metOpm,b:beurten.length})}</div>
          </div>
          <div style={{flex:1,minHeight:0,overflowY:"auto"}}>
            {beurten.map(function(bt,i){
              const opm=bt.gemist.length+bt.goed.length;
              return(
                <div key={i} data-beurt-rij="" onClick={function(){setStap({i:i,soort:"gemist"});}}
                  style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",cursor:"pointer",borderTop:i?"1px solid rgba(255,255,255,0.06)":"none"}}>
                  <span style={{width:26,fontSize:13,color:WITD}}>{i+1}</span>
                  <span style={{width:30,fontSize:18,fontWeight:"bold",color:bt.caramboles===0?"#e08055":beurtKleur(bt.caramboles,discipline)}}>{bt.caramboles}</span>
                  <span style={{flex:1,minWidth:0,fontSize:12,lineHeight:1.35}}>
                    {bt.goed.length>0&&<span style={{color:GRNT}}>✓ {bt.goed.map(function(l){return t(l);}).join(", ")} </span>}
                    {bt.gemist.length>0&&<span style={{color:ROOD}}>✗ {bt.gemist.map(function(l){return t(l);}).join(", ")}</span>}
                    {opm===0&&<span style={{color:"rgba(255,255,255,0.3)"}}>{t("geen opmerking")}</span>}
                  </span>
                  <span style={{color:GOUDL,fontSize:14}}>✎</span>
                </div>
              );
            })}
          </div>
          <div style={onderbalk}>
            <button onClick={function(){if(gewijzigd)onOpslaan(partij.id,beurten);onClose();}} style={knopStijl(true)}>{gewijzigd?t("Opslaan"):t("Sluiten")}</button>
            {gewijzigd&&<button onClick={onClose} style={knopStijl(false)}>{t("Annuleer")}</button>}
          </div>
        </>}
        {stap&&<>
          <div style={{padding:"12px 14px 8px",borderBottom:"1px solid "+KBDR,flexShrink:0}}>
            <div style={{fontSize:12,color:WITD}}>{t("Beurt {n}",{n:stap.i+1})} · {b.caramboles} {b.caramboles===1?t("carambole"):t("caramboles")}</div>
            <div style={{fontSize:18,fontWeight:"bold",color:stap.soort==="gemist"?ROOD:GRNT}}>
              {stap.soort==="gemist"?(b.caramboles===0?t("Waardoor was het een poedel?"):t("Waardoor eindigde de serie?")):t("Wat ging goed?")}
            </div>
          </div>
          {/* Zelfde raster als tijdens het spelen: vult de ruimte, alles in één keer in beeld */}
          <div style={{flex:1,minHeight:0,display:"flex",flexDirection:"column"}}>
            {stap.soort==="gemist"
              ?<OpmGrid lijst={opmLijst("gemist",discipline)} prefix="G__" kleur={ROOD} geselecteerd={new Set(b.gemist.map(function(l){return"G__"+l;}))} toggle={function(k){wissel(stap.i,k);}} vullen={true}/>
              :<OpmGrid lijst={opmLijst("goed",discipline)} prefix="P__" kleur={GRNT} geselecteerd={new Set(b.goed.map(function(l){return"P__"+l;}))} toggle={function(k){wissel(stap.i,k);}} vullen={true}/>}
          </div>
          <div style={onderbalk}>
            {stap.soort==="gemist"
              ?<button onClick={function(){if(b.caramboles===0)setStap(null);else setStap({i:stap.i,soort:"goed"});}} style={knopStijl(true)}>{b.caramboles===0?t("Klaar"):t("Volgende stap")}</button>
              :<button onClick={function(){setStap(null);}} style={knopStijl(true,GRNT)}>{t("Klaar")}</button>}
            <button onClick={function(){if(stap.soort==="goed")setStap({i:stap.i,soort:"gemist"});else setStap(null);}} style={knopStijl(false)}>{t("terug")}</button>
          </div>
        </>}
      </div>
    </div>
  );
}

// Wedstrijden aanvinken (Log en Stats → Je niveau): in één keer aangeven welke opgeslagen partijen wedstrijden waren.
// Zonder keuze is een partij training (een wedstrijdbriefje: wedstrijd); zie partijSoort() in js/berekeningen.js.
function WedstrijdenAanvinken({partijen,discipline,onClose}){
  const wijzig=useContext(PartijWijzigContext);
  const [keuze,setKeuze]=useState(function(){const m={};partijen.forEach(function(p){m[p.id]=partijSoort(p)==="wedstrijd";});return m;});
  const aantal=partijen.filter(function(p){return keuze[p.id];}).length;
  const opslaan=function(){
    const w={};
    partijen.forEach(function(p){
      const nu=keuze[p.id]?"wedstrijd":"training";
      if(nu!==partijSoort(p))w[p.id]={soort:nu};
    });
    if(Object.keys(w).length)wijzig(w);
    onClose();
  };
  return(
    <div onClick={onClose} style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.75)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div data-wedstrijden-aanvinken onClick={function(e){e.stopPropagation();}} style={{background:"linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))",border:"2px solid "+GOUD,borderRadius:16,padding:"16px 14px",maxWidth:380,width:"100%",maxHeight:"calc(85vh / var(--zoom,1))",display:"flex",flexDirection:"column"}}>
        <div style={{fontSize:16,fontWeight:"bold",color:GOUD,textAlign:"center"}}>🏆 {t("Wedstrijden aanvinken")}</div>
        <div style={{fontSize:13,color:WITD,textAlign:"center",margin:"4px 0 10px",lineHeight:1.4}}>{t("Vink aan welke partijen wedstrijden waren; de rest telt als training.")}</div>
        <div style={{flex:1,minHeight:0,overflowY:"auto"}}>
          {[].concat(partijen).reverse().map(function(p,i){
            const aan=!!keuze[p.id],st=stat(p.beurten,discipline);
            return(
              <button key={p.id} data-aanvink-rij onClick={function(){const n=Object.assign({},keuze);n[p.id]=!aan;setKeuze(n);}}
                style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 6px",background:aan?"rgba(201,168,76,0.12)":"none",border:"none",borderBottom:"1px solid "+KBDR,color:WIT,cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                <span style={{width:22,height:22,flexShrink:0,borderRadius:5,border:"2px solid "+(aan?GOUD:KBDR),background:aan?GOUD:"none",color:G,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:"bold"}}>{aan?"✓":""}</span>
                <span style={{flex:1,minWidth:0}}>
                  <span style={{fontSize:14,color:aan?GOUD:WIT}}>p{partijen.length-i} · {new Date(p.datum).toLocaleDateString(taalLocale(),{weekday:"short",day:"numeric",month:"short",year:"2-digit"})}</span>
                  <span style={{display:"block",fontSize:12,color:WITD}}>{tafelLabel(p.tafel||"230")}{st?" · "+t("{c} car · {b}b · gem {g}",{c:st.totCar,b:st.aantalBeurten,g:decTekst(st.gemPerBeurt)}):""}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div style={{display:"flex",gap:8,marginTop:12}}>
          <button onClick={opslaan} style={{flex:1,padding:12,background:"linear-gradient(135deg,"+GOUD+","+GOUDL+")",border:"none",borderRadius:8,color:G,fontWeight:"bold",fontSize:15,cursor:"pointer",fontFamily:"inherit"}}>{t("Opslaan ({n} wedstrijden)",{n:aantal})}</button>
          <button onClick={onClose} style={{padding:"12px 14px",background:"none",border:"1px solid "+KBDR,borderRadius:8,color:WITD,fontSize:14,cursor:"pointer",fontFamily:"inherit"}}>{t("Annuleer")}</button>
        </div>
      </div>
    </div>
  );
}

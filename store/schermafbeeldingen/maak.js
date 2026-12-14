// Maakt alle winkel-schermafbeeldingen opnieuw: node store/schermafbeeldingen/maak.js [taal ...]
// Nodig: de lokale server (python3 -m http.server 8642 in de projectmap). Geen extra pakketten: foto.swift gebruikt WKWebView.
// Uitvoer: store/screenshots/ios[-taal]/ (1320×2868), ios[-taal]-6.3/ (1206×2622) en android[-taal]/play/ (1080×2160).
const fs=require("fs"),path=require("path"),{execFileSync}=require("child_process");
const hier=__dirname,shots=path.join(hier,"..","screenshots");
const TALEN=["nl","en","fr","de","es","tr","ko","ja","vi","pt"],NAMEN=["1-noteren","2-niveau","3-inzicht","4-trend","5-spelsoorten"];
const FORMATEN=[["ios@",1320,2868],["ios@-6.3",1206,2622],["android@/play",1080,2160]];
const talen=process.argv.slice(2).length?process.argv.slice(2):TALEN;
const regels=[];
talen.forEach(function(taal){
  FORMATEN.forEach(function(f){
    const map=path.join(shots,f[0].replace("@",taal==="nl"?"":"-"+taal));
    fs.mkdirSync(map,{recursive:true});
    fs.readdirSync(map).filter(function(n){return /\.png$/.test(n);}).forEach(function(n){fs.unlinkSync(path.join(map,n));}); // oude set weg
    NAMEN.forEach(function(naam,i){
      regels.push(["http://localhost:8642/store/schermafbeeldingen/pagina.html?taal="+taal+"&scherm="+(i+1)+"&b="+f[1]+"&h="+f[2],f[1],f[2],path.join(map,naam+".png")].join("\t"));
    });
  });
});
const lijst=path.join(require("os").tmpdir(),"carom-fotolijst.txt");
fs.writeFileSync(lijst,regels.join("\n")+"\n");
console.log(regels.length+" afbeeldingen...");
execFileSync("swift",[path.join(hier,"foto.swift"),lijst],{stdio:"inherit"});

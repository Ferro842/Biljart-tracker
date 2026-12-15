// Gebouwd uit jsx/simulatie.jsx door bouw-jsx.js; niet zelf aanpassen.
function minderBeweging() {
  return !!window.__testRustig || !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches);
}
function useBreedte(sleutel) {
  const ref = useRef(null), [breedte, setBreedte] = useState(0);
  useEffect(function() {
    const el = ref.current;
    if (!el) return;
    const meet = function() {
      setBreedte(el.clientWidth);
    };
    meet();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(meet);
    ro.observe(el);
    return function() {
      ro.disconnect();
    };
  }, [sleutel]);
  return [ref, breedte];
}
function SimulatieStapel({ sim, opKlaar }) {
  const [ref, breedte] = useBreedte(), doek = useRef(null);
  const [klaar, setKlaar] = useState(0);
  const H = 150;
  useEffect(function() {
    const el = doek.current;
    if (!el || !breedte) return;
    const dpr = window.devicePixelRatio || 1;
    el.width = breedte * dpr;
    el.height = H * dpr;
    const c = el.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const stap = [1, 2, 3, 4, 5, 10, 20, 25, 50, 100, 200].find(function(x) {
      return (sim.max - sim.min) / x < 22;
    }) || 500;
    const start = Math.floor(sim.min / stap), aantal = Math.floor(sim.max / stap) - start + 1;
    const vak = breedte / aantal;
    const tel = new Array(aantal).fill(0), plek = sim.totalen.map(function(v) {
      const k = Math.floor(v / stap) - start;
      return { k, n: tel[k]++, v };
    });
    const hoogste = Math.max.apply(null, tel);
    let r = 6, perRij = 1;
    for (; r > 1; r -= 0.1) {
      perRij = Math.max(1, Math.floor((vak - 2) / r));
      if (Math.ceil(hoogste / perRij) * r <= H - 8) break;
    }
    const teken = function(b, val2) {
      const x = b.k * vak + (vak - perRij * r) / 2 + (b.n % perRij + 0.5) * r, doel = H - (Math.floor(b.n / perRij) + 0.5) * r;
      const mid = (start + b.k + 0.5) * stap - 0.5, binnen = mid >= sim.laag && mid <= sim.hoog;
      c.globalAlpha = binnen ? 1 : 0.4;
      c.fillStyle = binnen ? GOUD : WITD;
      c.beginPath();
      c.arc(x, doel * val2, r * 0.44, 0, 7);
      c.fill();
    };
    if (minderBeweging()) {
      plek.forEach(function(b) {
        teken(b, 1);
      });
      setKlaar(plek.length);
      opKlaar(sim);
      return;
    }
    let id = 0, t0 = 0;
    const duur = 2600, val = 350;
    const beeld = function(nu) {
      if (!t0) t0 = nu;
      const ms = nu - t0;
      let n = 0;
      c.clearRect(0, 0, breedte, H);
      for (let i = 0; i < plek.length; i++) {
        const begin = Math.sqrt(i / plek.length) * duur;
        if (ms < begin) break;
        const f = Math.min(1, (ms - begin) / val);
        teken(plek[i], f * f);
        n = i + 1;
      }
      setKlaar(n);
      if (ms < duur + val) id = requestAnimationFrame(beeld);
      else opKlaar(sim);
    };
    setKlaar(0);
    id = requestAnimationFrame(beeld);
    return function() {
      cancelAnimationFrame(id);
    };
  }, [sim, breedte]);
  return /* @__PURE__ */ React.createElement("div", { ref }, /* @__PURE__ */ React.createElement("canvas", { ref: doek, style: { width: "100%", height: H, display: "block", borderBottom: "1px solid " + KBDR } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, color: WITD, marginTop: 4 } }, /* @__PURE__ */ React.createElement("span", null, sim.min), /* @__PURE__ */ React.createElement("span", { "data-sim-teller": "" }, t("Partij {n} van {m}", { n: klaar, m: sim.totalen.length })), /* @__PURE__ */ React.createElement("span", null, sim.max)));
}
function SimulatieKaart({ partijen, discipline }) {
  const tafels = gespeeldeTafels(partijen).filter(function(k) {
    return simBron(partijen, k).length >= SIM_MIN;
  });
  const laatste = partijen.length ? partijen[partijen.length - 1].tafel || "230" : null;
  const [keuze, setKeuze] = useState(null);
  const tafel = tafels.indexOf(keuze) !== -1 ? keuze : tafels.indexOf(laatste) !== -1 ? laatste : tafels[0];
  const [aantal, setAantal] = useState(null);
  const [zaad, setZaad] = useState(0);
  const bron = useMemo(function() {
    return tafel ? simBron(partijen, tafel) : [];
  }, [partijen, tafel]);
  const beurten = aantal || simBeurten(bron);
  const sim = useMemo(function() {
    return zaad ? simuleerPartijen(bron, discipline, beurten, zaad) : null;
  }, [bron, discipline, beurten, zaad]);
  const [getoond, setGetoond] = useState(null);
  const dec = discipline === "driebanden" ? 3 : 2;
  if (!tafel) return /* @__PURE__ */ React.createElement(InzichtKaart, { titel: t("Speel 1000 partijen") }, /* @__PURE__ */ React.createElement("div", { "data-simulatie": "", style: { fontSize: 13, color: WITD, lineHeight: 1.45 } }, t("Vanaf {n} partijen op dezelfde tafel kun je hier je volgende partij 1000 keer laten naspelen.", { n: SIM_MIN })));
  const knop = { width: 44, height: 44, borderRadius: "50%", background: "none", border: "1px solid " + GOUD, color: GOUD, fontSize: 22, cursor: "pointer", fontFamily: "inherit" };
  const rij = function(naam, waarde) {
    return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, fontSize: 13, color: WITD, padding: "6px 0", borderTop: "1px solid " + KBDR } }, /* @__PURE__ */ React.createElement("span", null, naam), /* @__PURE__ */ React.createElement("strong", { style: { color: WIT, fontSize: 15, whiteSpace: "nowrap" } }, waarde));
  };
  return /* @__PURE__ */ React.createElement(
    InzichtKaart,
    {
      titel: t("Speel 1000 partijen"),
      rand: GOUD,
      uitleg: t("Wat kun je in je volgende partij verwachten? De app speelt hem 1000 keer met beurten uit je laatste {n} partijen op de {tafel}.", { n: bron.length, tafel: tafelLabel(tafel) })
    },
    /* @__PURE__ */ React.createElement("div", { "data-simulatie": "" }, tafels.length > 1 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 10 } }, tafels.map(function(k) {
      const aan = k === tafel;
      return /* @__PURE__ */ React.createElement("button", { key: k, onClick: function() {
        setKeuze(k);
      }, style: { flex: 1, padding: "9px 0", background: aan ? "var(--c-2d4a1e)" : "none", border: "1px solid " + (aan ? GOUD : KBDR), borderRadius: 8, color: aan ? GOUD : WITD, fontSize: 13, cursor: "pointer", fontFamily: "inherit" } }, tafelLabel(k));
    })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 10 } }, /* @__PURE__ */ React.createElement("button", { "aria-label": "-5", style: knop, onClick: function() {
      setAantal(Math.max(5, beurten - 5));
    } }, "−"), /* @__PURE__ */ React.createElement("span", { "data-sim-beurten": "", style: { fontSize: 17, color: WIT, minWidth: 110, textAlign: "center" } }, t("{n} beurten", { n: beurten })), /* @__PURE__ */ React.createElement("button", { "aria-label": "+5", style: knop, onClick: function() {
      setAantal(Math.min(100, beurten + 5));
    } }, "+")), sim && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement(SimulatieStapel, { sim, opKlaar: setGetoond }), /* @__PURE__ */ React.createElement("div", { "data-sim-klaar": getoond === sim ? "ja" : "nee", style: { opacity: getoond === sim ? 1 : 0, transition: "opacity 0.3s" } }, /* @__PURE__ */ React.createElement("div", { "data-sim-uitkomst": "", style: { fontSize: 15, color: WIT, lineHeight: 1.45, margin: "10px 0" } }, t("In 8 van de 10 partijen maak je tussen {a} en {b} caramboles.", { a: sim.laag, b: sim.hoog })), rij(t("Gemiddelde daarbij"), getalTekst(sim.laag / beurten, dec) + " – " + getalTekst(sim.hoog / beurten, dec)), rij(t("Middelste uitslag"), sim.midden), rij(t("Kans op een serie van {n} of meer", { n: sim.topMin }), procentTekst(sim.kansTop)))), /* @__PURE__ */ React.createElement("button", { "data-sim-start": "", onClick: function() {
      setZaad(zaad + 1);
    }, style: { width: "100%", padding: 13, background: sim ? "none" : "linear-gradient(135deg," + GOUD + "," + GOUDL + ")", border: "1px solid " + GOUD, borderRadius: 12, color: sim ? GOUD : G, fontSize: 15, fontWeight: "bold", cursor: "pointer", fontFamily: "inherit" } }, sim ? t("Nog eens 1000 partijen") : "▶ " + t("Speel 1000 partijen")), sim && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: WITD, opacity: 0.8, marginTop: 8, lineHeight: 1.4 } }, t("Een schatting: zo speel je nu, met goede en slechte dagen erbij.")))
  );
}
function TussenstandGrafiek({ beurten, stand, car, discipline, volgende, tafel, klaar }) {
  const n = beurten.length, [ref, breedte] = useBreedte(n > 0);
  let som = 0;
  const loop = [0].concat(beurten.map(function(b) {
    som += b.caramboles;
    return som;
  }));
  const beste = stand.beste, N = Math.max(stand.beurten, klaar ? n : n + 2);
  const besteLoop = beste ? [0].concat(beste.loop).slice(0, N + 1) : null;
  const basis = Math.max(som, stand.gem * N, besteLoop ? besteLoop[besteLoop.length - 1] : 0, 1);
  const H = 112, max = volgende ? Math.max(basis, Math.min(volgende.gemDrempel * N, basis * 1.25)) : basis, BLAUW = "#8ec5f0";
  const X = function(i) {
    return 2 + i / N * (breedte - 46);
  }, Y = function(v) {
    return H - 4 - v / max * (H - 22);
  };
  const lijn = function(l) {
    return l.map(function(v, i) {
      return X(i).toFixed(1) + "," + Y(v).toFixed(1);
    }).join(" ");
  };
  const verschil = function(v) {
    const d = Math.round(v);
    return { tekst: d > 0 ? "+" + d : d < 0 ? "−" + -d : "0", kleur: d > 0 ? GRNT : d < 0 ? "#e08055" : WIT };
  };
  const vGem = verschil(som - stand.gem * n), vBeste = beste && n <= beste.loop.length && n > 0 ? verschil(som - beste.loop[n - 1]) : null;
  const vKlasse = volgende ? verschil(som - volgende.gemDrempel * n) : null;
  const tegel = function(naam, v, streep) {
    return /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 26, fontWeight: "bold", color: v.kleur, lineHeight: 1.1 } }, v.tekst), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: WITD, lineHeight: 1.25 } }, streep, " ", naam));
  };
  const nodig = Math.floor(stand.gem * (n + 1) + 1e-9) + 1 - som - (car || 0);
  const gemTekst = getalTekst(stand.gem, discipline === "driebanden" ? 3 : 2);
  const dec = discipline === "driebanden" ? 3 : 2;
  const bijLijn = [{ x: X(N), y: Y(stand.gem * N), tekst: gemTekst, kleur: WIT }];
  if (besteLoop) bijLijn.push({ x: X(besteLoop.length - 1), y: Y(besteLoop[besteLoop.length - 1]), tekst: getalTekst(beste.gem, dec), kleur: GRNT });
  if (volgende) {
    const eind = Math.min(N, max / volgende.gemDrempel);
    bijLijn.push({ x: X(eind), y: Y(volgende.gemDrempel * eind), tekst: getalTekst(volgende.gemDrempel, dec), kleur: BLAUW });
  }
  bijLijn.sort(function(a, b) {
    return b.y - a.y;
  });
  bijLijn.forEach(function(l, i) {
    l.ty = Math.min(l.y + 4, H - 3);
    bijLijn.slice(0, i).forEach(function(o) {
      if (Math.abs(o.x - l.x) < 40 && l.ty > o.ty - 13) l.ty = o.ty - 13;
    });
  });
  const botst = function(y) {
    return bijLijn.some(function(l) {
      return X(n) + 14 > l.x + 5 && X(n) - 14 < l.x + 45 && Math.abs(Math.max(11, l.ty) - y) < 14;
    });
  };
  const boven = Math.max(13, Y(som) - 9), eigenY = botst(boven) && Y(som) + 20 < H ? Y(som) + 20 : boven;
  const tekstStijl = { fontFamily: "Georgia,serif", fontWeight: "bold", paintOrder: "stroke", stroke: "var(--c-182e14)", strokeWidth: 4 };
  return /* @__PURE__ */ React.createElement("div", { "data-tussenstand": "", style: { background: "var(--c-182e14)", border: "1px solid " + KBDR, borderRadius: 8, padding: "8px 10px", marginBottom: 6 } }, /* @__PURE__ */ React.createElement("div", { "data-tussenstand-tafel": "", style: { fontSize: 13, color: GOUD, fontWeight: "bold", marginBottom: 4 } }, t("Vergeleken met je partijen op de {tafel}", { tafel: tafelLabel(tafel) })), !klaar && /* @__PURE__ */ React.createElement("div", { "data-nodig": nodig, style: { fontSize: 15, lineHeight: 1.3, color: nodig > 0 ? WIT : GRNT, fontWeight: "bold" } }, nodig > 0 ? "🎯 " + t("Deze beurt nog {n} nodig voor boven je gemiddelde ({g})", { n: nodig, g: gemTekst }) : "✓ " + t("Na deze beurt sta je boven je gemiddelde ({g})", { g: gemTekst })), n > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10, margin: "6px 0 4px" } }, tegel(t("op je gemiddelde partij"), vGem, /* @__PURE__ */ React.createElement("span", { style: { color: WITD } }, "┄")), vBeste && tegel(t("op je beste partij (p{n})", { n: beste.nr }), vBeste, /* @__PURE__ */ React.createElement("span", { style: { color: GRNT } }, "━")), vKlasse && /* @__PURE__ */ React.createElement("div", { "data-volgende-klasse": "", style: { flex: 1, minWidth: 0, display: "flex" } }, tegel(t("op {k} ({g})", { k: volgende.naam, g: getalTekst(volgende.gemDrempel, discipline === "driebanden" ? 3 : 2) }), vKlasse, /* @__PURE__ */ React.createElement("span", { style: { color: BLAUW } }, "━")))), /* @__PURE__ */ React.createElement("div", { ref }, breedte > 0 && /* @__PURE__ */ React.createElement("svg", { width: breedte, height: H, style: { display: "block" } }, besteLoop && /* @__PURE__ */ React.createElement("polyline", { points: lijn(besteLoop), fill: "none", stroke: GRNT, strokeWidth: "1.5", opacity: "0.6" }), /* @__PURE__ */ React.createElement("line", { x1: X(0), y1: Y(0), x2: X(N), y2: Y(stand.gem * N), stroke: WITD, strokeWidth: "1.5", strokeDasharray: "4 4", opacity: "0.7" }), volgende && /* @__PURE__ */ React.createElement("line", { x1: X(0), y1: Y(0), x2: X(N), y2: Y(volgende.gemDrempel * N), stroke: BLAUW, strokeWidth: "1.5", opacity: "0.75" }), /* @__PURE__ */ React.createElement("polyline", { points: lijn(loop), fill: "none", stroke: GOUD, strokeWidth: "3", strokeLinejoin: "round", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("circle", { cx: X(n), cy: Y(som), r: "4.5", fill: GOUDL }), bijLijn.map(function(l, i) {
    return /* @__PURE__ */ React.createElement("text", { key: i, "data-lijn-getal": "", x: l.x + 5, y: Math.max(11, l.ty), fontSize: "13", fill: l.kleur, style: tekstStijl }, l.tekst);
  }), /* @__PURE__ */ React.createElement("text", { "data-lijn-getal": "", x: X(n), y: eigenY, textAnchor: "middle", fontSize: "15", fill: GOUDL, style: tekstStijl }, som)))));
}
function BeurtBevestiging({ beurten, discipline }) {
  const n = beurten.length, vorige = useRef(n), [weg, setWeg] = useState(null);
  useEffect(function() {
    if (n < vorige.current) setWeg(vorige.current);
    else if (n > vorige.current) setWeg(null);
    vorige.current = n;
  }, [n]);
  const laatste = n ? beurten[n - 1] : null, poedel = laatste && laatste.caramboles === 0;
  const kleur = weg || !laatste ? WITD : poedel ? "#e08055" : GRNT;
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      "data-bevestiging": "",
      "aria-live": "polite",
      key: weg ? "weg" + weg : laatste ? laatste.id : "leeg",
      className: laatste || weg ? "beurt-flits" : "",
      style: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: 40, borderRadius: 10, border: "2px solid " + (laatste || weg ? kleur : KBDR), padding: "5px 10px", fontSize: 16, fontWeight: "bold", color: kleur, textAlign: "center", lineHeight: 1.2, "--flits": kleur }
    },
    weg ? "↩ " + t("Beurt {n} weggehaald", { n: weg }) : !laatste ? /* @__PURE__ */ React.createElement("span", { style: { fontWeight: "normal", fontSize: 14 } }, t("Nog geen beurt genoteerd")) : "✓ " + t("Beurt {n} genoteerd:", { n }) + " " + (poedel ? t("Poedel") : laatste.caramboles)
  );
}
function WinkansVenster({ partijen, tafel, onClose }) {
  const bron = useMemo(function() {
    return simBron(partijen, tafel);
  }, [partijen, tafel]);
  const [v, setV] = useState({ mijn: "", hun: "", gem: "" });
  const mijn = parseInt(v.mijn, 10) || 0, hun = parseInt(v.hun, 10) || 0, gem = parseFloat(v.gem.replace(",", ".")) || 0;
  const r = useMemo(function() {
    return berekenWinkans(bron, mijn, hun, gem, 1);
  }, [bron, mijn, hun, gem]);
  const veld = { width: "100%", boxSizing: "border-box", marginTop: 3, padding: "9px 10px", borderRadius: 6, border: "1px solid " + KBDR, background: "rgba(0,0,0,0.3)", color: WIT, fontSize: 16, fontFamily: "inherit" };
  const invoer = function(sleutel, naam, komma) {
    return /* @__PURE__ */ React.createElement("label", { style: { flex: 1, minWidth: 0, display: "block", fontSize: 13, color: WITD } }, naam, /* @__PURE__ */ React.createElement(
      "input",
      {
        "data-winkans-veld": sleutel,
        inputMode: komma ? "decimal" : "numeric",
        value: v[sleutel],
        style: veld,
        onChange: function(e) {
          const n = Object.assign({}, v);
          n[sleutel] = e.target.value.replace(komma ? /[^0-9.,]/g : /[^0-9]/g, "").slice(0, komma ? 6 : 4);
          setV(n);
        }
      }
    ));
  };
  const win = r ? Math.round(r.gewonnen / 10) : 0, gelijk = r ? Math.round(r.gelijk / 10) : 0, verlies = 100 - win - gelijk;
  return /* @__PURE__ */ React.createElement("div", { onClick: onClose, style: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 } }, /* @__PURE__ */ React.createElement("div", { "data-winkans": "", onClick: function(e) {
    e.stopPropagation();
  }, style: { background: "linear-gradient(160deg,var(--c-1e3a1e),var(--c-0d1f0d))", border: "2px solid " + GOUD, borderRadius: 16, padding: 16, maxWidth: 380, width: "100%", boxSizing: "border-box", maxHeight: "calc(85vh / var(--zoom,1))", overflowY: "auto" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 18, fontWeight: "bold", color: GOUD, textAlign: "center", marginBottom: 6 } }, t("Wat is mijn winkans?")), bron.length < SIM_MIN ? /* @__PURE__ */ React.createElement("div", { "data-winkans-teweinig": "", style: { fontSize: 14, color: WIT, lineHeight: 1.45 } }, t("Dit werkt vanaf {n} partijen op de {tafel}. Je hebt er nu {m}.", { n: SIM_MIN, tafel: tafelLabel(tafel), m: bron.length })) : /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: WITD, lineHeight: 1.45, marginBottom: 10 } }, t("De app speelt de wedstrijd 1000 keer, met jouw laatste {n} partijen op de {tafel}.", { n: bron.length, tafel: tafelLabel(tafel) })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-end" } }, invoer("mijn", t("Jij moet maken")), invoer("hun", t("Tegenstander moet maken"))), invoer("gem", t("Gemiddelde van je tegenstander"), true), r ? /* @__PURE__ */ React.createElement("div", { "data-winkans-uitkomst": win, style: { marginTop: 14, textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 34, fontWeight: "bold", color: GOUD, lineHeight: 1.1 } }, procentTekst(win / 100)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: WIT, marginTop: 2 } }, t("kans dat je wint")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", height: 12, borderRadius: 6, overflow: "hidden", margin: "10px 0 6px" } }, /* @__PURE__ */ React.createElement("div", { style: { width: win + "%", background: GOUD } }), /* @__PURE__ */ React.createElement("div", { style: { width: gelijk + "%", background: WITD } }), /* @__PURE__ */ React.createElement("div", { style: { width: verlies + "%", background: ROOD } })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: WITD } }, t("Gelijk {g} · verlies {v}", { g: procentTekst(gelijk / 100), v: procentTekst(verlies / 100) })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: WITD, marginTop: 4 } }, t("Meestal klaar na ongeveer {n} beurten", { n: r.beurten })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: WITD, marginTop: 8, lineHeight: 1.4 } }, t("Een schatting: jullie krijgen evenveel beurten, en van je tegenstander kent de app alleen het gemiddelde."))) : /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: WITD, marginTop: 12, textAlign: "center" } }, t("Vul alle drie in om je kans te zien."))), /* @__PURE__ */ React.createElement("button", { onClick: onClose, style: { width: "100%", marginTop: 14, padding: 11, background: "none", border: "1px solid " + KBDR, borderRadius: 8, color: WIT, fontSize: 15, cursor: "pointer", fontFamily: "inherit" } }, t("Sluiten"))));
}
function WegKaart({ partijen, discipline, vormVenster, volgende }) {
  const [poedels, setPoedels] = useState(1), [series, setSeries] = useState(0);
  const venster = vormVenster === "alles" ? null : vormVenster || 20;
  const basis = volgende ? berekenWeg(partijen, discipline, venster, volgende.gemDrempel, 0, 0) : null;
  if (!basis || basis.na === 0) return null;
  const maxP = Math.min(10, Math.floor(basis.poedelsPP)), p = Math.min(poedels, maxP);
  const r = berekenWeg(partijen, discipline, venster, volgende.gemDrempel, p, series);
  const dec = discipline === "driebanden" ? 3 : 2;
  const knop = { width: 42, height: 42, flexShrink: 0, borderRadius: "50%", background: "none", border: "1px solid " + GOUD, color: GOUD, fontSize: 22, cursor: "pointer", fontFamily: "inherit" };
  const rij = function(id, naam, onder, waarde, max, zet) {
    return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end", gap: 8, marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { flex: "1 1 130px", minWidth: 0, fontSize: 14, color: WIT, lineHeight: 1.25, overflowWrap: "anywhere" } }, naam, onder && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: WITD } }, onder)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { "data-weg-min": id, "aria-label": naam + " -1", disabled: waarde <= 0, style: Object.assign({}, knop, { opacity: waarde <= 0 ? 0.35 : 1 }), onClick: function() {
      zet(waarde - 1);
    } }, "−"), /* @__PURE__ */ React.createElement("span", { style: { minWidth: 20, textAlign: "center", fontSize: 18, fontWeight: "bold", color: WIT } }, waarde), /* @__PURE__ */ React.createElement("button", { "data-weg-plus": id, "aria-label": naam + " +1", disabled: waarde >= max, style: Object.assign({}, knop, { opacity: waarde >= max ? 0.35 : 1 }), onClick: function() {
      zet(waarde + 1);
    } }, "+")));
  };
  return /* @__PURE__ */ React.createElement("div", { "data-weg": "", style: { marginTop: 14, border: "1px solid " + KBDR, borderRadius: 12, padding: "12px 12px 10px" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: "bold", color: GOUD, marginBottom: 8 } }, t("De weg naar {k}", { k: volgende.naam })), rij("poedels", t("Minder poedels per partij"), t("nu gemiddeld {n}", { n: getalTekst(basis.poedelsPP, 1) }), p, maxP, setPoedels), rij("series", t("Extra series van {n} per partij", { n: basis.serie }), null, series, 5, setSeries), /* @__PURE__ */ React.createElement("div", { "data-weg-uitkomst": r.nieuw.toFixed(3), style: { textAlign: "center", borderTop: "1px solid " + KBDR, paddingTop: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 18, color: WITD } }, getalTekst(r.gem, dec), " → ", /* @__PURE__ */ React.createElement("strong", { style: { color: GOUD, fontSize: 22 } }, getalTekst(r.nieuw, dec))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: WIT, marginTop: 3, lineHeight: 1.4 } }, r.na ? t(r.na === 1 ? "Genoeg: na ongeveer 1 partij zo spelen haal je {k}." : "Genoeg: na ongeveer {n} partijen zo spelen haal je {k}.", { n: r.na, k: volgende.naam }) : t("Nog niet genoeg: voor {k} heb je {g} nodig.", { k: volgende.naam, g: getalTekst(volgende.gemDrempel, dec) }))));
}

/* SCREEN: RODIC_PREHLED – „soupis dne" dle priorit rodiče:
   1) faktura po splatnosti  2) docházka (stav, spinkání, poznámka) + nahlášení absence
   3) dnešek (program, jídlo, básnička)  4) výhled (měsíční program, aktuality školky).
   Desktop: společný panel .dash-rod (docházka | vzkazy | program) a pod ním mřížka .dash-g.
   Mobil: karty pod sebou v pořadí, v jakém jsou v DOM. */
const VDEN=['v pondělí','v úterý','ve středu','ve čtvrtek','v pátek','v sobotu','v neděli'];
const DOWFULL=['pondělí','úterý','středa','čtvrtek','pátek','sobota','neděle'];
function renderDashboard(){
  const c=cur(), td=code(c,dashDay), unpaid=c.faktury.filter(f=>!f.paid), ev=EVENTS[dashDay], menu=jidelnicekDen(dashDay);
  const today=dashDay===TODAY, absent=jeAbs(td);
  // Hlavička (avatar + jméno/datum + listování ‹ ▾ ›) se vykresluje do topbaru na úroveň přepínače dětí
  // → renderDashHead() volané z renderHead(). Tady začínáme rovnou fakturou.
  let h='';
  // 1) Faktury po splatnosti – plná šířka, nejvyšší priorita (souhrn shodný s Platbami)
  if(unpaid.length){
    const dluh=unpaid.reduce((s,f)=>s+(f.cena-f.sleva),0);
    const lbl=unpaid.length===1?`Faktura po splatnosti: ${unpaid[0].obdobi}`:`${unpaid.length} ${unpaid.length<5?'faktury':'faktur'} po splatnosti`;
    h+=`<button class="tile neuhr" onclick="go('platby')"><div class="np"><span class="tlab" style="margin:0"><span class="nwarn">⚠</span>${lbl}</span><b>${kc(dluh)} Kč ›</b></div></button>`;
  }

  // Docházka (mobil: 1.). Omluvenka se otevírá odsud (openOmluvenka), ne přes Docházku –
  // přechod do kalendáře respondenty odhodil a nevěděli, kde skončili. Sekce zůstává
  // 'prehled', takže po „Hotovo" jsou zpátky tady.
  let blkDochazka;
  // „dnes" nese nadpis karty, ne ještě jednou řádek s kódem; při listování na jiný den
  // musí nadpis říkat ten den, ne pořád „dnes"
  blkDochazka=`<div class="tile"><div class="ch">${c.n} ${today?'dnes':`${VDEN[wd(dashDay)]} ${dashDay}. 6.`}</div>`;
  blkDochazka+=`<div class="doch-line"><span class="doch-code" style="color:${CODES[td][1]}">${CODES[td][0]}</span></div>`;
  if(!absent){const us=guides.find(g=>g.uspava);
    blkDochazka+=`<div class="doch-sleep">${c.spi?`☾ Spinká${us?`, uspává <b>${us.n}</b>`:''}`:'Nespinká'}</div>`;}
  // U omluveného dne je pro rodiče podstatný důsledek, ne jen kód: vznikla náhrada, nebo ne?
  // Stav „Neomluveno" u pozdního hlášení určila školka (27. 12. 2026), proto vedle něj stojí proč: „Po termínu".
  if(absent){const om=omluvenkaProDen(c,dashDay);
    if(om)blkDochazka+=`<div class="doch-nasl">${om.stav==='po-deadlinu'
      ?`<b>Po termínu</b> – ${jeBalik?'den nejde nahradit':'bez náhrady'}`
      :`<b>Včas</b> – ${jeBalik?'den můžete nahradit':'s náhradou'}`}</div>`;}
  if(c.notes[dashDay])blkDochazka+=`<div class="doch-pozn">Poznámka: ${escTa(c.notes[dashDay])}</div>`;
  if(c.obed&&c.obed[dashDay]!==undefined&&absent)blkDochazka+=`<div class="doch-sleep">Oběd: ${c.obed[dashDay]?'vyzvednete si':'propadá'}</div>`;
  if(today&&!absent)blkDochazka+=poZacatkuProgramu()
    ?`<div class="abs-po830">Program už začal (8:30) – dnešní absenci zapíše vedoucí průvodce. Zavolejte prosím do školky, nebo pošlete průvodcům informaci níže.</div>`
    :`<button class="omluvbtn" onclick="openAbsDnes()">Nahlásit dnešní absenci</button><div class="doch-note">Omluvit šlo do včerejších 20:00. Do 8:30 můžete nahlásit, že ${c.n} nepřijde, den bude neomluvený.</div>`;
  else if(!today&&editable(dashDay)&&!absent)blkDochazka+=`<button class="omluvbtn" onclick="openOmluvenka(${dashDay})">${absKod(dashDay)==='OM'?'Omluvit':'Nahlásit absenci'} na ${DOW[wd(dashDay)]} ${dashDay}. 6.</button>`;
  else if(!today&&!editable(dashDay))blkDochazka+=`<div class="edlock">Proběhlý den – jen ke čtení</div>`;
  if(!today&&editable(dashDay)&&!absent)blkDochazka+=`<div class="doch-note">V okně můžete i změnit docházku nebo omluvit více dní.</div>`;
  if(!today&&editable(dashDay)&&absent)blkDochazka+=`<button class="omluvbtn ghost" onclick="openDen(${dashDay})">Upravit docházku</button>`;
  blkDochazka+=`<button class="cardlink" onclick="go('dochazka')">Docházka a náhrady<span class="cl-sip" aria-hidden="true">→</span></button></div>`;

  /* Informace pro průvodce – to, co dnes končí ve WhatsAppu (kdo dítě vyzvedne, pozdější
     příchod, lék). Vlastní karta hned pod docházkou: je to týž okamžik dne, ale jiná věc –
     docházku to nemění. Vzkazy se vážou na vybraný den, ne jen na dnešek. */
  const zpr=zpravyProDen(c,dashDay);
  /* Vzkaz od průvodců jen pro toto dítě (P6). Dnes ukazuje i vzkazy na další dny – vzkaz
     „na zítra" má rodič vidět už dnes, ne až ráno, kdy je pozdě shánět holínky. */
  const vzk=(c.vzkazy||[]).filter(v=>today?v.den>=dashDay:v.den===dashDay).sort((a,b)=>a.den-b.den);
  let blkVzkazy='';
  if(vzk.length)blkVzkazy=`<div class="tile vzk-tile"><div class="ch">Vzkaz od průvodců</div>`
    +vzk.map(v=>`<div class="vzk"><div class="vzk-den">${v.den===TODAY?'Dnes':v.den===TODAY+1?'Na zítra':`Na ${DOW[wd(v.den)]} ${v.den}. 6.`}</div>${escTa(v.text)}<div class="vzk-kdo">${v.kdo} (${v.cas})</div></div>`).join('')+`</div>`;
  let blkZpravy=`<div class="tile"><div class="ch">Informace pro průvodce</div>`;
  if(zpr.length)blkZpravy+=zpr.map(z=>`<div class="zprow"><span class="zp-txt">${zpravaShrnuti(z)}</span><button class="zp-del" onclick="zpSmazat('${z.id}')" aria-label="Stáhnout informaci">✕</button></div>`).join('');
  else blkZpravy+=`<div class="zp-empty">Na ${dashDay===TODAY?'dnešek':`${DOW[wd(dashDay)]} ${dashDay}. 6.`} jste průvodcům nic nevzkázali.</div>`;
  blkZpravy+=`<button class="omluvbtn ghost" onclick="openZprava(${dashDay})">Přidat informaci</button>`;
  blkZpravy+=`</div>`;

  // Co bude dělat (mobil: 2.)
  let blkDela=`<div class="tile has-kresba t-dela"><div class="ch">${kresba('akce','kresba-k')}Co bude ${c.n} dělat</div>`;
  blkDela+=`<div class="prog-day">${DENNI[wd(dashDay)]||'Volný program'}</div>`;
  if(ev){blkDela+=`<div class="ev"><div class="evt">${ev.title}</div><div class="evd">Sraz: <b>${ev.place}</b> (${ev.time})</div><div class="evd">${ev.note}</div>`;
    if(ev.map)blkDela+=`<a class="maplink" href="${ev.map}" target="_blank" rel="noopener">Otevřít mapu</a>`;
    if(ev.gps)blkDela+=`<div class="gps">${ev.gps}</div>`;if(ev.sbalit)blkDela+=`<div class="sbalit">🎒 Nezapomeňte sbalit: <b>${ev.sbalit}</b></div>`;blkDela+=`</div>`;}
  blkDela+=`</div>`;

  // Co bude jíst (mobil: 3.)
  let blkJist=`<div class="tile has-kresba t-jid"><div class="ch">${kresba('jidlo','kresba-k')}Co bude ${c.n} jíst</div>`;
  if(menu){blkJist+=menu.map(jidChodHTML).join('')+alergenyLegenda(menu);}   // chod nad jídlem, stejně jako v jídelníčku
  else blkJist+=`<div class="empty">Jídelníček pro tento den zatím není k dispozici.</div>`;
  blkJist+=`<button class="cardlink" onclick="go('jidelnicek')">Celý jídelníček<span class="cl-sip" aria-hidden="true">→</span></button></div>`;

  // Průvodci dnes (mobil: 4.)
  let blkPruvodci=`<div class="tile has-kresba t-pru"><div class="ch">${kresba('sestava','kresba-k')}Průvodci dnes</div><div class="glist">`+GUIDES_TODAY.map(i=>{const g=guides[i];return `<button class="grow" onclick="go('kontakty')">${avatar(g,30)}<span class="grow-n">${g.n}${g.uspava?' <span class="moon">☾</span>':''}</span><span class="grow-h">${g.h||''}</span></button>`;}).join('')+`</div>`;
  if(guides.some(g=>g.uspava))blkPruvodci+=`<div class="doch-note" style="margin-top:var(--space-sm)">☾ = dnes uspává</div>`;
  blkPruvodci+=`</div>`;

  // Básnička a písnička týdne (mobil: 5.)
  const blkBasnicky=`<div class="tile has-kresba t-bas"><div class="ch">${kresba('basnicka','kresba-k')}Básnička a písnička týdne</div>
    <div class="bp"><div class="bp-k">Básnička</div><div class="bp-t">${TYDEN.basnicka.t}</div><a class="bp-link" href="${TYDEN.basnicka.url}" target="_blank" rel="noopener">▶ Poslechnout na YouTube ›</a></div>
    <div class="bp"><div class="bp-k">Písnička</div><div class="bp-t">${TYDEN.pisnicka.t}</div><a class="bp-link" href="${TYDEN.pisnicka.url}" target="_blank" rel="noopener">▶ Přehrát na YouTube ›</a></div></div>`;

  // Novinky ze školky (mobil: 6.)
  let blkNovinky='';
  {const nws=NEWS.filter(n=>TODAY<=n.until).slice(0,5);
   if(nws.length){blkNovinky=`${kartaSKresbou('novinky','newsbox t-nov')}Novinky ze školky</div>`;
     nws.forEach(n=>{blkNovinky+=`<button class="newsrow" onclick="openNovinka('${n.id}')"><span class="newsdate">${n.date}</span><span class="newsline">${n.t}</span><span class="newsarr">›</span></button>`;});
     blkNovinky+=`<button class="cardlink" onclick="go('aktuality')">Všechny novinky<span class="cl-sip" aria-hidden="true">→</span></button></div>`;}}

  // Měsíční program – bez narozenin (mobil: 7.)
  let blkMesicni='';
  {const rows=[];Object.keys(EVMAP).map(Number).sort((a,b)=>a-b).forEach(d=>{EVMAP[d].forEach(e=>{if(e.type!=='naro')rows.push([d,e.t]);});});
   blkMesicni=`${kartaSKresbou('kalendar','t-mes')}Co se děje v ${MONTHS_V[TODAY_M]}</div>`
     +rows.map(([d,t])=>{return `<button class="newsrow" onclick="go('kalendar')"><span class="newsdate">${d}. 6.</span><span class="newsline">${t}</span><span class="newsarr">›</span></button>`;}).join('')+`<button class="cardlink" onclick="go('kalendar')">Celý kalendář<span class="cl-sip" aria-hidden="true">→</span></button></div>`;}

  // Narozeniny tento měsíc (mobil: 8., poslední)
  let blkNarozeniny='';
  {const vekLab=n=>n===1?'rok':(n>=2&&n<=4?'roky':'let');
   const bday=[];Object.keys(EVMAP).map(Number).sort((a,b)=>a-b).forEach(d=>{EVMAP[d].forEach(e=>{if(e.type==='naro')bday.push([d,e]);});});
   if(bday.length){blkNarozeniny=`${kartaSKresbou('narozeniny','t-nar')}Narozeniny v ${MONTHS_V[TODAY_M]}</div>`
     +bday.map(([d,e])=>{const jmeno=e.t.split(' – ')[1]||e.t;return `<div class="mrow"><span class="mk2">${d}. 6.</span><span class="mv">${jmeno} (${e.vek} ${vekLab(e.vek)})</span></div>`;}).join('')+`</div>`;}}

  /* Stejná kostra jako u průvodců (designérka 27. 12. 2026): nahoře společný panel s tím hlavním,
     pod ním dnešek a dole výhled. Pořadí v DOM = pořadí na mobilu (1–8 výše). */
  h+=`<div class="dash-row dash-rod">${blkDochazka}<div class="dcol">${blkVzkazy}${blkZpravy}</div>${blkDela}</div>`;
  h+=`<div class="dash3 dash-g">${blkJist}${blkPruvodci}${blkBasnicky}${blkNovinky}${blkMesicni}${blkNarozeniny}</div>`;
  return h;
}
/* Hlavička přehledu ve vzhledu C (jako u průvodců, 6. 11. 2026): velké datum, pod ním řádky dne
   s kreslenou odrážkou a sezónní ptáček. Rodič navíc listuje dny: šipky jsou kolem data,
   přepínač dětí na stejném řádku. Řádky: program dne a akce dne – docházka, spaní
   a jídlo jsou hned pod tím v kartách, v hlavičce by se opakovaly. */
function renderDashHead(){
  const today=dashDay===TODAY;
  const den=DOWFULL[wd(dashDay)];
  const radky=[];
  if(DENNI[wd(dashDay)])radky.push(`${today?'Dnes je':'Ten den je'} <b>${DENNI[wd(dashDay)]}</b>`);
  const ev=EVENTS[dashDay];
  if(ev)radky.push(`${esc(ev.title)}${ev.time?` (${esc(ev.time)})`:''}`);
  /* datum je nadpis i výběr dne: podtržené, klepnutím se rozbalí kalendář (designérka 27. 12. 2026) */
  if(!today)radky.push(`<button class="dh-zpet" onclick="pickDashDay(${TODAY})">Zpět na dnešek</button>`);
  return `<div class="dash-head c-head p-head"><div class="dh-nav"><button class="dh-step" onclick="stepDay(-1)" aria-label="Předchozí den">‹</button><h1 class="dh-t"><button class="dh-datum" onclick="toggleDashPicker(event)" aria-expanded="${dashPickerOpen}" title="Vybrat den">${den.charAt(0).toUpperCase()+den.slice(1)} ${dashDay}. 6.<span class="dh-rok"> 2026</span></button></h1>`
    +`<button class="dh-step" onclick="stepDay(1)" aria-label="Další den">›</button>`
    +(dashPickerOpen?renderDayPicker():'')+`</div>`
    +`<ul class="c-lines">${radky.map((r,i)=>`<li>${kresbaOdrazka(i)}<span>${r}</span></li>`).join('')}</ul>`
    +kresbaPtacek(6,'c-bird')+`</div>`;
}
// ▾ otevře kompaktní kalendář-dropdown pod šipkami (u datumového nadpisu).
function renderDayPicker(){
  // Šipky měsíců: prototyp má data jen pro červen 2026 → posun dá toast (stejně jako v Docházce).
  let h=`<div class="daypicker" onclick="event.stopPropagation()"><div class="dp-head"><button class="dp-nav" onclick="stepPickMonth(-1)" aria-label="Předchozí měsíc">‹</button><div class="dp-title">červen 2026</div><button class="dp-nav" onclick="stepPickMonth(1)" aria-label="Další měsíc">›</button></div><div class="dpcal">`;
  ['P','Ú','S','Č','P','S','N'].forEach(x=>h+=`<div class="dph">${x}</div>`);
  for(let d=1;d<=30;d++){if(isWE(d)){h+=`<div class="dpcell we">${d}</div>`;continue;}h+=`<div class="dpcell${d===TODAY?' today':''}${d===dashDay?' sel':''}" onclick="pickDashDay(${d})" ${KLAV} role="button">${d}</div>`;}
  return h+`</div></div>`;
}
window.stepDay=dir=>{let d=dashDay+dir;while(d>=1&&d<=30&&isWE(d))d+=dir;if(d>=1&&d<=30)dashDay=d;render();};
window.toggleDashPicker=e=>{e&&e.stopPropagation();dashPickerOpen=!dashPickerOpen;render();};
window.stepPickMonth=dir=>{showToast('Prototyp pracuje jen s červnem 2026');};
window.pickDashDay=d=>{dashDay=d;dashPickerOpen=false;dashEdit=false;render();};

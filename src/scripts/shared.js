const VHAAJI_LOGO='data:image/png;base64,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';
/* SHARED: helpery sdílené oběma appkami */
/* Sdílená mapa docházkových kódů (stavová paleta z tokens.css) – používá rodič i průvodce */
const CODES={
  C:['Celodenní','var(--state-brand-ink)','var(--state-brand-bg)'],
  D:['Dopolední','var(--state-warn-ink)','var(--state-warn-bg)'],
  O:['Odpolední','var(--state-info-ink)','var(--state-info-bg)'],
  OM:['Omluveno','var(--state-neutral-ink)','var(--state-neutral-bg)'],
  NE:['Neomluveno','var(--state-danger-ink)','var(--state-danger-bg)']
};
const norm=s=>s.toLowerCase();
const esc=s=>(s||'').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const escTa=s=>(s||'').replace(/</g,'&lt;');
/* Klikací prvek, který není tlačítko (karta, buňka tabulky, den v kalendáři): atributy, díky
   kterým na něj dosáhne i klávesnice – Tab ho vybere, Enter nebo mezerník ho spustí.
   Vkládá se do šablony vedle onclick: `<div onclick="…" ${KLAV}>`. */
const KLAV=`tabindex="0" onkeydown="klav(event,this)"`;
/* Klik překreslí obrazovku a prvek zmizí i s fokusem – vrátí se na tentýž prvek (podle onclick),
   a když se otevřelo okno, skočí do něj. Jinak by klávesnice začínala pokaždé od začátku. */
window.klav=(e,el)=>{
  if(e.target!==el||(e.key!=='Enter'&&e.key!==' '))return;
  e.preventDefault();const k=el.getAttribute('onclick');el.click();
  if(document.activeElement&&document.activeElement!==document.body)return;
  const okno=document.querySelector('#modalRoot > *'), kde=okno||document.getElementById('content');
  const c=[...kde.querySelectorAll('[onclick]')].find(x=>x.getAttribute('onclick')===k)||(okno?okno.querySelector('button,select,input'):kde.querySelector('.back'));
  if(c)c.focus({preventScroll:!okno});
};
const fmt=t=>t?t.replace(/^0(\d:)/,'$1'):t;
const DOW=['Po','Út','St','Čt','Pá','So','Ne'];
const wd=d=>(d-1)%7, isWE=d=>wd(d)>=5;

function avHash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
/* Fotobox pro novinky: val je buď reálná fotka (data: URI, z NEWSFOTO) nebo barevný placeholder (var(--photo-N)). */
function photoBox(cls,val){return val.slice(0,5)==='data:'?'<div class="'+cls+'"><img src="'+val+'" alt=""></div>':'<div class="'+cls+'" style="background:'+val+'">foto</div>';}
function avatar(c,size){
  // profilová fotka podle jména (PHOTOS z photos.js – jen mobilní appky); jinak generovaný SVG
  var ph=(typeof PHOTOS!=='undefined')&&c&&PHOTOS[c.photo||c.n];
  if(ph)return '<span class="av" style="width:'+size+'px;height:'+size+'px"><img src="'+ph+'" alt=""></span>';
  var SKIN=['#F2C9A0','#E8B07D','#C98A5E','#A56A40','#8A5A3B','#F5D6B8'],HAIR=['#3B2A20','#6B4423','#A6702E','#1F1B17','#C9A24B','#7A4A2A'],BG=['#E7E4DA','#E3EDE7','#F1EAD2','#DEE7EA','#F1E1DC'];
  // avHash vrací 32bitové číslo bez znaménka; znaménkový posun `>>` z něj u hashů ≥ 2^31 udělal
  // záporný index a barva vlasů/pozadí vyšla undefined (12 z 25 dětí). Proto `>>>`.
  var h=avHash(c.n+(c.sur||'')),skin=SKIN[h%6],hair=HAIR[(h>>>3)%6],bg=BG[(h>>>6)%5],st=h%4;
  var hcy=[53,50,54,56][st],hr=[30,31,30,29][st],bun=st===2?'<circle cx="50" cy="26" r="7" fill="'+hair+'"/>':'';
  var svg='<svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="'+bg+'"/>'+bun+'<circle cx="50" cy="'+hcy+'" r="'+hr+'" fill="'+hair+'"/><circle cx="50" cy="62" r="24" fill="'+skin+'"/><circle cx="42" cy="60" r="2.6" fill="#3a2f28"/><circle cx="58" cy="60" r="2.6" fill="#3a2f28"/><path d="M43 69 Q50 75 57 69" stroke="#3a2f28" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
  return '<span class="av" style="width:'+size+'px;height:'+size+'px">'+svg+'</span>';
}
function renderKeepFocus(){const a=document.activeElement;const pos=a&&a.selectionStart;render();const inp=document.querySelector('#content .search');if(inp){inp.focus();try{inp.setSelectionRange(pos,pos);}catch(e){}}}
function showToast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(window._tt);window._tt=setTimeout(()=>t.classList.remove('on'),1500);}

/* Patičkový SOS modal (nahlášení chyby na IS) – statické markup v *.html, přepínané přes .on */
window.openSos=()=>{const s=document.getElementById('sosScrim');if(s)s.classList.add('on');};
window.closeSos=()=>{const s=document.getElementById('sosScrim');if(s)s.classList.remove('on');};

/* Lightbox (zvětšení + stažení obrázku, např. plakát tématického plánu) – statický #lbScrim */
window.openLightbox=(src,name)=>{const s=document.getElementById('lbScrim');if(!s)return;
  s.querySelector('#lbImg').src=src;const d=s.querySelector('#lbDl');d.href=src;d.download=name||'obrazek.jpg';s.classList.add('on');};
window.closeLightbox=()=>{const s=document.getElementById('lbScrim');if(s)s.classList.remove('on');};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSos();closeLightbox();}});

/* --- Stažení souboru vygenerovaného v prohlížeči (demo dokumenty a faktury) --- */
function downloadBlob(name,data,mime){
  const b=new Blob([data],{type:mime}),u=URL.createObjectURL(b),a=document.createElement('a');
  a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),1500);
}
const dlName=t=>t.replace(/[\/\\:*?"<>|]/g,'-');
// text pro PDF stream musí být čisté ASCII – Helvetica nezná diakritiku a hlavně:
// byte-offsety v xref se počítají z délky řetězce, takže vícebajtový znak by je rozhodil.
const pdfAscii=s=>(s||'').replace(/[    ]/g,' ').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\x20-\x7e]/g,'-').replace(/[()\\]/g,' ');
function makePDF(title,lines){
  const body=[[title,22]].concat((lines||['Demo dokument - Lesni skolka Vhaaji']).map(l=>[l,12]));
  let stream='BT 60 780 Td';
  body.forEach(([txt,sz],i)=>{stream+=` /F1 ${sz} Tf${i?' 0 -28 Td':''} (${pdfAscii(txt)}) Tj`;});
  stream+=' ET';
  const objs=[
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Kids[3 0 R]/Count 1>>',
    '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 5 0 R>>>>/Contents 4 0 R>>',
    `<</Length ${stream.length}>>\nstream\n${stream}\nendstream`,
    '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>',
  ];
  let pdf='%PDF-1.4\n';const off=[];
  objs.forEach((o,i)=>{off.push(pdf.length);pdf+=`${i+1} 0 obj\n${o}\nendobj\n`;});
  const xref=pdf.length;
  pdf+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`;
  off.forEach(o=>{pdf+=String(o).padStart(10,'0')+' 00000 n \n';});
  pdf+=`trailer\n<</Size ${objs.length+1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}

/* ── JÍDELNÍČEK ────────────────────────────────────────────────────────────────
   Sdílený oběma mobilními appkami: rodič ho čte, průvodce podle něj chystá svačiny.
   Je to týž dodavatel (Mamafood), takže jeden zdroj – ne dvě kopie v data.js.
   Týden nese `m` (měsíc), aby šlo listovat i do minulosti. */
/* Jídelníček převzatý z reálného týdenníku Vhaaji (list „Jídelníček cerven", Pro rodiče 25_26.xlsx):
   obědy veganské z bistra Mamafood, živočišná složka jen ve svačinkách. Alergeny číslované dle
   přílohy vyhlášky – viz ALERGENY_NAZVY níže. Zdroj má svačinky u 1. týdne (1.–5. 6.) prázdné,
   doplněny stejnou skladbou jako u 2. týdne (reálné recepty, jen z jiného týdne).
   JIDELNICEK = 4 celé týdny (červen 2026 má jen 26 pracovních dní do konce 4. týdne;
   5. týden 29.–30. 6. je ve zdroji nedodaný – viz jidelnicekDen(), vrací null → zobrazí se prázdný stav). */
const JIDELNICEK=[
  /* Květen = historie, aby šlo listovat zpět (svačinářka podle ní plánuje, ať se svačiny
     neopakují moc často). Sestaveno z týchž reálných receptů jako červen – opakování je
     v tom záměrné a odpovídá provozu: skladba svačin se po týdnech vrací. */
  {m:5,od:18,do:22,dny:[
    [['Dopolední svačina','Pečivo (1× bez sóji), Lučina, zelenina',''],['Polévka','Dýňový krém s praženými semínky',''],['Hlavní jídlo','Čočka na kyselo s cibulkou a tofu „vajíčky", rajčatovo-okurkový salátek','6'],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, šunka, zelenina','']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Fazolačka s kořenovou zeleninou','9'],['Hlavní jídlo','Zeleninové rizoto s fazolkami a kedlubnovým salátkem s granátovým jablíčkem',''],['Odpolední svačina','Tortilla plněná kečupem, šunkou a sýrem, zelenina','7']],
    [['Dopolední svačina','Pečivo (1× bez sóji), vajíčková pomazánka, zelenina',''],['Polévka','Brokolicový krém',''],['Hlavní jídlo','Cuketové bramboráčky se zeleninovou omáčkou a pečenými hrachovými nudličkami','1'],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, zelenina','']],
    [['Dopolední svačina','Domácí chléb, tuňáková pomazánka, zelenina','4'],['Polévka','Hrstková s kořenovou zeleninou',''],['Hlavní jídlo','Koprová omáčka s pečenými sójovými plátky a bramborami','6'],['Odpolední svačina','Pečivo (1× bez sóji), máslo, sýr, zelenina','7']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Květákový krém',''],['Hlavní jídlo','Chana masala s jasmínovou rýží a cizrnou',''],['Odpolední svačina','Domácí bublanina','1']],
  ]},
  {m:5,od:25,do:29,dny:[
    [['Dopolední svačina','Pečivo (1× bez sóji), Lučina, zelenina',''],['Polévka','Mrkvová s pomerančem',''],['Hlavní jídlo','Zeleninové kari s květákem, batáty, dýní a cizrnou, jasmínová rýže',''],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, šunka, zelenina','']],
    [['Dopolední svačina','Pečivo (1× bez sóji), salámová pomazánka, zelenina',''],['Polévka','Zeleninová minestrone s bylinkovým pestem',''],['Hlavní jídlo','Květákové placičky s cizrnou, bramborovo-hráškové pyré a salátek',''],['Odpolední svačina','Tortilla plněná kečupem, šunkou a sýrem, zelenina','7']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Bramboračka s kořenovou zeleninou','9'],['Hlavní jídlo','Těstoviny se smetanovou omáčkou s hráškem, mrkví a květákem, fazolkami a oříškovou posypkou','1, 8'],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, zelenina','']],
    [['Dopolední svačina','Domácí chléb, tuňáková pomazánka, zelenina','4'],['Polévka','Zeleninový vývar s nudličkami','1, 9'],['Hlavní jídlo','Znojemská omáčka s pečenými sójovými nudličkami s jasmínovou rýží','6'],['Odpolední svačina','Smetanový jogurt s vločkami, rozinkami, mákem a ořechy, ovoce','']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Pórkový krém s pečenou cizrnou',''],['Hlavní jídlo','Cizrnovo-řepné karbanátky s bramborovo-mrkvovým pyré, čerstvá zelenina',''],['Odpolední svačina','Domácí maková buchta, ovoce','']],
  ]},
  {m:6,od:1,do:5,dny:[
    [['Dopolední svačina','Pečivo (1× bez sóji), Lučina, zelenina',''],['Polévka','Žampiónový krém se sušenými švestkami',''],['Hlavní jídlo','Luštěninové karbanátky s bramborovou kaší a mrkvovým salátkem',''],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, šunka, zelenina','']],
    [['Dopolední svačina','Pečivo (1× bez sóji), vajíčková pomazánka, zelenina',''],['Polévka','Fazolačka s kořenovou zeleninou','9'],['Hlavní jídlo','Zeleninová smetanová omáčka s hrachovými koulemi, bramborami a karamelizovanou mrkví',''],['Odpolední svačina','Tortilla plněná kečupem, šunkou a sýrem, zelenina','7']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Krém z červené čočky s mrkví a kokosovým mlékem',''],['Hlavní jídlo','Těstoviny se smetanovou omáčkou s hráškem, mrkví a květákem, fazolkami a oříškovou posypkou','1, 8'],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, zelenina','']],
    [['Dopolední svačina','Domácí chléb, tuňáková pomazánka, zelenina','4'],['Polévka','Hrstková s kořenovou zeleninou',''],['Hlavní jídlo','Koprová omáčka s pečenými sójovými plátky a bramborami (hrachovými kuličkami nebo lupinovým tempehem)','6'],['Odpolední svačina','Pečivo (1× bez sóji), máslo, sýr, zelenina','7']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Květákový krém',''],['Hlavní jídlo','Zeleninové rizoto s fazolkami a kedlubnovým salátkem s granátovým jablíčkem',''],['Odpolední svačina','Domácí bublanina','1']],
  ]},
  {m:6,od:8,do:12,dny:[
    [['Dopolední svačina','Pečivo (1× bez sóji), Lučina, zelenina',''],['Polévka','Mrkvová s pomerančem',''],['Hlavní jídlo','Čočka na kyselo s cibulkou a tofu „vajíčky", rajčatovo-okurkový salátek','6'],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, šunka, zelenina','']],
    [['Dopolední svačina','Pečivo (1× bez sóji), vajíčková pomazánka, zelenina',''],['Polévka','Ochucená mléčná kaše, ovoce','7'],['Hlavní jídlo','Pečená zelenina s bramborami, křupavým tofu a domácí tatarkou','6'],['Odpolední svačina','Tortilla plněná kečupem, šunkou a sýrem, zelenina','7']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Batátový krém s karamelizovanými hruškami',''],['Hlavní jídlo','Květákové placičky s cizrnou, bramborovo-hráškové pyré a salátek',''],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, zelenina','']],
    [['Dopolední svačina','Domácí chléb, tuňáková pomazánka, zelenina','4'],['Polévka','Zeleninová s květákem, mrkví a bramborami',''],['Hlavní jídlo','Těstoviny se smetanovou omáčkou s hráškem, mrkví a květákem, fazolkami a oříškovou posypkou','1, 8'],['Odpolední svačina','Pečivo (1× bez sóji), máslo, sýr, zelenina','7']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Zeleninová minestrone s bylinkovým pestem',''],['Hlavní jídlo','Chana masala s jasmínovou rýží a cizrnou',''],['Odpolední svačina','Domácí bublanina','1']],
  ]},
  {m:6,od:15,do:19,dny:[
    [['Dopolední svačina','Pečivo (1× bez sóji), Lučina, zelenina',''],['Polévka','Petrželový krém s bylinkovým pestem',''],['Hlavní jídlo','Zeleninové kung pao s tempehem, arašídy a jasmínovou rýží','5, 6'],['Odpolední svačina','Pečivo (1× bez sóji), máslo, sýr, zelenina','']],
    [['Dopolední svačina','Pečivo (1× bez sóji), salámová pomazánka, zelenina',''],['Polévka','Zeleninová s květákem, hráškem a kapustou',''],['Hlavní jídlo','Cuketové bramboráčky se zeleninovou omáčkou a pečenými hrachovými nudličkami','1'],['Odpolední svačina','Tortilla plněná kečupem, šunkou a sýrem, zelenina','']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Bramboračka s kořenovou zeleninou','9'],['Hlavní jídlo','Mac and cheese (krémová sýrová omáčka ze zeleniny a kešu oříšků s kolínky)','1, 8'],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, šunka, zelenina','']],
    [['Dopolední svačina','Domácí chléb, tuňáková pomazánka, zelenina','4'],['Polévka','Zeleninový vývar s nudličkami','1, 9'],['Hlavní jídlo','Buchtičky se šodó, vanilkovým krémem a ovocem','1'],['Odpolední svačina','Smetanový jogurt s vločkami, rozinkami, mákem a ořechy, ovoce','']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Pórkový krém s pečenou cizrnou',''],['Hlavní jídlo','Tomatová omáčka s těstovinami, hrachovými kuličkami a oříškovou posypkou','1, 8'],['Odpolední svačina','Domácí maková buchta, ovoce','']],
  ]},
  {m:6,od:22,do:26,dny:[
    [['Dopolední svačina','Pečivo (1× bez sóji), Lučina, zelenina',''],['Polévka','Cuketový krém',''],['Hlavní jídlo','Znojemská omáčka s pečenými sójovými/hrachovými nudličkami s jasmínovou rýží','6'],['Odpolední svačina','Pečivo (1× bez sóji), pomazánkové máslo, šunka, zelenina','']],
    [['Dopolední svačina','Pečivo (1× bez sóji), pomazánka s pažitkou, zelenina',''],['Polévka','Kukuřičná s cherry rajčaty a kokosovým mlékem',''],['Hlavní jídlo','Boloňské špagety s mrkví, červenou čočkou a oříšky','1, 8'],['Odpolední svačina','Tortilla plněná kečupem, šunkou a sýrem, zelenina','']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Čočková s kořenovou zeleninou','9'],['Hlavní jídlo','Cizrnovo-řepné karbanátky s bramborovo-mrkvovým pyré, čerstvá zelenina',''],['Odpolední svačina','Pečivo (1× bez sóji), domácí guacamole, zelenina','']],
    [['Dopolední svačina','Domácí chléb, tuňáková pomazánka, zelenina','4'],['Polévka','Zeleninová s ječnými kroupami','1, 9'],['Hlavní jídlo','Plněné bramborové knedlíky se zelím a cibulkou, plněné hrachovým granulátem','1'],['Odpolední svačina','Pečivo (1× bez sóji), máslo, sýr, zelenina','']],
    [['Dopolední svačina','Ochucená mléčná kaše, ovoce','7'],['Polévka','Tomatová s rýžovými hvězdičkami',''],['Hlavní jídlo','Zeleninové kari s květákem, batáty, dýní a cizrnou, jasmínová rýže',''],['Odpolední svačina','Croissant, sýr, salátek, zelenina','']],
  ]},
  /* Příští školní rok – prázdné týdny k naplánování. Prázdniny se přeskakují (provoz je
     září–červen), proto po červnu následuje září. Vyplňuje se v průvodcovské appce. */
  {m:9,od:7,do:11,dny:[[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']]]},
  {m:9,od:14,do:18,dny:[[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']]]},
  {m:9,od:21,do:25,dny:[[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']],[['Dopolední svačina','',''],['Polévka','',''],['Hlavní jídlo','',''],['Odpolední svačina','','']]]}
];
/* Vrátí jídelníček dne (5 položek: svačinky/polévka/hlavní) podle dne v měsíci, nebo null,
   pokud pro daný den (víkend, nebo mimo dodané 4 týdny – 27.–30. 6.) žádný není. */
function jidelnicekTyden(den,m){m=m||6;return JIDELNICEK.find(t=>t.m===m&&den>=t.od&&den<=t.do);}
/* Index týdne v JIDELNICEK – appky si podle něj nastaví výchozí (aktuální) týden.
   Nehardkódovat 0: před červnem leží květnová historie, takže 0 je nejstarší týden. */
function jidIndex(den,m){m=m||6;return Math.max(0,JIDELNICEK.findIndex(t=>t.m===m&&den>=t.od&&den<=t.do));}
/* Popisek týdne „18.–22. 5." – měsíc bere z dat, ne natvrdo. */
function jidTydenLabel(t){return `${t.od}.–${t.do}. ${t.m}.`;}
function jidelnicekDen(den,m){const t=jidelnicekTyden(den,m);return t?t.dny[wd(den)]:null;}
/* Alergeny dle přílohy vyhlášky (jen ty, které se v jídelníčku Vhaaji reálně objevují). */
const ALERGENY_NAZVY={1:'lepek',4:'ryby',5:'arašídy',6:'sója',7:'mléko',8:'skořápkové plody',9:'celer'};
function alergenyZDne(dny){
  const s=new Set();
  dny.forEach(it=>{if(it[2])it[2].split(',').forEach(c=>{c=c.trim();if(c)s.add(Number(c));});});
  return [...s].sort((a,b)=>a-b);
}
function alergenyLegenda(dny){
  const cisla=alergenyZDne(dny);
  if(!cisla.length)return '';
  return `<div class="alerg-legend">Alergeny: `+cisla.map(c=>`<b>${c}</b> ${ALERGENY_NAZVY[c]||''}`).join(', ')+`</div>`;
}

// Názvy měsíců (1. pád) – používá rodičovská i průvodcovská appka v tématickém plánu.
const MONTHS=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];
// 2. pád – pro datum „3. června" (nominativ by dal „3. červen")
const MONTHS_G=['ledna','února','března','dubna','května','června','července','srpna','září','října','listopadu','prosince'];

/* Stažení tabulky do CSV. Středník + BOM: česká verze Excelu jinak nacpe celý řádek do
   jednoho sloupce. Stahuje se přesně to, co je vidět na obrazovce (filtr, hledání, řazení). */
function stahniCSV(soubor,hlavicky,radky){
  const bunka=v=>{v=String(v??'');return /[";\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
  const csv='\uFEFF'+[hlavicky,...radky].map(r=>r.map(bunka).join(';')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  a.download=soubor;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function pocetDeti(n){return n+' '+(n===1?'dítě':(n>=2&&n<=4?'děti':'dětí'));}
const telnum=p=>p.replace(/ /g,'');

/* Rozsah alba fotek, zkracuje se, kdyz sedi mesic a rok. Cte ho rodic i pruvodce. */
function fmtAlbum(a){
  const [d1,m1,y1]=a.od,[d2,m2,y2]=a.do;
  if(m1===m2&&y1===y2)return `${d1}.–${d2}. ${m1}. ${y1}`;
  if(y1===y2)return `${d1}. ${m1}. – ${d2}. ${m2}. ${y1}`;
  return `${d1}. ${m1}. ${y1} – ${d2}. ${m2}. ${y2}`;
}

/* --- Informace pro průvodce (Flow „nepíšu to do WhatsAppu") ---
   Jednosměrné, na jeden den a jedno dítě. Zakládá je rodičovská appka, čte průvodcovská –
   proto model bydlí tady. Typy vycházejí z obsahové analýzy rodičovské WA skupiny:
   rodičovské zprávy mají dvě denní špičky, 8:00 a 14:00, a obě padají na předání dítěte.
   Vyzvedávání je 7,7 % rodičovských zpráv, ale nese největší důsledek – proto je první
   a jako jediné vyžaduje jméno.
   Ztráty a nálezy (nejčastější téma rodičů, 24,6 %) tu SCHVÁLNĚ nejsou: jsou obousměrné,
   hodnota je v tom, že se ozve jiný rodič. Na ně patří nástěnka, ne vzkaz průvodcům. */
const ZPRAVA_TYPY=[
  ['vyzvednuti','Vyzvedne někdo jiný','kdo'],
  ['pozdeji','Přijdeme později','cas'],
  ['driv','Vyzvedneme dřív','cas'],
  ['zdravi','Zdravotní informace',''],
  ['vybaveni','Vybavení',''],
  ['jine','Jiné',''],
];
const ZPLAB=Object.fromEntries(ZPRAVA_TYPY.map(t=>[t[0],t[1]]));
const zpPotrebuje=typ=>(ZPRAVA_TYPY.find(t=>t[0]===typ)||[])[2]||'';
// Shrnutí do jednoho řádku – používá se u rodiče i v průvodcovské appce.
function zpravaShrnuti(z){
  const p=zpPotrebuje(z.typ);
  // <input type=time> vrací 09:30; česky se píše 9:30
  const cas=String(z.cas||'').replace(/^0/,'');
  const hlava=p==='kdo'?`${ZPLAB[z.typ]}: <b>${esc(z.kdo)}</b>`
    :p==='cas'?`${ZPLAB[z.typ]} – <b>${esc(cas)}</b>`
    :`<b>${ZPLAB[z.typ]}</b>`;
  /* bez teček „·": samotný typ uvozuje text dvojtečkou, za údajem (kdo, čas) začíná text větou */
  if(!z.text)return hlava;
  return p?`${hlava}. ${esc(z.text)}`:`<b>${ZPLAB[z.typ]}:</b> ${esc(z.text)}`;
}

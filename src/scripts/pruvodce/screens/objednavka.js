/* SCREEN: PRUVODCE_OBJEDNAVKA – objednávka obědů na další den a mail kuchyni, která vaří
   (role kuchyn; designérka 27. 12. 2026). Dřív karta na přehledu, vypadala jako duplicita dneška.
   Z rozhovorů: obědy se dnes objednávají večer po 20:00 přes WhatsApp skupinu a kuchyň musí
   čísla znát v 7:00 ráno. Objednávají se jen obědy – svačiny si chystá každá školka sama.
   Do mailu jdou jen počty, žádná jména dětí. Odeslání je v prototypu jen naoko.
   Posílá Radka po 21:00 (rodiče omlouvají do 20:00 a opozdilci ještě chvíli po ní); přes den
   je mail jen náhled. Kdo, kdy a kolik odeslal, vidí všichni – dnes se na to ptají na WhatsAppu. */
const OBJ_KDO='Radka', OBJ_OD='21:00';
let objVecer=false;    // prototyp je v 10:00 – přepínač ukáže obrazovku ve 21:05
const objCas=()=>objVecer?'21:05':TEDCAS;
/* Odeslané objednávky, nejnovější první: {na, kdy, kdo, ks, text, oprava}. Dnešní sedí
   s „objednáno" v přehledu kuchyně. */
const OBJ_ODESLANE=[
  {na:'St 3. 6.',kdy:'Út 2. 6. v 21:10',kdo:OBJ_KDO,ks:51,text:'Vhaaji: 25\nJaata: 11\nMaata: 15'},
  {na:'Út 2. 6.',kdy:'Po 1. 6. v 21:20',kdo:OBJ_KDO,ks:50,text:'Vhaaji: 24\nJaata: 11\nMaata: 15'},
];
let objPoslano=null;   // poslední odeslaná objednávka na zítřek – co kuchyň opravdu dostala
const OBJ_DNY=['pondělí','úterý','středu','čtvrtek','pátek'];
const obedyPl=k=>k===1?'oběd':(k>=2&&k<=4?'obědy':'obědů');
/* Porce bez alergenu na objednávku. Skládá se podle dítěte, ne podle alergenu: dítě s alergií
   na mléko i vejce je jedna porce „bez mléka a vajec", ne dvě. */
function objDiety(s){
  if(!s.zive)return s.alergie.map(([n,k])=>[ALERGEN_BEZ[n]||n,k]);
  const m=new Map();
  porceDne(kuchDalsiDen()).jedi.filter(c=>c.alergie).forEach(c=>{
    const k=c.alergie.split(',').map(x=>x.trim()).filter(Boolean).map(n=>ALERGEN_BEZ[n]||n).join(' a ');m.set(k,(m.get(k)||0)+1);});
  return [...m.entries()].sort((a,b)=>b[1]-a[1]);
}
const objDietyTxt=s=>objDiety(s).map(([n,k])=>`${k} bez ${n}`).join(', ');
const objCelkem=sk=>sk.reduce((n,s)=>n+s.zitra.obed,0);
const objDatum=()=>{const z=kuchDalsiDen();return `${OBJ_DNY[wd(z)]} ${z}. 6.`;};
// seznam školek je základ mailu i test, jestli se od odeslání něco změnilo
const objSeznam=sk=>sk.map(s=>{const d=objDietyTxt(s);return `${s.nazev}: ${s.zitra.obed}${d?`, z toho ${d}`:''}`;}).join('\n');
function objMail(sk){
  const ks=objCelkem(sk), oprava=!!objPoslano;
  return {predmet:`${oprava?'Oprava: obědy':'Obědy'} na ${objDatum()} – ${ks} ${porcePl(ks)}`,
    text:`Dobrý den,\n${oprava?`posíláme opravu, platí tyto počty na ${objDatum()}:`:`na ${objDatum()} prosíme:`}\n\n${objSeznam(sk)}\n\nCelkem: ${ks} ${obedyPl(ks)}\n\nDěkujeme\n${OBJ_KDO}`};
}
const objZmeneno=sk=>!!objPoslano&&objPoslano.text!==objSeznam(sk);
// stav odeslání – stejný tady i na přehledu kuchyně
function objStavHTML(sk){
  if(!objPoslano)return `<div class="kuch-stav">Ještě neodesláno. Posílá ${OBJ_KDO} dnes po ${OBJ_OD}.</div>`;
  if(objZmeneno(sk))return `<div class="kuch-stav warn">Od odeslání v ${objPoslano.cas} se počty změnily, je potřeba poslat opravu.</div>`;
  return `<div class="kuch-stav on">✓ Odesláno dnes v ${objPoslano.cas} (${objPoslano.kdo})</div>`;
}
window.objPrepniCas=()=>{objVecer=!objVecer;render();};
window.objOdeslat=()=>{if(kuchEdit)return;const sk=kuchynSkolky(), oprava=!!objPoslano, z=kuchDalsiDen();
  objPoslano={cas:objCas(),kdo:OBJ_KDO,ks:objCelkem(sk),text:objSeznam(sk)};
  OBJ_ODESLANE.unshift({...objPoslano,na:`${DOW[wd(z)]} ${z}. 6.`,kdy:`dnes v ${objPoslano.cas}`,oprava});
  render();showToast(oprava?'Oprava odeslána kuchyni ✓':'Objednávka odeslána kuchyni ✓');};
const objHlavicka=()=>`<div class="dfield"><button class="btn-ghost" onclick="objPrepniCas()">${objVecer?'Zpět na 10:00':'Ukázat večer v 21:05'} (prototyp)</button></div>`;

function renderObjednavka(){
  const sk=kuchynSkolky(), ks=objCelkem(sk), m=objMail(sk), hotovo=objPoslano&&!objZmeneno(sk), ceka=kuchCeka(sk);
  let h=`<div class="kuch obj"><div class="tile"><div class="ch">Kolik obědů</div>${kuchStav(sk)}`
    +sk.map(s=>{const d=objDietyTxt(s), x=s.zitra, u=kuchUpravuje('zitra',s);
      return `<div class="kuch-karta"><div class="kk-h"><b>${skolkaZn(s.nazev)}</b><span class="kk-akce">${u?'':kuchTlacitko('zitra',s)+kuchCheck(s)}</span></div>`
        +(u?kuchForm('zitra',s):`<div class="np"><span>Obědy</span><b>${x.obed}${kuchAuto(x,'obed')}</b></div>`)
        +(d?`<div class="obj-diety">${d}</div>`:'')+`</div>`;}).join('')
    +`<div class="np vyk-suma"><span>Celkem</span><b>${ks} ${obedyPl(ks)}</b></div>`
    +`<div class="note2" style="margin-top:var(--space-sm)">${objVecer?`Omlouvání na ${objDatum()} skončilo ve 20:00.`:`Počty jsou podle docházky v ${TEDCAS}. Rodiče můžou omlouvat do 20:00, do té doby se ještě můžou změnit.`}</div></div>`;
  h+=`<div class="tile"><div class="ch">Mail do kuchyně</div>${objStavHTML(sk)}`;
  if(hotovo)h+=`<div class="note2">Kuchyň dostala objednávku na ${objPoslano.ks} ${obedyPl(objPoslano.ks)}. Když se počty ještě změní, půjde odtud poslat oprava.</div>`;
  else{
    h+=`<div class="obj-mail"><div class="obj-r"><span>Komu</span>Mamafood (adresa se teprve doplní)</div><div class="obj-r"><span>Předmět</span>${m.predmet}</div><div class="obj-text">${m.text}</div></div>`;
    if(objVecer)h+=`<button class="btn-primary" onclick="objOdeslat()" ${kuchEdit?'disabled':''}>${objPoslano?'Poslat opravu':'Odeslat do kuchyně'}</button>`
      +(kuchEdit?`<div class="note2" style="margin-top:var(--space-sm)">Nejdřív ulož rozepsané počty.</div>`
        :ceka.length?`<div class="note2" style="margin-top:var(--space-sm)">Hotovo ještě nemá: ${ceka.join(', ')}. Když se jejich počty po odeslání změní, půjde poslat oprava.</div>`:'');
    else h+=`<div class="note2">Zatím je to náhled. Odeslat půjde po ${OBJ_OD}, až bude jasné, kdo je omluvený.</div>`;
  }
  h+=`</div><div class="tile obj-hist"><div class="ch">Odeslané objednávky</div>`
    +OBJ_ODESLANE.map(o=>`<details class="obj-det"><summary><span><b>${o.oprava?'Oprava na':'Na'} ${o.na}</b><small>odesláno ${o.kdy} (${o.kdo})</small></span><b>${o.ks} ${obedyPl(o.ks)}</b></summary><div class="obj-text">${o.text}</div></details>`).join('')+`</div>`;
  return h+`</div>`;
}

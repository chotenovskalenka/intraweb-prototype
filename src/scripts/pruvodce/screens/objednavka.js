/* SCREEN: PRUVODCE_OBJEDNAVKA – objednávka obědů na další den a mail kuchyni, která vaří
   (role kuchyn; designérka 27. 12. 2026). Dřív karta na přehledu, vypadala jako duplicita dneška.
   Z rozhovorů: obědy se dnes objednávají večer po 20:00 přes WhatsApp skupinu a kuchyň musí
   čísla znát v 7:00 ráno. Objednávají se jen obědy – svačiny si chystá každá školka sama.
   Do mailu jdou jen počty, žádná jména dětí. Odeslání je v prototypu jen naoko. */
let objPoslano=null;   // {cas, ks, text} – co kuchyň opravdu dostala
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
    text:`Dobrý den,\n${oprava?`posíláme opravu, platí tyto počty na ${objDatum()}:`:`na ${objDatum()} prosíme:`}\n\n${objSeznam(sk)}\n\nCelkem: ${ks} ${obedyPl(ks)}\n\nDěkujeme\n${ja().n} ${ja().sur}`};
}
const objZmeneno=sk=>!!objPoslano&&objPoslano.text!==objSeznam(sk);
// jedna věta o stavu – stejná tady i na přehledu kuchyně
function objStav(sk){
  if(!objPoslano)return 'Ještě neodesláno';
  return objZmeneno(sk)?`Od odeslání v ${objPoslano.cas} se počty změnily, pošli opravu`:`✓ Odesláno v ${objPoslano.cas}`;
}
window.objOdeslat=()=>{if(kuchEdit)return;const sk=kuchynSkolky(), oprava=!!objPoslano;
  objPoslano={cas:TEDCAS,ks:objCelkem(sk),text:objSeznam(sk)};render();
  showToast(oprava?'Oprava odeslána kuchyni ✓':'Objednávka odeslána kuchyni ✓');};

function renderObjednavka(){
  const sk=kuchynSkolky(), ks=objCelkem(sk), zm=objZmeneno(sk), m=objMail(sk), hotovo=objPoslano&&!zm;
  let h=`<div class="kuch obj"><div class="tile kuch-zitra"><div class="ch">Kolik obědů</div>`
    +sk.map(s=>{const d=objDietyTxt(s), x=s.zitra, u=kuchUpravuje('zitra',s);
      return `<div class="np"><span><b class="obj-sk">${s.nazev}</b>${d?`<span class="obj-diety">${d}</span>`:''}</span>`
        +(u?'':`<b>${x.obed}${kuchAuto(x,'obed')}</b>${kuchTlacitko('zitra',s)}`)+`</div>${u?kuchForm('zitra',s):''}`;}).join('')
    +`<div class="np vyk-suma"><span>Celkem</span><b>${ks} ${obedyPl(ks)}</b></div>`
    +`<div class="note2" style="margin-top:8px">Počty jsou podle docházky v ${TEDCAS}. Rodiče můžou omlouvat do 20:00, do té doby se ještě můžou změnit.</div></div>`;
  h+=`<div class="tile"><div class="ch">Mail do kuchyně</div><div class="kuch-stav${hotovo?' on':zm?' warn':''}">${objStav(sk)}</div>`;
  if(hotovo)h+=`<div class="note2">Kuchyň dostala objednávku na ${objPoslano.ks} ${obedyPl(objPoslano.ks)}. Když se počty ještě změní, půjde odtud poslat oprava.</div>`;
  else h+=`<div class="obj-mail"><div class="obj-r"><span>Komu</span>Mamafood (adresa se teprve doplní)</div><div class="obj-r"><span>Předmět</span>${m.predmet}</div><div class="obj-text">${m.text}</div></div>`
    +`<button class="btn-primary" onclick="objOdeslat()" ${kuchEdit?'disabled':''}>${objPoslano?'Poslat opravu':'Odeslat do kuchyně'}</button>`
    +(kuchEdit?`<div class="note2" style="margin-top:8px">Nejdřív ulož rozepsané počty.</div>`:'');
  return h+`</div></div>`;
}

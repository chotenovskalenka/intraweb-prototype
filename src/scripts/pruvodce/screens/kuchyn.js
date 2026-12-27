/* SCREEN: PRUVODCE_KUCHYN – přehled pro kuchyň (role kuchyn, Ksenia – obědy a svačiny).
   P3 z testování (2 ze 3): „jen se koukne, nic nepočítá, nic nedohledává a ví, kolik čeho
   udělat." Proto nahoře tři čísla – dopolední svačina, oběd, odpolední svačina – a u každého
   jídla porce bez alergenu. Jména jen tam, kde je kuchyň opravdu potřebuje: oběd
   k vyzvednutí a alergie na výdej (ten se tiskne na papír, u výdeje se do mobilu nekouká).

   Počty se odvozují z docházky, nikde nejsou natvrdo: dopolední docházka je do 13:30
   (oběd ano, odpolední svačina ne), odpolední do 15:00, celodenní v úterý do 17:00. */
// další pracovní den – na ten se objednává
function kuchDalsiDen(){let z=TODAYD+1;while(isWE(z)&&z<30)z++;return z;}
function porceDne(d){
  const k=c=>getCode(c,d);
  const jedi=data.filter(c=>{const x=k(c);return x&&x!=='OM';});
  const odp=jedi.filter(c=>k(c)!=='D');
  // omluvené dítě, jehož rodič si oběd vyzvedne – porce navíc (jen dnes, zítřek se neví)
  const vyzv=d===TODAYD?data.filter(c=>!here(c)&&((c.parentExcuse&&c.parentExcuse.obed)||(c.guideExcuse&&c.guideExcuse.obed))):[];
  return {jedi,odp,vyzv,dop:jedi.length,obed:jedi.length+vyzv.length,odpN:odp.length};
}
const JIDLA_KUCHYNE=[['Dopolední svačina','dop'],['Oběd','obed'],['Odpolední svačina','odp']];
// jídla dne podle chodu – oběd = polévka + hlavní jídlo
function jidlaChodu(menu,chod){
  if(!menu)return [];
  if(chod==='obed')return menu.filter(it=>/polévka|hlavní/i.test(it[0]));
  return menu.filter(it=>it[0]===(chod==='dop'?'Dopolední svačina':'Odpolední svačina'));
}
// alergie dětí, které dnes jedí: [[alergen, počet]] – sčítá se z karet dětí („mléko, vejce")
function alergieSouhrn(deti){
  const m=new Map();
  deti.forEach(c=>(c.alergie||'').split(',').map(x=>x.trim()).filter(Boolean).forEach(a=>m.set(a,(m.get(a)||0)+1)));
  return [...m.entries()].sort((a,b)=>b[1]-a[1]);
}
// Vhaaji živě z docházky; tvar stejný jako u KUCH_SKOLKY, aby šly všechny školky do jedné tabulky
function kuchynVhaaji(){
  const p=porceDne(TODAYD);
  // včerejší objednávka = plán na dnešek po deadlinu (včas omluvené děti v ní nejsou, ranní hlášení se už nestihlo)
  const objednano=data.filter(c=>{if(c.parentExcuse&&c.parentExcuse.vcas)return false;const k=Object.prototype.hasOwnProperty.call(c.att,TODAYD)?c.att[TODAYD]:baseCode(c,TODAYD);return k&&k!=='OM';}).length;
  const z=kuchDalsiDen();
  const pz=porceDne(z);
  return {nazev:'Vhaaji',zive:true,zapsano:data.length,objednano,dop:p.dop,obed:p.obed,odp:p.odpN,vyzv:p.vyzv.length,
    alergie:alergieSouhrn(p.jedi),zitra:{dop:pz.dop,obed:pz.obed,odp:pz.odpN}};
}
function kuchynSkolky(){
  return [kuchynVhaaji(),...KUCH_SKOLKY.map(s=>({...s,dop:s.jedi,obed:s.jedi+s.vyzv,odp:s.jedi-s.dopol}))]
    .map(s=>({...s,...kuchSUpravou('dnes',s.nazev,s),zitra:kuchSUpravou('zitra',s.nazev,s.zitra)}));
}
/* Ruční úprava porcí (designérka 27. 12. 2026): docházka dá výchozí počet, kuchyň ho může
   přepsat – dnešek i objednávku na další den. Ukládá se jen to, co se od docházky liší;
   u přepsaného čísla je vždy vidět, kolik vychází z docházky, ať úprava nezapadne. */
const KUCH_UPR={dnes:{},zitra:{}};   // {Vhaaji:{obed:23}}
const KUCH_CHODY=[['dop','Dop. svačina'],['obed','Oběd'],['odp','Odp. svačina']];
let kuchEdit=null, kuchDraft=null;   // {kdy:'dnes'/'zitra', nazev} – každá školka upravuje jen svůj řádek
/* „Hotovo" za školku u objednávky na další den (designérka 27. 12. 2026): ostatní vidí, že je
   číslo finální, a nemusí se ptát na WhatsAppu. U dneška není – tam už se nic nepotvrzuje.
   Pozdější úprava zaškrtnutí zruší: platí pro to, co školka naposledy potvrdila.
   {Maata:'9:20'} = čas potvrzení */
const KUCH_HOTOVO={};
const kuchCheck=s=>{const t=KUCH_HOTOVO[s.nazev];
  return `<label class="kuch-check${t?' on':''}"><input type="checkbox" ${t?'checked':''} onchange="kuchHotovo('${s.nazev}',this.checked)" aria-label="${s.nazev}: počty na objednávku hotovo"><span>Hotovo${t?` (${t})`:''}</span></label>`;};
window.kuchHotovo=(nazev,ano)=>{if(ano)KUCH_HOTOVO[nazev]=objCas();else delete KUCH_HOTOVO[nazev];
  render();showToast(ano?`${nazev} má objednávku hotovo ✓`:`${nazev} už nemá hotovo`);};
const kuchCeka=sk=>sk.filter(s=>!KUCH_HOTOVO[s.nazev]).map(s=>s.nazev);
function kuchStav(sk){
  const ceka=kuchCeka(sk);
  return ceka.length?`<div class="kuch-stav">Hotovo má ${sk.length-ceka.length} ze ${sk.length} školek. Čeká se na: <b>${ceka.join(', ')}</b></div>`
    :`<div class="kuch-stav on">✓ Všechny školky mají hotovo, počty jsou finální.</div>`;
}
function kuchSUpravou(kdy,nazev,s){
  const auto={dop:s.dop,obed:s.obed,odp:s.odp};
  return {...auto,...(KUCH_UPR[kdy][nazev]||{}),auto};
}
const kuchAuto=(s,k)=>s[k]!==s.auto[k]?`<span class="kuch-upr">z docházky ${s.auto[k]}</span>`:'';
const kuchUpravuje=(kdy,s)=>!!kuchEdit&&kuchEdit.kdy===kdy&&kuchEdit.nazev===s.nazev;
const kuchTlacitko=(kdy,s)=>`<button class="zsdil kuch-btn" onclick="kuchUpravit('${kdy}','${s.nazev}')" aria-label="Upravit počty: ${s.nazev}">Upravit</button>`;
// políčko přímo na místě čísla (tabulka) nebo pod popiskem (mobil a objednávka na zítřek)
const kuchPole=(s,c,[k,l])=>`<input class="pin" type="number" inputmode="numeric" min="0" step="1" value="${esc(String(kuchDraft[k]))}" aria-label="${s.nazev}: ${l}" oninput="kuchDraft['${k}']=this.value">${kuchAuto(c,k)}`;
const kuchAkce=()=>`<div class="kuch-akce"><button class="btn-primary" onclick="kuchUlozit()">Uložit</button><button class="btn-ghost" onclick="kuchZrusit()">Zrušit</button>`
  +`${KUCH_UPR[kuchEdit.kdy][kuchEdit.nazev]?`<button class="zsdil" onclick="kuchVratit()">Vrátit počty z docházky</button>`:''}</div>`;
function kuchForm(kdy,s){
  const c=kdy==='dnes'?s:s.zitra;
  return `<div class="kuch-form">`+KUCH_CHODY.filter(([k])=>kdy==='dnes'||k==='obed').map(ch=>`<div><span class="kf-h">${ch[1]}</span>${kuchPole(s,c,ch)}</div>`).join('')+`</div>`+kuchAkce();
}
const kuchNajdi=()=>{const s=kuchynSkolky().find(x=>x.nazev===kuchEdit.nazev);return kuchEdit.kdy==='dnes'?s:s.zitra;};
// změna čísel po „Hotovo" = už to není to, co školka potvrdila
function kuchPoZmene(hlaska){
  const {kdy,nazev}=kuchEdit, bylo=kdy==='zitra'&&KUCH_HOTOVO[nazev];
  if(bylo)delete KUCH_HOTOVO[nazev];
  kuchZrusit();showToast(bylo?`${hlaska} Až to bude finální, zaškrtni znovu Hotovo.`:hlaska);
}
window.kuchUpravit=(kdy,nazev)=>{kuchEdit={kdy,nazev};const c=kuchNajdi();
  kuchDraft={dop:c.dop,obed:c.obed,odp:c.odp};render();};
window.kuchZrusit=()=>{kuchEdit=null;kuchDraft=null;render();};
window.kuchVratit=()=>{delete KUCH_UPR[kuchEdit.kdy][kuchEdit.nazev];kuchPoZmene('Počty jsou zase podle docházky.');};
window.kuchUlozit=()=>{const c=kuchNajdi(), nove={};
  for(const [k] of KUCH_CHODY){const v=String(kuchDraft[k]).trim();
    if(!/^\d+$/.test(v)){showToast('Vyplň všude celé číslo, klidně 0');return;}
    if(Number(v)!==c.auto[k])nove[k]=Number(v);}
  if(KUCH_CHODY.every(([k])=>Number(kuchDraft[k])===c[k])){kuchZrusit();return;}   // nic se nezměnilo
  const u=KUCH_UPR[kuchEdit.kdy];
  if(Object.keys(nove).length)u[kuchEdit.nazev]=nove;else delete u[kuchEdit.nazev];
  kuchPoZmene('Počty uloženy.');};

const navic=s=>Math.max(0,s.objednano-s.obed);
const algTxt=a=>a.length?a.map(([n,c])=>`${n}&nbsp;${c}`).join(', '):'<span class="dt-no">–</span>';

function renderKuchyn(){
  const sk=kuchynSkolky(), sum=k=>sk.reduce((n,s)=>n+s[k],0);
  const sumNavic=sk.reduce((n,s)=>n+navic(s),0), sumObj=sum('objednano');
  const z=kuchDalsiDen();
  const sumAuto=k=>{const a=sk.reduce((n,s)=>n+s.auto[k],0);return a!==sum(k)?`, z docházky ${a}`:'';};

  // ── nahoře: součty za všechny školky – „jen se koukne a ví" ──
  let h=`<div class="kuch"><div class="kuch-sekce">Dnes ve všech školkách</div>`;
  h+=`<div class="dash-row kuch-row">`
    +`<div class="tile kuch-meal"><div class="ch">Dopolední svačina</div><div class="kuch-num">${sum('dop')}<span>porcí</span></div><div class="kuch-sub">chystá každá školka sama${sumAuto('dop')}</div></div>`
    +`<div class="tile kuch-meal"><div class="ch">Oběd</div><div class="kuch-num">${sum('obed')}<span>porcí</span></div>`
      +`<div class="kuch-sub">objednáno ${sumObj}${sumNavic?`, <b class="kuch-navic">${sumNavic} navíc</b>`:''}${sum('vyzv')?`, ${sum('vyzv')} k vyzvednutí`:''}${sumAuto('obed')}</div></div>`
    +`<div class="tile kuch-meal"><div class="ch">Odpolední svačina</div><div class="kuch-num">${sum('odp')}<span>porcí</span></div><div class="kuch-sub">bez dětí na dopolední docházce${sumAuto('odp')}</div></div>`
    +`</div>`;

  // ── podle školek: na desktopu tabulka, na mobilu karty (obojí v DOM, přepíná CSS) ──
  h+=`<div class="tile"><div class="ch">Dnes podle školek</div>`;
  h+=`<div class="kuch-karty">`+sk.map(s=>`<div class="kuch-karta"><div class="kk-h">${kuchSkolkaBtn(s)}<span class="kk-akce">${kuchUpravuje('dnes',s)?'':kuchTlacitko('dnes',s)}</span></div>`
      +(kuchUpravuje('dnes',s)?kuchForm('dnes',s):`<div class="np"><span>Dopolední svačina</span><b>${s.dop}${kuchAuto(s,'dop')}</b></div>`
      +`<div class="np"><span>Oběd</span><b>${s.obed}${navic(s)?` <span class="kuch-navic">(${navic(s)} navíc)</span>`:''}${kuchAuto(s,'obed')}</b></div>`
      +`<div class="np"><span>Odpolední svačina</span><b>${s.odp}${kuchAuto(s,'odp')}</b></div>`)
      +(s.alergie.length?`<div class="np"><span>Alergie</span><b class="kuch-al">${algTxt(s.alergie)}</b></div>`:'')+`</div>`).join('')+`</div>`;
  const bunka=(s,i,cislo)=>kuchUpravuje('dnes',s)?kuchPole(s,s,KUCH_CHODY[i]):cislo;
  h+=`<div class="kuch-tabwrap"><table class="dtab kuch-tab"><thead><tr><th><span>Školka</span></th><th><span>Dop. svačina</span></th><th><span>Oběd</span></th><th><span>Objednáno</span></th><th><span>Navíc</span></th><th><span>Odp. svačina</span></th><th><span>Alergie dnes</span></th><th></th></tr></thead><tbody>`
    +sk.map(s=>`<tr><td>${kuchSkolkaBtn(s)}</td><td>${bunka(s,0,`${s.dop}${kuchAuto(s,'dop')}`)}</td><td>${bunka(s,1,`<b>${s.obed}</b>${s.vyzv?` <span class="dt-no">(${s.vyzv} k vyzv.)</span>`:''}${kuchAuto(s,'obed')}`)}</td><td>${s.objednano}</td><td>${navic(s)?`<b class="kuch-navic">${navic(s)}</b>`:'<span class="dt-no">–</span>'}</td><td>${bunka(s,2,`${s.odp}${kuchAuto(s,'odp')}`)}</td><td class="kuch-al">${algTxt(s.alergie)}</td>${kuchUpravuje('dnes',s)?`<td>${kuchAkce()}</td>`:`<td class="kuch-td">${kuchTlacitko('dnes',s)}</td>`}</tr>`).join('')
    +`</tbody></table></div>`;
  h+=`<div class="note2" style="margin-top:var(--space-sm)">„Navíc" = obědy objednané včera, které dnes nikdo nesní – dítě ráno nedorazilo. Svačiny chystá každá školka sama podle aktuálního čísla, proto u nich nic navíc nevzniká. Klepnutím na školku zobrazíš, co se vaří a kdo má alergii.</div></div>`;

  // ── zítřek: jen stav, počty a mail kuchyni mají vlastní sekci (objednavka.js) ──
  const ks=objCelkem(sk);
  h+=`<div class="tile"><div class="ch">Objednávka na ${objDatum().replace(/ /g,'&nbsp;')}</div>`
    +`${objStavHTML(sk)}${objPoslano?'':kuchStav(sk)}<div class="np"><span>Celkem</span><b>${ks} ${obedyPl(ks)}</b></div>`
    +`<button class="cardlink" onclick="go('objednavka')">Otevřít objednávku<span class="cl-sip" aria-hidden="true">→</span></button></div>`;

  return h+`</div>`;
}

/* ── Podstránka školky (designérka 27. 12. 2026): přehled je společný pro všechny kuchyně, takže
   co se vaří, porce bez alergenu, oběd k vyzvednutí a alergie na výdej jsou až tady.
   Otevírá se klepnutím na název školky. Jména dětí má v prototypu jen Vhaaji. */
let kuchDetail=null;   // název školky / null = společný přehled
window.openKuchSkolku=nazev=>{kuchDetail=nazev;kuchEdit=null;kuchDraft=null;render();navPush();window.scrollTo(0,0);};
const kuchSkolkaBtn=s=>`<button class="kuch-sk" onclick="openKuchSkolku('${s.nazev}')" aria-label="${s.nazev}: co se dnes vaří a alergie">${skolkaZn(s.nazev)}<span class="ks-sip" aria-hidden="true">›</span></button>`;
const kuchDetailHlavicka=()=>`<div class="dite-hd"><button class="back" onclick="navZpet()">← Zpět na přehled</button><h1 class="dh-t">${skolkaZn(kuchDetail,' dnes')}</h1></div>`;
function renderKuchSkolku(){
  const s=kuchynSkolky().find(x=>x.nazev===kuchDetail), p=s.zive?porceDne(TODAYD):null;
  const menu=[...(jidelnicekDen(TODAYD)||[])];
  // obědy jsou společné, svačiny má každá školka vlastní
  const sv=s.zive?null:svacinyFor(JID_SKOLKY.find(x=>x[1]===s.nazev)[0],jidIndex(TODAYD,6))[wd(TODAYD)];
  const chod=k=>sv&&k!=='obed'?[sv[k==='dop'?0:1]]:jidlaChodu(menu,k);
  // školky bez jmen dětí: alergeny jídla proti souhrnu alergií
  const bez=(kody,k)=>p?porceBez(kody,k==='odp'?p.odp:p.jedi)
    :(kody||'').split(',').map(c=>ALERGENY_NAZVY[Number(c.trim())]).flatMap(n=>s.alergie.filter(a=>a[0]===n));
  let h=`<div class="kuch"><div class="dash3 kuch-dole">`+JIDLA_KUCHYNE.map(([nazev,k])=>{
    const jidla=chod(k).filter(it=>it&&it[1]), alg=[...new Map(jidla.flatMap(it=>bez(it[2],k))).entries()];
    return `<div class="dcol"><div class="tile"><div class="ch">${nazev}</div><div class="kuch-num">${s[k]}<span>${porcePl(s[k])}</span></div>`
      +(jidla.length?jidla.map(it=>`<div class="kuch-jidlo">${it[1]}</div>`).join(''):`<div class="kuch-jidlo kuch-nic">V jídelníčku zatím chybí.</div>`)
      +(alg.length?`<div class="kuch-alg">${alg.map(([n,c])=>`<span class="jid-alerg">${porceBezLbl(n,c)}</span>`).join('')}</div>`:'')
      +`</div></div>`;
  }).join('')+`</div><div class="dash3 kuch-dole">`;
  h+=`<div class="dcol"><div class="tile"><div class="ch">Oběd k vyzvednutí</div>`
    +(p&&p.vyzv.length?p.vyzv.map(c=>`<div class="np"><span>${kratke(c)}</span><b>1 porce</b></div>`).join('')
      :`<div class="empty-l">Dnes si nikdo oběd nevyzvedává.</div>`)
    +`<div class="note2" style="margin-top:var(--space-sm)">Rodič dítěte, které nepřišlo, si může oběd vyzvednout – odpoledne propadá.</div></div></div>`;
  const al=p?p.jedi.filter(c=>c.alergie).sort((a,b)=>a.n.localeCompare(b.n,'cs')):[];
  h+=`<div class="dcol"><div class="tile"><div class="ch">Alergie na výdej (dnes ve školce)</div>`
    +(p?(al.length?al.map(c=>`<div class="np"><span>${kratke(c)}</span><b class="kuch-al">${c.alergie}</b></div>`).join('')
        :`<div class="empty-l">Dnes žádné dítě s alergií.</div>`)
      +`<button class="btn-ghost btn-block" style="margin-top:var(--space-sm)" onclick="alergiePDF(true)">Vytisknout na výdej (PDF)</button>`
      :s.alergie.map(([n,c])=>`<div class="np"><span class="kuch-al">${n}</span><b>${c} ${detiPl(c)}</b></div>`).join('')
        +`<div class="note2" style="margin-top:var(--space-sm)">Jména dětí má v prototypu jen Vhaaji.</div>`)
    +`</div></div>`;
  return h+`</div></div>`;
}

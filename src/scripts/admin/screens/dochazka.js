/* SCREEN: ADMIN_DOCHAZKA – docházka dětí po dnech, týdnech a měsících, všechny školky nebo jedna (designérka 27. 12. 2026).
   Den = kdo dnes chybí a proč. Týden a měsíc = mřížka děti × dny jako „Podklady" k vyúčtování v dnešním IS;
   měsíc je zároveň kontrola před vystavením stravného. Z přehledu se otevírá den s vybranou školkou.
   Jen čtení – docházku zapisuje a nevyřešené uzavírá vedoucí průvodce.
   Fialová = náhrada: dítě zůstalo déle, než má běžně. V dnešním IS je fialová nejspíš totéž – ověřit u Radky. */
let dsSkolka='vse', dsPohled='den', dsM=6, dsDen=TODAYD;
const dsReset=()=>{dsSkolka='vse';dsPohled='den';dsM=6;dsDen=TODAYD;};
const dsPor=()=>poradiDne(dsM,dsDen), dsNastav=p=>{[dsM,dsDen]=zPoradi(p);};
const dsPondeli=()=>dsPor()-wdm(dsM,dsDen), DS_DNES=poradiDne(6,TODAYD), DS_PRVNI=poradiDne(5,4);   // 1. 5. byl svátek
window.openVaSkolku=id=>{go('dochazka');dsSkolka=id;render();window.scrollTo(0,0);};
window.dsKveten=id=>{go('dochazka');dsSkolka=id;dsPohled='mesic';dsM=5;dsDen=4;render();window.scrollTo(0,0);};
window.setDsSkolka=id=>{dsSkolka=id;render();};
window.setDsPohled=p=>{dsPohled=p;if(p==='den'&&dsPor()>DS_DNES)dsNastav(DS_DNES);render();};
window.dsOtevriDen=(m,d)=>{dsM=m;dsDen=d;dsPohled='den';render();window.scrollTo(0,0);};
// šipky: den přeskočí víkend a svátek, týden drží pondělí, měsíc jen květen a červen
const dsKrok=x=>{
  if(dsPohled==='mesic')return dsM+x<5||dsM+x>6?null:dsM+x===6?DS_DNES:DS_PRVNI;
  if(dsPohled==='tyden'){const p=dsPondeli()+7*x;return p<DS_PRVNI||p>poradiDne(6,30)?null:p;}
  let p=dsPor()+x;while(p>=DS_PRVNI&&p<=DS_DNES&&!skolniDen(...zPoradi(p)))p+=x;
  return p<DS_PRVNI||p>DS_DNES?null:p;};
window.dsStep=x=>{const p=dsKrok(x);if(p!==null){dsNastav(p);render();}};
// dítě se otevře v matrice a šipka zpět vrátí sem
window.dsDite=id=>{const z=[dsSkolka,dsPohled,dsM,dsDen];go('deti');mtOpen=id;mtZpet=()=>{go('dochazka');[dsSkolka,dsPohled,dsM,dsDen]=z;render();};render();window.scrollTo(0,0);};
const dsDny=()=>dsPohled==='tyden'?[0,1,2,3,4].map(i=>dsPondeli()+i).filter(p=>p<=poradiDne(6,30)).map(zPoradi)
  :Array.from({length:DNU_MES[dsM]},(_,i)=>[dsM,i+1]).filter(([m,d])=>wdm(m,d)<5);
const DS_MES={5:'Květen',6:'Červen'};
function dsHlavicka(){
  const dny=dsPohled==='tyden'?dsDny():null, co={den:'den',tyden:'týden',mesic:'měsíc'}[dsPohled];
  const txt=dsPohled==='den'?`${DOW[wdm(dsM,dsDen)]} ${dsDen}. ${dsM}. 2026`:dny?`${dny[0][1]}. – ${dny[dny.length-1][1]}. ${dsM}. 2026`:`${DS_MES[dsM]} 2026`;
  const sip=(x,z,l)=>`<button onclick="dsStep(${x})" ${dsKrok(x)===null?'disabled':''} aria-label="${l} ${co}">${z}</button>`;
  return `<div class="switch">`+[['den','Den'],['tyden','Týden'],['mesic','Měsíc']].map(([k,l])=>`<button class="${dsPohled===k?'on':''}" aria-pressed="${dsPohled===k}" onclick="setDsPohled('${k}')">${l}</button>`).join('')+`</div>`
    +`<div class="dnav">${sip(-1,'‹','Předchozí')}<span>${txt}</span>${sip(1,'›','Další')}</div>`;
}
const dsK=(l,n,t,cls='')=>`<div class="tile nh-k"><div class="nh-l">${l}</div><div class="nh-n ${cls}">${n}</div><div class="nh-s">${t}</div></div>`;
const dsVelke=t=>t.replace(/^./,z=>z.toUpperCase());
const dsSkolky=()=>SKOLKY.filter(s=>dsSkolka==='vse'||s.id===dsSkolka);
// „Celodenní docházka je jen v úterý, v Jaatě ve čtvrtek" – podle toho, které školky jsou vidět
const dsCeloden=()=>{const s=dsSkolky().map(x=>x.id), j=s.includes('jaata');
  return `Celodenní docházka je jen ${j&&s.length===1?celoden('jaata').kdy:celoden().kdy+(j?`, v Jaatě ${celoden('jaata').kdy}`:'')}, ostatní dny jsou tyto děti zapsané jako odpolední.`;};
function renderDochazkaA(){
  const h=`<div class="filters">`+[['vse','Všechny školky'],...SKOLKY.map(s=>[s.id,s.nazev])].map(([id,l])=>
    `<button class="${dsSkolka===id?'on':''}" aria-pressed="${dsSkolka===id}" onclick="setDsSkolka('${id}')">${id==='vse'?l:skolkaZn(l)}</button>`).join('')+`</div>`;
  return h+(dsPohled==='den'?dsRenderDen():dsRenderMrizka());
}
function dsRenderDen(){
  const sks=dsSkolky(), vic=sks.length>1, tridy=!vic&&sks[0].tridy.length>1, dnes=dsPor()===DS_DNES;
  const dny=sks.map(s=>({s,d:dochazkaDne(s.id,dsDen,dsM)})), sum=f=>dny.reduce((n,x)=>n+x.d[f],0);
  const poradi={ne:0,om:1,ok:2};
  const deti=dny.flatMap(({s,d})=>d.deti.map(x=>({...x,sk:s.nazev}))).sort((a,b)=>poradi[a.stav]-poradi[b.stav]);
  const om=sum('omluveno'), ne=sum('nevyreseno');
  let h=`<div class="nh-sum">`
    +dsK('Ve školce',sum('pritomno'),`z ${deti.length} dětí`)+dsK('Omluveno',om,om?'důvod je u dítěte':'nikdo')
    +(dnes?dsK('Nevyřešeno',ne,ne?'uzavírá vedoucí průvodce':'vše vyřešeno',ne?'ds-warn':''):dsK('Neomluveno',ne,ne?'nikdo neomluvil':'nikdo'))
    +dsK('Průvodci',sum('pruvodci'),vic?'ve službě':dny[0].d.jmena.join(', ')||'ve službě')+`</div>`;
  const stav=x=>x.stav==='ok'?(x.nah?'<span class="bdg nahr">náhrada</span>':'<span class="bdg ok">ve školce</span>'):x.stav==='om'?'<span class="bdg wait">omluveno</span>'
    :dnes?'<span class="bdg part">nevyřešeno</span>':'<span class="bdg ne">neomluveno</span>';
  const doKdy=x=>dochCasy(x.c.skolka)[x.kod], nah=x=>`Zůstává déle, běžně do ${dochCasy(x.c.skolka)[x.plan]}`;
  const pozn=x=>x.stav==='om'?`${dsVelke(x.duvod)}<small>${x.kdy}${x.vcas?'':', bez náhrady'}</small>`:x.stav==='ne'?'Nepřišlo, nikdo neomluvil':x.nah?nah(x):x.bezObeda?'Odchod před obědem':'';
  h+=`<div class="dtab-wrap"><table class="dtab"><thead><tr>${['Dítě',...(vic?['Školka']:tridy?['Třída']:[]),'Docházka','Do kdy','Stav','Důvod a kdo omluvil'].map(x=>`<th><span>${x}</span></th>`).join('')}</tr></thead><tbody>`
    +deti.map(x=>`<tr onclick="dsDite('${x.c.id}')" ${KLAV}><td class="nm">${x.c.n} ${x.c.sur}</td>${vic?`<td>${skolkaZn(x.sk)}</td>`:tridy?`<td>${x.c.trida}</td>`:''}<td>${REZIM_LAB[x.kod]}</td><td>${x.stav==='ok'?doKdy(x):'<span class="dt-no">–</span>'}</td><td>${stav(x)}</td><td>${pozn(x)||'<span class="dt-no">–</span>'}</td></tr>`).join('')+`</tbody></table></div>`;
  h+=`<div class="nh-cards">`+deti.map(x=>`<button class="acard" onclick="dsDite('${x.c.id}')"><span style="flex:1"><span class="aname">${x.c.n} ${x.c.sur}</span><div class="ameta">${x.stav==='om'?`${dsVelke(x.duvod)} (${x.kdy}${x.vcas?'':', bez náhrady'})`:x.stav==='ne'?'Nepřišlo, nikdo neomluvil':`${REZIM_LAB[x.kod]}, do ${doKdy(x)}${x.nah?` (běžně do ${dochCasy(x.c.skolka)[x.plan]})`:''}${tridy?`, ${x.c.trida}`:''}`}</div>${vic?`<div class="ameta">${skolkaZn(x.sk)}</div>`:''}</span>${stav(x)}</button>`).join('')+`</div>`;
  return h+`<div class="note2">Docházku zapisují průvodci ve své aplikaci, tady je jen ke čtení. „Bez náhrady" znamená omluvu až po 20:00 předchozího dne. ${dsCeloden()}</div>`;
}
/* Mřížka děti × dny. V buňce je hodina, do kdy dítě zůstává (13 / 15 / 17) – stejná zkratka, jakou vedení zná
   z dnešního IS. Stav nese vždy i text, nejen barva. */
function dsRenderMrizka(){
  const mes=dsPohled==='mesic', dny=dsDny(), sks=dsSkolky();
  const bylo=dny.filter(([m,d])=>skolniDen(m,d)&&minule(m,d)).length;
  const skup=sks.map(s=>({s,deti:NAHRADY_DETI.filter(c=>c.skolka===s.id).sort((a,b)=>(a.sur+a.n).localeCompare(b.sur+b.n,'cs')).map(c=>({c,x:dny.map(([m,d])=>denDitete(c,m,d)),t:soucetDnu(c,dny)}))}));
  const vse=skup.flatMap(g=>g.deti), sum=k=>vse.reduce((n,r)=>n+r.t[k],0);
  let h='';
  if(bylo){
    h+=`<div class="nh-sum">`+dsK('Dny ve školce',kc(sum('dny')),`${vse.length} dětí, ${bylo} ${bylo===1?'den':bylo<5?'dny':'dní'} provozu`)
      +dsK('Omluvené dny',sum('om'),!sum('om')?'žádné':!sum('pozde')?'všechny včas':sum('pozde')===sum('om')?'pozdě, bez náhrady':`z toho ${sum('pozde')} bez náhrady`)
      +dsK('Čerpané náhrady',sum('nah'),sum('nah')?`${fmtHod(sum('nahH'))} h, dítě zůstalo déle`:'nikdo nezůstal déle')
      +(mes?dsK('Stravné',kc(sum('kc'))+' Kč',`${kc(sum('obedy'))} obědů${dsM===6?', zatím':''}`):dsK('Neomluvené dny',sum('ne'),sum('ne')?'nikdo neomluvil':'žádné'))+`</div>`;
  }else h+=`<div class="note2 dm-plan">Tenhle týden teprve přijde, vidíte plánovanou docházku.</div>`;
  if(mes&&dsM===5)h+=`<div class="tile pl-akce"><div class="ch">Podklad pro stravné za květen</div><div class="pl-akce-r">`
    +(STRAVNE_KVETEN_VYST?`<span class="pl-hotovo">✓ Stravné za květen vystaveno</span>`:`<button class="btn-primary" onclick="plNahledStravne()">Vystavit stravné za květen</button>`)+`</div></div>`;
  // vysvětlivky jen k tomu, co je v mřížce opravdu vidět
  const je=f=>vse.some(r=>r.x.some(f)), leg=(cls,z,t)=>`<span><i class="dm-c ${cls}">${z}</i>${t}</span>`;
  h+=`<div class="dm-leg">`+leg('ok','15','ve školce do 15 hodin')
    +(je(x=>x.nah)?leg('nahr','17','náhrada, zůstává déle než běžně'):'')+(je(x=>x.stav==='om')?leg('om','om','omluveno'):'')
    +(je(x=>x.stav==='ne')?leg('ne','ne',dsM===6?'neomluveno nebo nevyřešeno':'neomluveno'):'')+(je(x=>x.bezObeda)?leg('ok','15*','odchod před obědem'):'')
    +(je(x=>x.stav==='plan')?leg('plan','15','plán'):'')+`</div>`;
  const konec=([m,d],i)=>mes&&i&&wdm(m,d)===0?' ty':'', dnes=([m,d])=>poradiDne(m,d)===DS_DNES?' dnes':'';
  const hl=dny.map((x,i)=>{const [m,d]=x,t=`${DOW[wdm(m,d)]}<b>${d}.${mes?'':` ${m}.`}</b>`, sv=SVATKY[m][d];
    return `<th scope="col" class="${konec(x,i)}${dnes(x)}">${skolniDen(m,d)&&minule(m,d)?`<button onclick="dsOtevriDen(${m},${d})" title="Otevřít den ${d}. ${m}.">${t}</button>`:`<span${sv?` title="${sv}"`:''}>${t}</span>`}</th>`;}).join('');
  const popis=(c,x,[m,d])=>`${c.n} ${c.sur}, ${d}. ${m}.: `+(x.stav==='om'?`omluveno, ${x.duvod} (${x.kdy}${x.vcas?'':', bez náhrady'})`:x.stav==='ne'?(poradiDne(m,d)===DS_DNES?'nevyřešeno, nikdo neomluvil':'neomluveno')
    :`${x.stav==='plan'?'plán ':''}do ${dochCasy(c.skolka)[x.kod]}${x.nah?`, náhrada (běžně do ${dochCasy(c.skolka)[x.plan]})`:''}${x.bezObeda?', odchod před obědem':''}`);
  const bunka=(c,x,den,i)=>{
    if(x.stav==='volno')return `<td class="${konec(den,i)} sv" title="${SVATKY[den[0]][den[1]]}"></td>`;
    const cas=dochCasy(c.skolka)[x.kod], hv=x.bezObeda?'*':'';
    const [kr,dl]=x.stav==='om'?['om','omluveno']:x.stav==='ne'?['ne',poradiDne(...den)===DS_DNES?'nevyřešeno':'neomluveno']:[cas.slice(0,2)+hv,cas+hv];
    return `<td class="${konec(den,i)}${dnes(den)}"><span class="dm-c ${x.nah?'nahr'+(x.stav==='plan'?' plan':''):x.stav}" title="${esc(popis(c,x,den))}">${mes?kr:`<span class="dm-k">${kr}</span><span class="dm-d">${dl}</span>`}</span></td>`;};
  const sl=mes?['Dnů','Obědů','Stravné']:['Dnů'];
  h+=`<div class="dm-wrap" tabindex="0" role="region" aria-label="Docházka dětí po dnech"><table class="dm ${mes?'dm-m':'dm-t'}"><thead><tr><th scope="col" class="dm-n">Dítě</th>${hl}${sl.map(x=>`<th scope="col" class="dm-s">${x}</th>`).join('')}</tr></thead>`
    +skup.map(g=>`<tbody><tr class="dm-sk"><th scope="row" class="dm-n">${skolkaZn(g.s.nazev)}<small>dětí ve školce</small></th>${dny.map((den,i)=>{const [m,d]=den;return `<td class="${konec(den,i)}${dnes(den)}">${skolniDen(m,d)?g.deti.filter(r=>r.x[i].stav==='ok'||r.x[i].stav==='plan').length:''}</td>`;}).join('')}`
        +(mes?['dny','obedy','kc']:['dny']).map(k=>`<td class="dm-s">${kc(g.deti.reduce((n,r)=>n+r.t[k],0))}${k==='kc'?' Kč':''}</td>`).join('')+`</tr>`
      +g.deti.map(r=>`<tr><th scope="row" class="dm-n"><button onclick="dsDite('${r.c.id}')">${r.c.sur} ${r.c.n}</button></th>${r.x.map((x,i)=>bunka(r.c,x,dny[i],i)).join('')}<td class="dm-s">${r.t.dny}</td>${mes?`<td class="dm-s">${r.t.obedy}</td><td class="dm-s">${kc(r.t.kc)} Kč</td>`:''}</tr>`).join('')+`</tbody>`).join('')+`</table></div>`;
  return h+`<div class="note2">Číslo je hodina, do kdy dítě zůstává: 13 dopolední, 15 odpolední, 17 celodenní. ${dsCeloden()} Docházku zapisují průvodci, tady je jen ke čtení. Klepnutím na datum otevřete den i s důvody omluv.</div>`;
}

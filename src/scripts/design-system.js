/* DESIGN SYSTÉM ŠKOLKY – živý přehled. Hodnoty se nečtou z dokumentu, ale z tokenů, které
   používají appky, takže stránka nemůže zastarat. Školka: ?skolka=vhaaji | jaata | maata, vzhled kuchyně a vedení: ?skolka=spolecna. */
const DS_TXT_VSE={
  vhaaji:{zdroj:'vhaaji.cz: akvarel v zelené, okrové a růžové, ruční linoryt v logu.',hlavni:'Zelená z akvarelu.'},
  jaata:{zdroj:'jaata.cz: krémová plocha, ovčí vlna a plstěné panenky. Barvy jsou z loga.',hlavni:'Zelená z písmen loga pro odkazy a výběr, tyrkysová pro hlavní tlačítka, malinová pro počítadla. Všechny jsou ztmavené, aby se daly číst.'},
  maata:{zdroj:'maata.cz: tři lístky loga v oranžové, korálové a zelené.',hlavni:'Oranžová, která na webu patří Maatě. Tlačítka ji mají plnou s tmavým textem, odkazy ztmavenou, aby se daly číst.'},
  spolecna:{zdroj:'Kuchyň a vedení pracují se všemi školkami najednou. Vzhled proto nepatří žádné z nich: stejné písmo a karty, žádné pozadí ani obrázky.',hlavni:'Břidlicová. Školka se pozná podle barevné tečky u názvu.'},
};
/* Předloha, ze které vzhled vychází. Není to paleta pro rozhraní, proto tu nejsou tokeny: barvy loga jsou změřené z loga,
   barvy obrázků jsou průměry z obrázků na kartách a v hlavičce (přibližné). */
const DS_PREDLOHA={
  vhaaji:[['Akvarel z vhaaji.cz','Logo je černý linoryt, barvy nese akvarel.',[['#309078','Zelená'],['#C8BC85','Okrová'],['#D8A890','Růžová'],['#89A3AA','Modrošedá'],['#D8D8C0','Krémová']]],
    ['Vodovky na kartách a Dubánek','Barvy pro nové obrázky.',[['#AA7A50','Dřevo'],['#9C4A37','Cihlová'],['#C1A95C','Slámová'],['#CA6673','Malinová'],['#587437','Listová'],['#778FA8','Šedomodrá']]]],
  jaata:[['Logo','V rozhraní jsou tyhle barvy ztmavené, v původním odstínu se na text nehodí.',[['#008C42','Zelená, písmena'],['#00672B','Tmavě zelená, okraj'],['#78C35A','Světle zelená'],['#00AB9A','Tyrkysová, postavička'],['#E73976','Malinová, postavička']]],
    ['Vlna','Chomáčky, panenky a obrázky na kartách. Barvy pro nové obrázky.',[['#5778A5','Modrá'],['#6775B1','Fialkově modrá'],['#AD5262','Vínová'],['#CE3E65','Malinová'],['#7B773E','Mechová'],['#C78E30','Medová'],['#B4703F','Rezavá'],['#D4C0A6','Přírodní vlna']]]],
  maata:[['Logo','Tři lístky, každý v jedné barvě.',[['#FAA626','Oranžová'],['#F05A5B','Korálová'],['#50BE95','Zelená']]],
    ['Stříhaný papír','Obrázky na kartách a v hlavičce. Barvy pro nové obrázky.',[['#EC9539','Oranžová'],['#E86252','Korálová'],['#DCBB42','Žlutá'],['#67AB81','Zelená'],['#93B965','Světle zelená'],['#5C9D93','Modrozelená']]]],
};
const DS_TXT=DS_TXT_VSE[SKOLA.id]||DS_TXT_VSE[SKOLA.vzhled]||DS_TXT_VSE.vhaaji;
const DS_JAATA=SKOLA.id==='jaata', DS_SPOL=SKOLA.id==='spolecna';
const dsCss=getComputedStyle(document.documentElement);
const dsVal=t=>dsCss.getPropertyValue(t).trim();
const DS_AKCE=!!dsVal('--color-action');   // Jaata a Maata mají vlastní barvu tlačítek a počítadel, ostatní berou hlavní
/* barvu (i s var() a průhledností) spočítá prohlížeč; průhledná se složí na podklad */
function dsRgb(t,pod){const e=document.createElement('i');e.style.color=`var(${t})`;document.body.appendChild(e);
  const m=getComputedStyle(e).color.match(/[\d.]+/g).map(Number);e.remove();
  const a=m[3]===undefined?1:m[3];return a===1?m.slice(0,3):m.slice(0,3).map((x,i)=>x*a+pod[i]*(1-a));}
const dsLum=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*r+.7152*g+.0722*b;};
function dsKontrast(ink,bg,pod){const p=dsRgb(pod||'--color-surface'),B=dsRgb(bg,p),I=dsRgb(ink,B),a=dsLum(I),b=dsLum(B);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);}
const dsHex=t=>'#'+dsRgb(t,dsRgb('--color-surface')).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
const dsVzorky=l=>`<div class="ds-g">`+l.map(([t,n,k])=>`<div class="ds-sw"><i style="background:var(${t})"></i><div><b>${n}</b>${dsHex(t)}<br>${k}<br><code>${t}</code></div></div>`).join('')+`</div>`;
const dsBarvy=l=>`<div class="ds-g ds-male">`+l.map(([h,n])=>`<div class="ds-sw"><i style="background:${h}"></i><div><b>${n}</b>${h}</div></div>`).join('')+`</div>`;
const DS_PARY=[
  ['--color-text','--color-surface','Text v kartě'],['--color-text-muted','--color-surface','Popisky v kartě'],['--color-text-hint','--color-bg','Nejsvětlejší text na pozadí'],
  ['--color-primary','--color-surface','Odkazy a vybraná položka'],['--color-primary','--soft-primary','Vybraná položka v menu'],['--color-primary-strong','--color-bg','Nadpis na pozadí'],
  [dsVal('--color-on-action')?'--color-on-action':'--color-on-primary',DS_AKCE?'--color-action':'--color-primary-strong','Hlavní tlačítko'],...(DS_AKCE?[['--color-pop','--tint-pop','Počítadlo']]:[]),['--color-on-primary','--color-primary','Tlačítko v kartě'],['--color-primary-strong','--tint-brand','Vedlejší tlačítko'],
  ['--color-danger','--color-surface','Upozornění'],['--color-danger','--tint-rose','Počet absencí (velké číslo, stačí 3 : 1)',3],
];
const DS_STAVY=[['makeup','Náhrada','dítě zůstává déle než běžně'],['ok','V pořádku','zaplaceno, včas'],['info','Informace','odpolední, naplánováno'],['warn','Pozor','dopolední, po termínu'],['danger','Problém','po splatnosti, alergie'],['neutral','Neutrální','omluveno'],['muted','Utlumené','zrušeno, propadlé'],['brand','Školka','celodenní, předškolák']];
function dsRender(){
  const t=(k,b)=>`<div class="c-tile ${k}"><span class="num">${b[0]}</span><span class="lab">${b[1]}</span></div>`;
  let h=`<header class="ds-hero"><div><nav class="ds-tabs" aria-label="Školka">`+['vhaaji','jaata','maata','spolecna'].map(k=>SKOLY[k]).map(s=>`<a href="?skolka=${s.id}"${s.id===SKOLA.id?' aria-current="page"':''}>${s.id==='spolecna'?'Kuchyň a vedení':s.nazev}</a>`).join('')+`</nav>
    <div class="ds-zn">${SKOLA.znacka||(SKOLA.logo?`<img src="${SKOLA.logo}" alt="Logo ${SKOLA.nazev}">`:'')}<div><h1>${DS_SPOL?'Kuchyň a vedení':SKOLA.nazev}</h1><p>${DS_SPOL?'Společný vzhled pro role, které vidí všechny školky':'Design systém pro rodičovskou a průvodcovskou appku'}</p></div></div></div></header><main class="ds-in">`;
  h+=`<h2>Odkud vzhled vychází</h2><p>${DS_TXT.zdroj}</p><p><b>Hlavní barva:</b> ${DS_TXT.hlavni}</p>${SKOLA.logo||DS_SPOL?'':'<p class="ds-ne">Logo zatím chybí, appka ukazuje jen název.</p>'}`;
  if(DS_PREDLOHA[SKOLA.id])h+=`<h2>Barvy předlohy</h2><p>Odtud se odvozují barvy rozhraní a nové obrázky. V rozhraní se používají jen barvy s tokenem v další části.</p>`
    +DS_PREDLOHA[SKOLA.id].map(([n,p,l])=>`<h3>${n}</h3><p>${p}</p>${dsBarvy(l)}`).join('');
  h+=`<h2>Barvy rozhraní</h2><p>${DS_SPOL?'Hodnoty společného vzhledu.':'Tyhle barvy se mezi školkami liší.'}</p><h3>Značka a ovládání</h3>`+dsVzorky([
    ['--color-primary','Hlavní','odkazy, ikony, výběr'],['--color-primary-strong','Hlavní tmavá',DS_AKCE?'výrazné odkazy':'nadpisy, hlavní tlačítko'],
    ...(DS_AKCE?[['--color-action','Tlačítko','hlavní tlačítko'],...(dsVal('--color-on-action')?[['--color-on-action','Text na tlačítku','popisek hlavního tlačítka']]:[]),['--color-pop','Počítadlo','číslo u nadpisu'],['--tint-pop','Pod počítadlem','světlá plocha']]:[]),
    ['--color-on-primary','Text na hlavní',DS_SPOL||!dsVal('--color-on-action')?'popisek tlačítka':'text na tmavé ploše'],['--tint-brand','Světlá plocha',DS_AKCE?'vedlejší tlačítko':'vedlejší tlačítko, počítadlo'],
    ['--wash-primary','Závoj','sotva znatelný podklad'],['--soft-primary','Výběr','vybraná položka'],['--edge-primary','Obrys','linka kolem vybraného'],
    ...(DS_SPOL?[]:[['--color-accent-soft','Doplňková','jen dekorace, nikdy text']]),['--color-danger','Upozornění','chyby, dluhy, absence']])
    +`<h3>Plochy a text</h3>`+dsVzorky([['--color-bg','Pozadí','stránka'],['--color-surface','Karta','plochy s obsahem'],['--color-surface-2','Druhá plocha','neaktivní prvky, podklad'],
    ['--color-text','Text','běžný text, nadpisy karet'],['--color-text-muted','Popisky','vedlejší text'],['--color-text-hint','Nápověda','nejsvětlejší povolený text']]);
  if(DS_SPOL)h+=`<h3>Tečka školky</h3><p>Barva nikdy nestojí sama, vždy je u ní název.</p><div class="ds-row">${['Vhaaji','Jaata','Maata'].map(n=>skolkaZn(n)).join('')}</div>`+dsVzorky([['--sk-vhaaji','Vhaaji','tečka'],['--sk-jaata','Jaata','tečka'],['--sk-maata','Maata','tečka']]);
  h+=DS_SPOL?'':DS_JAATA?`<h3>Vlna v hlavičce</h3><p>Ovčí vlna s barevnými chomáčky přes horní okraj. Dole se rozplyne do krémového pozadí, nic ji neuřízne. Kontrast je snížený už v obrázku, aby se nadpis dobře četl.</p><div style="height:240px;border-radius:22px;background:var(--hlavicka) center top/cover no-repeat"></div>`
    :SKOLA.id==='maata'?`<h3>Papír v hlavičce</h3><p>Stříhaný a trhaný papír přes horní okraj, řádky pod nadpisem leží na čisté ploše.</p><div style="height:240px;border-radius:22px;background:var(--hlavicka) center top/cover no-repeat"></div>`
    :`<h3>Akvarel v pozadí</h3><p>Malba z webu školky. V appce je v hlavičce s krytím 50 % a dole se rozplývá.</p><div style="height:240px;border-radius:22px;background:var(--hlavicka) center top/cover no-repeat;opacity:.5"></div>`;
  h+=`<h2>Čitelnost</h2><p>Nejmenší povolený poměr textu a podkladu je 4,5 : 1 (WCAG AA). Hodnoty se počítají přímo z barev výše.</p><table class="ds-t"><thead><tr><th>Ukázka</th><th>Kde</th><th>Tokeny</th><th>Poměr</th></tr></thead><tbody>`
    +DS_PARY.map(([i,b,n,min=4.5])=>{const k=dsKontrast(i,b,b==='--color-bg'?'--color-bg':undefined);return `<tr><td><span class="ds-vz" style="color:var(${i});background:linear-gradient(var(${b}),var(${b})),var(--color-surface)">Eliška 14:30</span></td><td>${n}</td><td><code>${i}<br>${b}</code></td><td class="${k<min?'ds-ne':''}">${k.toFixed(1).replace('.',',')} : 1</td></tr>`;}).join('')+`</tbody></table>`;
  h+=`<h2>Společné všem školkám</h2><p>Písmo, velikosti, mezery, rozložení a význam stavů jsou všude stejné. U stavů se drobně liší jen odstín upozornění v Maatě, utlumených šedých a značkového stavu.</p>`;
  h+=`<h3>Stavy</h3><table class="ds-t"><thead><tr><th>Štítek</th><th>Použití</th><th>Tokeny</th><th>Poměr</th></tr></thead><tbody>`+DS_STAVY.map(([k,n,p])=>{const r=dsKontrast(`--state-${k}-ink`,`--state-${k}-bg`);return `<tr><td><span class="bdg" style="color:var(--state-${k}-ink);background:var(--state-${k}-bg)">${n}</span></td><td>${p}</td><td><code>--state-${k}-ink<br>--state-${k}-bg</code></td><td class="${r<4.5?'ds-ne':''}">${r.toFixed(1).replace('.',',')} : 1</td></tr>`;}).join('')+`</tbody></table>`;
  h+=`<h3>Plochy počtů a doplňky</h3>`+dsVzorky([['--tint-green','Přítomní','skvrna s počtem'],['--tint-rose','Absence','skvrna s počtem'],['--tint-blue','Dopolední','skvrna s počtem'],['--tint-ochre','Odpolední','skvrna s počtem'],['--color-accent','Okrová','výplň s tmavým textem'],['--color-accent-ink','Okrová pro text','text na světlé ploše'],['--color-info','Informace','ikony, odkazy na info'],['--color-success','V pořádku','zaplaceno, uloženo']]);
  h+=`<h3>Písmo</h3><div class="ds-2"><div class="tile"><div style="font:700 36px/1.15 var(--font-serif)">Středa 3. 6. 2026</div><p>Alegreya: nadpisy, datum v hlavičce, velká čísla.</p></div><div class="tile"><div style="font:500 20px/1.4 var(--font-sans)">Zítra jdeme k potoku, přibalte holínky.</div><p>Lexend: text, popisky, tlačítka, časy.</p></div></div>`;
  h+=`<table class="ds-t"><thead><tr><th>Ukázka</th><th>Použití</th><th>Token</th><th>Velikost</th></tr></thead><tbody>`+[['--text-display','nadpis stránky',1],['--text-number','počty',1],['--text-heading','nadpis karty',1],['--text-action','tlačítko'],['--text-body','běžný text'],['--text-small','vedlejší text'],['--text-note','poznámka'],['--text-chip','štítek, nejmenší povolený text']].map(([k,p,s])=>`<tr><td style="font:${s?600:400} var(${k})/1.2 var(${s?'--font-serif':'--font-sans'})">Dnes přijde 21</td><td>${p}</td><td><code>${k}</code></td><td>${dsVal(k).replace('.',',').replace('px',' px')}</td></tr>`).join('')+`</tbody></table>`;
  h+=`<h3>Tvary a mezery</h3><div class="ds-mz">`+[['--radius-card','karta'],['--blob-r','skvrna s počtem'],['--radius-full','tlačítko'],['--radius-md','řádek, pole']].map(([k,n])=>`<div><div class="ds-tv" style="border-radius:var(${k})"></div>${n}<br><code>${k}</code></div>`).join('')+`</div><div class="ds-mz">`+['2xs','xs','sm-tight','sm','md-tight','md','lg-tight','lg','xl-tight','xl','2xl','3xl'].map(k=>`<div><i style="width:var(--space-${k})"></i>${dsVal('--space-'+k).replace('px',' px')}<br><code>--space-${k}</code></div>`).join('')+`</div>`;
  h+=`<h2>Komponenty</h2><h3>Tlačítka</h3><div class="ds-row"><button class="btn-primary">Uložit</button><button class="btn-ghost">Zrušit</button><button class="cardlink">Všechny vzkazy <span aria-hidden="true">→</span></button><button class="btn-primary" disabled>Nejde uložit</button></div><p>Na obrazovce je jedno hlavní tlačítko. Dotyková plocha je nejméně 44 × 44 px.</p>`;
  h+=`<div class="ds-2"><div><h3>Počty docházky</h3><div class="tile"><div class="ch">Děti</div><div class="c-counts">${t('',['21','Přítomni'])}${t('t-abs',['4','Absence'])}${t('t-dop',['1','Dopolední'])}${t('t-odp',['20','Odpolední'])}</div></div></div>`
    +`<div><h3>Karta</h3><div class="tile has-kresba"><div class="ch">${kresba('akce','kresba-k')}Akce</div><p>Společné putování Ďábličákem</p><p style="color:var(--color-text-muted)">8:00–8:30, Vozovna Kobylisy</p><button class="cardlink">Detail akce <span aria-hidden="true">→</span></button></div></div></div>`;
  h+=`<h3>Docházka</h3><div class="ds-row">`+Object.values(CODES).map(([n,i,b])=>`<span class="bdg" style="color:${i};background:${b}">${n}</span>`).join('')+`</div>`;
  if(!DS_SPOL)h+=`<h2>${DS_JAATA?'Obrázky z vlny':'Kresby'}</h2><p>${DS_JAATA?'Volné věci z vlny, schválně nedokonalé. Panenka v hlavičce leží na vlně v pozadí, karty jdou přes ni. Mění se podle ročního období. Chomáčky jsou odrážky.':SKOLA.id==='vhaaji'?'V hlavičce zdraví Dubánek, dřevěná loutka školky. Podle ročního období má jiný věneček, v zimě i šálu. Karty jdou přes něj. Obrázky karet jsou malované vodovkami a stojí na lince pod nadpisem. U novinek se linky drží kočička Andělka, jinde se neopakuje.':'Obrázek v hlavičce se mění podle ročního období.'}</p><div class="ds-kr">${[4,7,10,1].map(m=>kresbaPtacek(m)).join('')}${kresba('novinky')}${['akce','tridnice','basnicka','jidlo','sestava','kalendar','narozeniny',...(DS_JAATA?['odrazka_0','odrazka_1','odrazka_2','odrazka_3']:[])].map(k=>kresba(k)).join('')}</div>`;
  const p=NAHR_PRAVIDLA[SKOLA.id];
  if(p)h+=`<h2>Čím se školka liší v obsahu</h2><table class="ds-t"><tbody><tr><td>Název v menu</td><td>${SKOLA.is}</td></tr><tr><td>Celý název</td><td>${SKOLA.plny}</td></tr><tr><td>Náhrady</td><td>${p.typ==='balik'?'Pevný počet hodin na školní rok podle docházky. Omluvy ho nemění, polovina se čerpá v 1. pololetí.':`${Math.round(p.p*100)} % z omluvených hodin.`}${p.overeno?'':' <span class="ds-ne">Pravidlo je potřeba ověřit se školkou.</span>'}</td></tr></tbody></table>`;
  document.getElementById('ds').innerHTML=h+`</main>`;
}
dsRender();

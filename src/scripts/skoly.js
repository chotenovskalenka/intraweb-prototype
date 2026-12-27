/* ŠKOLKY – jediné místo, kde se nastavuje, čím se školky liší: název, kontakty, logo
   a pravidlo náhrad. Barvy a pozadí jsou v styles/skolky.css a skolky-pozadi.css.
   Školka se volí odkazem ?skolka=vhaaji | jaata | maata (stejně jako ?role=), výchozí je Vhaaji.
   Kuchyň vaří pro všechny školky najednou, má proto vždy společný vzhled Vhaaji.
   Načítá se hned po shared.js, před data.js. */
const SKOLY={
  vhaaji:{id:'vhaaji',nazev:'Vhaaji',is:'IS Vhaaji',plny:'Lesní školka Vhaaji',logo:VHAAJI_LOGO,kontakt:{}},
  jaata:{id:'jaata',nazev:'Jaata',is:'IS Jaata',plny:'Lesní mateřská škola Jaata',logo:null,
    kontakt:{email:'lms.jaata@gmail.com',phone:'+420 603 200 512',adresa:'K Brnkám, Praha – Dolní Chabry'}},
  maata:{id:'maata',nazev:'Maata',is:'IS Maata',plny:'Dětský klub Maata',logo:null,
    kontakt:{email:'maata@maata.cz',phone:'+420 739 415 070',adresa:'Květnová 553/52, Praha – Ďáblice'}},
};
/* Pravidla náhrad. `procento` = podíl z omluvených hodin (příručka Vhaaji: 20 %).
   `balik` = pevný počet hodin na školní rok podle počtu dnů v týdnu a délky dne; omluvy ho
   nezvyšují a polovina se má vyčerpat v 1. pololetí (příručka Maaty 2024/25, „Bonusy").
   Příručka rozlišuje jen dopoledne a celé dny – odpolední docházka se tu bere jako celý den.
   Jaata a Kouzlo lesa pravidlo v podkladech nemají: převzato 20 % s příznakem k ověření. */
const NAHR_PRAVIDLA={
  vhaaji:{typ:'procento',p:.2,overeno:true},
  jaata:{typ:'procento',p:.2,overeno:false},
  kouzlo:{typ:'procento',p:.2,overeno:false},
  maata:{typ:'balik',pololeti:.5,overeno:true,
    dopoledne:{2:44,3:66,4:100,5:110},celyDen:{2:60,3:90,4:120,5:150}},
};
const balikHodin=(pr,rezim,dnu)=>(rezim==='D'?pr.dopoledne:pr.celyDen)[dnu||5];

const SKOLKA_URL=new URLSearchParams(location.search);
const SKOLA=SKOLY[SKOLKA_URL.get('role')==='kuchyn'?'vhaaji':(SKOLKA_URL.get('skolka')||'').toLowerCase()]||SKOLY.vhaaji;
document.documentElement.dataset.skolka=SKOLA.id;
document.title=document.title.replace('Vhaaji',SKOLA.nazev);
document.querySelectorAll('.is-nazev').forEach(el=>{el.textContent=SKOLA.is;});
// ikona v záložce prohlížeče je logo Vhaaji – jiná školka ho nesmí nosit
if(SKOLA.id!=='vhaaji')document.querySelectorAll('link[rel="icon"]').forEach(l=>{if(SKOLA.logo)l.href=SKOLA.logo;else l.remove();});
/* hlavička menu: logo (když ho máme) a název */
const skolaZnacka=()=>(SKOLA.logo?`<img class="brand-mark" src="${SKOLA.logo}" alt="">`:'')+`<span class="brand-txt">${SKOLA.is}</span>`;

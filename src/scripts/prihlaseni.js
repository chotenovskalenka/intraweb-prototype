/* PŘIHLÁŠENÍ – bez hesla: telefon nebo e-mail → jednorázový kód → při více rolích volba, kam jít (designérka 27. 12. 2026).
   Proč: z výzkumu lidé hesla zapomínají a část účtů má jako heslo jméno dítěte; průvodci pracovní e-mail nemají.
   Vzhled podle školky (?skolka=), bez ní společný MaHaJa. ?ucet= otevře rovnou volbu role (Přepnout roli v menu).
   Nic se neposílá ani neukládá, v prototypu platí kód 123456. */
const KOD_UKAZKA='123456';
let krok=UCET?'role':'kontakt', kontakt='', kod='', chyba='', ucet=UCET?UCET_ID:null;
const cisla=t=>t.replace(/\D/g,'').replace(/^(00)?420(?=\d{9}$)/,'');
const jeMail=t=>/^\S+@\S+\.\S+$/.test(t.trim()), jeTel=t=>/^[\d\s+()-]+$/.test(t.trim())&&cisla(t).length===9;
// Kouzlo lesa má účty zvlášť: kdo je v MaHaJa, tady účet nemá, a naopak
const zdeUcty=()=>Object.entries(UCTY).filter(([,u])=>(u.sit==='kouzlo')===(SKOLA.id==='kouzlo'));
const najdi=t=>(zdeUcty().find(([,u])=>jeMail(t)?u.mail===t.trim().toLowerCase():u.tel===cisla(t))||[])[0]||null;
const fmtTel=t=>cisla(t).replace(/(\d{3})(?=\d)/g,'$1 ');
const vstup=id=>{const u=UCTY[id];if(u.role.length===1)location.href=urlRole(id,u.role[0]);else{krok='role';render(true);}};
const chybaHtml=()=>chyba?`<p class="pr-chyba" id="prChyba" role="alert">${chyba}</p>`:'';

function kKontakt(){
  return `<h1>Přihlášení</h1><p class="pr-p">Zadejte telefon nebo e-mail, který má školka. Pošleme na něj kód, heslo není potřeba.</p>
    <form onsubmit="poslatKod(event)" novalidate><label class="pr-l" for="prK">Telefon nebo e-mail</label>
    <input class="pin" id="prK" autocomplete="username" autocapitalize="none" value="${esc(kontakt)}" ${chyba?'aria-invalid="true" aria-describedby="prChyba"':''}>${chybaHtml()}
    <button class="btn-primary btn-block">Poslat kód</button></form>
    <p class="pr-dal">Změnil se vám telefon nebo e-mail? Napište školce, upraví ho v matrice.</p>`;}
function kKod(){
  const tel=!jeMail(kontakt);
  return `<button class="back" onclick="jinyKontakt()">← Jiný telefon nebo e-mail</button><h1>Zadejte kód</h1>
    <p class="pr-p">Pokud ${tel?'číslo':'adresu'} <b>${tel?fmtTel(kontakt):esc(kontakt.trim())}</b> známe, za chvíli tam přijde šestimístný kód. Platí 10 minut.</p>
    <form onsubmit="overKod(event)" novalidate><label class="pr-l" for="prK">Kód ${tel?'z SMS':'z e-mailu'}</label>
    <input class="pin pr-kod" id="prK" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${esc(kod)}" oninput="psatKod(this)" ${chyba?'aria-invalid="true" aria-describedby="prChyba"':''}>${chybaHtml()}
    <label class="pr-pam"><input type="checkbox" checked><span>Pamatovat si přihlášení 30 dní<small>Na společném tabletu nebo počítači odškrtněte.</small></span></label>
    <button class="btn-primary btn-block">Přihlásit se</button></form>
    <p class="pr-dal">Kód nepřišel? ${tel?'':'Podívejte se i do spamu. '}<button class="pr-odkaz" onclick="kod='';chyba='';render(true);showToast('Kód odeslán znovu (jen náhled)')">Poslat znovu</button></p>`;}
const ROLE_IKONA={rodic:'profil',hospodarka:'fond',vedeni:'prehled',vedouci:'pruvodci',pruvodce:'pruvodci',kuchyn:'jidelnicek'}   /* klíče z icons.js */;
function kRole(){
  const u=UCTY[ucet];
  return `<h1>Kam chcete jít?</h1><p class="pr-p">${u.jmeno}, máte víc rolí. Mezi nimi můžete kdykoli přejít dole v menu.</p>
    <div class="pr-role">`+u.role.map(r=>{const kde=r[2]==='spolecna'?'všechny školky':SKOLY[r[2]].nazev;
      return `<a href="${esc(urlRole(ucet,r))}"><span class="ic" aria-hidden="true">${icon(ROLE_IKONA[r[0]])||''}</span><span class="pr-rn"><b>${r[1]}</b><small>${r[2]==='spolecna'?kde:skolkaZn(kde)}${r[3]?`<span>${r[3]}</span>`:''}</small></span><span aria-hidden="true">→</span></a>`;}).join('')
    +`</div><p class="pr-dal"><button class="pr-odkaz" onclick="odhlasit()">Odhlásit se</button></p>`;}
function kUkazka(){
  if(krok==='role')return '';
  return `<aside class="pr-ukazka"><b>Jen v prototypu</b>`+(krok==='kod'?`<p>Platí kód ${KOD_UKAZKA}. Nic se neposílá.</p><button class="btn-ghost" onclick="kod='${KOD_UKAZKA}';overKod()">Vyplnit kód</button>`
    :`<p>Vyzkoušejte přihlášení jako:</p>`+zdeUcty().map(([id,u])=>`<button class="btn-ghost" onclick="kontakt='${fmtTel(u.tel)}';poslatKod()">${u.jmeno} (${u.role.length===1?'jedna role':u.role.length+' role'})</button>`).join(''))+`</aside>`;}

function render(zaostrit){
  document.getElementById('prihl').innerHTML=(SKOLA.predmety?`<div class="pr-obr">${predmet('ptacek_leto','')}</div>`:'')
    +`<section class="pr-karta"><div class="pr-zn">${skolaZnacka()}</div>${{kontakt:kKontakt,kod:kKod,role:kRole}[krok]()}</section>${kUkazka()}`;
  const el=document.getElementById('prK');if(zaostrit&&el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}
}
window.poslatKod=e=>{if(e){e.preventDefault();kontakt=document.getElementById('prK').value;}
  if(!jeMail(kontakt)&&!jeTel(kontakt)){chyba=kontakt.trim()?'Tohle nevypadá jako telefon ani e-mail. Telefon má devět číslic.':'Vyplňte telefon nebo e-mail.';return render(true);}
  chyba='';kod='';krok='kod';render(true);};
window.jinyKontakt=()=>{krok='kontakt';kod='';chyba='';render(true);};
window.psatKod=el=>{const v=el.value.replace(/\D/g,'');if(v!==el.value)el.value=v;kod=v;};
// neznámý kontakt dostane stejnou odpověď jako špatný kód – z přihlášení se nesmí poznat, kdo ve školce je
window.overKod=e=>{if(e)e.preventDefault();const id=najdi(kontakt);
  if(kod.length!==6||kod!==KOD_UKAZKA||!id){chyba=kod.length!==6?'Kód má šest číslic.':'Kód nesedí. Zkontrolujte ho, nebo si pošlete nový.';return render(true);}
  chyba='';ucet=id;vstup(id);};
render();

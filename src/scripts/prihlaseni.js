/* PŘIHLÁŠENÍ – telefon nebo e-mail a heslo (designérka 27. 12. 2026: heslo, ne kód). Po přihlášení jde člověk s jednou rolí
   rovnou do appky, kdo jich má víc, vybere si na stránce „Kam chcete jít?". Zapomenuté heslo = odkaz do e-mailu.
   Vzhled podle školky (?skolka=), bez ní společný MaHaJa. ?ucet= otevře rovnou volbu role (Přepnout roli v menu).
   Nic se neposílá ani neukládá, v prototypu platí heslo „ukazka". */
const HESLO_UKAZKA='ukazka';
let krok=UCET?'role':'prihlaseni', kontakt='', heslo='', videt=false, chyba='', ucet=UCET?UCET_ID:null;
const cisla=t=>t.replace(/\D/g,'').replace(/^(00)?420(?=\d{9}$)/,'');
const jeMail=t=>/^\S+@\S+\.\S+$/.test(t.trim());
// Kouzlo lesa má účty zvlášť: kdo je v MaHaJa, tady účet nemá, a naopak
const zdeUcty=()=>Object.entries(UCTY).filter(([,u])=>(u.sit==='kouzlo')===(SKOLA.id==='kouzlo'));
const najdi=t=>(zdeUcty().find(([,u])=>jeMail(t)?u.mail===t.trim().toLowerCase():u.tel===cisla(t))||[])[0]||null;
const fmtTel=t=>cisla(t).replace(/(\d{3})(?=\d)/g,'$1 ');
const vstup=id=>{const u=UCTY[id];if(u.role.length===1)location.href=urlRole(id,u.role[0]);else{krok='role';render();}};
const chybaHtml=()=>chyba?`<p class="pr-chyba" id="prChyba" role="alert">${chyba}</p>`:'';

function kPrihlaseni(){
  return `<h1>Přihlášení</h1>
    <form onsubmit="prihlasit(event)" novalidate><label class="pr-l" for="prK">Telefon nebo e-mail</label>
    <input class="pin" id="prK" autocomplete="username" autocapitalize="none" value="${esc(kontakt)}" oninput="kontakt=this.value" ${chyba?'aria-invalid="true" aria-describedby="prChyba"':''}>
    <div class="pr-hl"><label class="pr-l" for="prH">Heslo</label><button type="button" class="pr-odkaz" onclick="naKrok('zapomenute')">Zapomenuté heslo</button></div>
    <div class="pr-heslo"><input class="pin" id="prH" type="${videt?'text':'password'}" autocomplete="current-password" autocapitalize="none" value="${esc(heslo)}" oninput="heslo=this.value" ${chyba?'aria-invalid="true" aria-describedby="prChyba"':''}>
      <button type="button" class="pr-odkaz" onclick="videt=!videt;render('prH')" aria-label="${videt?'Skrýt heslo':'Zobrazit heslo'}">${videt?'Skrýt':'Zobrazit'}</button></div>${chybaHtml()}
    <label class="pr-pam"><input type="checkbox" checked><span>Pamatovat si přihlášení 30 dní<small>Na společném tabletu nebo počítači odškrtněte.</small></span></label>
    <button class="btn-primary btn-block">Přihlásit se</button></form>`;}
function kZapomenute(){
  return `<button class="back" onclick="naKrok('prihlaseni')">← Zpět na přihlášení</button><h1>Zapomenuté heslo</h1>
    <p class="pr-p">Zadejte e-mail, který má školka. Pošleme na něj odkaz, přes který si nastavíte nové heslo.</p>
    <form onsubmit="poslatOdkaz(event)" novalidate><label class="pr-l" for="prK">E-mail</label>
    <input class="pin" id="prK" type="email" autocomplete="email" value="${esc(jeMail(kontakt)?kontakt:'')}" ${chyba?'aria-invalid="true" aria-describedby="prChyba"':''}>${chybaHtml()}
    <button class="btn-primary btn-block">Poslat odkaz</button></form>
    <p class="pr-dal">Nemáte u školky e-mail, nebo se změnil? Napište školce, upraví ho v matrice.</p>`;}
function kPoslano(){
  return `<h1>Podívejte se do e-mailu</h1><p class="pr-p">Pokud adresu <b>${esc(kontakt.trim())}</b> známe, za chvíli tam přijde odkaz na nové heslo. Když ho nevidíte, zkuste i spam.</p>
    <button class="btn-primary btn-block" onclick="naKrok('prihlaseni')">Zpět na přihlášení</button>`;}
const ROLE_IKONA={rodic:'profil',hospodarka:'fond',vedeni:'prehled',vedouci:'pruvodci',pruvodce:'pruvodci',kuchyn:'jidelnicek'}   /* klíče z icons.js */;
function kRole(){
  const u=UCTY[ucet];
  return `<h1>Kam chcete jít?</h1><p class="pr-p">${u.jmeno}, máte víc rolí. Mezi nimi můžete kdykoli přejít dole v menu.</p>
    <div class="pr-role">`+u.role.map(r=>{const kde=r[2]==='spolecna'?'všechny školky':SKOLY[r[2]].nazev;
      return `<a href="${esc(urlRole(ucet,r))}"><span class="ic" aria-hidden="true">${icon(ROLE_IKONA[r[0]])||''}</span><span class="pr-rn"><b>${r[1]}</b><small>${r[2]==='spolecna'?kde:skolkaZn(kde)}${r[3]?`<span>${r[3]}</span>`:''}</small></span><span aria-hidden="true">→</span></a>`;}).join('')
    +`</div><p class="pr-dal"><button class="pr-odkaz" onclick="odhlasit()">Odhlásit se</button></p>`;}
function kUkazka(){
  return krok!=='prihlaseni'?'':`<aside class="pr-ukazka"><b>Jen v prototypu</b><p>Heslo je ${HESLO_UKAZKA}. Vyzkoušejte přihlášení jako:</p>`
    +zdeUcty().map(([id,u])=>`<button class="btn-ghost" onclick="kontakt='${fmtTel(u.tel)}';heslo=HESLO_UKAZKA;prihlasit()">${u.jmeno} (${u.role.length===1?'jedna role':u.role.length+' role'})</button>`).join('')+`</aside>`;}

function render(zaostrit){
  document.getElementById('prihl').innerHTML=(SKOLA.predmety?`<div class="pr-obr">${predmet('ptacek_leto','')}</div>`:'')
    +`<section class="pr-karta"><div class="pr-zn">${skolaZnacka()}</div>${{prihlaseni:kPrihlaseni,zapomenute:kZapomenute,poslano:kPoslano,role:kRole}[krok]()}</section>${kUkazka()}`;
  const el=zaostrit&&document.getElementById(zaostrit);if(el){el.focus();if(el.type!=='email')el.setSelectionRange(el.value.length,el.value.length);}
}
window.naKrok=k=>{krok=k;chyba='';heslo='';videt=false;render('prK');};
// stejná odpověď na neznámý kontakt i špatné heslo – z přihlášení se nesmí poznat, kdo do školky patří
window.prihlasit=e=>{if(e)e.preventDefault();
  if(!kontakt.trim()||!heslo){chyba=!kontakt.trim()?'Vyplňte telefon nebo e-mail.':'Vyplňte heslo.';return render(!kontakt.trim()?'prK':'prH');}
  const id=najdi(kontakt);
  if(!id||heslo!==HESLO_UKAZKA){chyba='Přihlašovací údaje nesedí. Zkontrolujte je, nebo si nastavte nové heslo.';heslo='';return render('prH');}
  chyba='';ucet=id;vstup(id);};
window.poslatOdkaz=e=>{e.preventDefault();kontakt=document.getElementById('prK').value;
  if(!jeMail(kontakt)){chyba='Tohle nevypadá jako e-mail.';return render('prK');}
  chyba='';krok='poslano';render();};
render();

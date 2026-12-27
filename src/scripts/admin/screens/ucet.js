/* SCREEN: ADMIN_UCET – nastavení účtu přihlášeného člověka (telefon, e-mail, heslo). Není v menu mezi sekcemi,
   otevírá se z paty menu jako u rodiče. Kontakty zároveň slouží k přihlášení, účet je jeden pro všechny role.
   Nic se neukládá ani neověřuje, je to prototyp. */
let ucetF=null;
let UCET_BEZ=null;   // kdo v ukázkových účtech není, má kontakty prázdné (nevymýšlíme je)
const ucetData=()=>UCET||Object.values(UCTY).find(u=>u.jmeno===PRIHLASENA.jmeno)||(UCET_BEZ=UCET_BEZ||{tel:'',mail:''});
const ucetNovy=()=>({tel:ucetData().tel.replace(/(\d{3})(?=\d)/g,'$1 '),mail:ucetData().mail,h0:'',h1:'',h2:'',chyba:{}});
function renderUcetA(){
  const f=ucetF=ucetF||ucetNovy();
  const pole=(id,l,typ,ac)=>`<div class="field"><label class="l" for="uc-${id}">${l}</label><input class="pin" id="uc-${id}" type="${typ}" autocomplete="${ac}" value="${esc(f[id])}" oninput="ucetF.${id}=this.value"${f.chyba[id]?` aria-invalid="true" aria-describedby="uce-${id}"`:''}>`
    +(f.chyba[id]?`<div class="uc-chyba" id="uce-${id}" role="alert">${f.chyba[id]}</div>`:'')+`</div>`;
  return `<div class="uc"><form class="tile va-form" onsubmit="ucetKontakt(event)" novalidate><div class="ch">Kontakt a přihlášení</div>`
    +pole('tel','Telefon','tel','tel')+pole('mail','E-mail','email','email')
    +`<div class="note2">Telefonem nebo e-mailem se přihlašujete. Účet je stejný pro všechny vaše role.</div>`
    +`<div class="mbtns"><button class="btn-primary">Uložit kontakt</button></div></form>`
    +`<form class="tile va-form" onsubmit="ucetHeslo(event)" novalidate><div class="ch">Změna hesla</div>`
    +pole('h0','Současné heslo','password','current-password')+pole('h1','Nové heslo','password','new-password')+pole('h2','Nové heslo znovu','password','new-password')
    +`<div class="mbtns"><button class="btn-primary">Změnit heslo</button></div></form></div>`;
}
const ucetChyby=ch=>{ucetF.chyba=ch;render();const k=Object.keys(ch)[0];if(k)document.getElementById('uc-'+k).focus();return !k;};
window.ucetKontakt=e=>{e.preventDefault();const f=ucetF, ch={}, tel=f.tel.trim(), mail=f.mail.trim();
  if(!tel&&!mail)ch.tel='Vyplňte telefon nebo e-mail, bez nich se nepřihlásíte.';
  if(tel&&(!/^\+?[\d ]+$/.test(tel)||tel.replace(/\D/g,'').length<9))ch.tel='Telefon má mít aspoň 9 číslic.';
  if(mail&&!/^\S+@\S+\.\S+$/.test(mail))ch.mail='V e-mailu chybí zavináč nebo tečka.';
  if(!ucetChyby(ch))return;
  const u=ucetData();u.tel=tel.replace(/ /g,'');u.mail=mail;showToast('Kontakt uložen ✓');};
window.ucetHeslo=e=>{e.preventDefault();const f=ucetF, ch={};
  if(!f.h0)ch.h0='Vyplňte současné heslo.';
  if(!f.h1)ch.h1='Vyplňte nové heslo.';else if(f.h1!==f.h2)ch.h2='Nová hesla se neshodují.';
  if(!Object.keys(ch).length)f.h0=f.h1=f.h2='';
  if(ucetChyby(ch))showToast('Heslo změněno ✓');};

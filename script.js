(()=>{'use strict';
const langs=["en","ar","bg","hr","fr","de","hi","hu","it","kn","ko","lt","ml","pl","pt","ro","ru","es","ta","te","uk"];
const code=document.documentElement.lang||'en';
const rootPath=(()=>{const p=location.pathname.split('/').filter(Boolean);if(p.length&&p[p.length-1].toLowerCase()==='index.html')p.pop();if(p.length&&langs.includes(p[p.length-1]))p.pop();return '/'+(p.length?p.join('/')+'/':'')})();
const route=c=>c==='en'?rootPath+'index.html':rootPath+c+'/index.html';
const key='bsc_matrimony_language_chooser_shown';
const modal=document.querySelector('.language-modal');
const dialogSelect=document.getElementById('dialog-language');
const headerSelect=document.getElementById('header-language');
const menu=document.querySelector('.nav-links');
const menuBtn=document.querySelector('.menu-toggle');
/* Add the official donation checkout URLs here when ready. */
window.BIBLE_STUDENTS_DONATION_LINKS=window.BIBLE_STUDENTS_DONATION_LINKS||{paypal:'',razorpay:''};
const PAYMENT_LINKS=window.BIBLE_STUDENTS_DONATION_LINKS;
function go(c){try{sessionStorage.setItem(key,'1');localStorage.setItem('bsc-preferred-language',c)}catch(e){}location.href=route(c)}
function closeToEnglish(){try{sessionStorage.setItem(key,'1');localStorage.setItem('bsc-preferred-language','en')}catch(e){}if(code!=='en')location.href=route('en');else{modal?.classList.remove('open');document.body.classList.remove('no-scroll')}}
if(modal){let seen=false;try{seen=sessionStorage.getItem(key)==='1'}catch(e){}if(!seen){modal.classList.add('open');document.body.classList.add('no-scroll');if(dialogSelect)dialogSelect.value='en'}document.querySelectorAll('[data-dialog-close]').forEach(b=>b.addEventListener('click',closeToEnglish));document.querySelector('[data-dialog-continue]')?.addEventListener('click',()=>go(dialogSelect?.value||'en'));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeToEnglish()})}
if(headerSelect){headerSelect.value=code;headerSelect.addEventListener('change',()=>go(headerSelect.value))}
menuBtn?.addEventListener('click',()=>{menu?.classList.toggle('open');menuBtn.setAttribute('aria-expanded',menu?.classList.contains('open')?'true':'false')});menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
document.querySelectorAll('[data-disabled-link]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();alert(b.getAttribute('data-message')||'This link will be added soon.')}));
document.querySelectorAll('[data-donation-provider]').forEach(b=>b.addEventListener('click',()=>{const provider=b.getAttribute('data-donation-provider');const url=PAYMENT_LINKS[provider];if(url&&/^https:\/\//i.test(url)){window.open(url,'_blank','noopener,noreferrer')}else{alert(b.getAttribute('data-pending-message')||'The official donation link will be added soon.')}}));
})();
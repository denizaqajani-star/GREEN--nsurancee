const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('pointermove', e => {
    document.body.style.setProperty('--mx', `${e.clientX}px`);
    document.body.style.setProperty('--my', `${e.clientY}px`);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', () => document.body.style.setProperty('--mx','-1000px'));
}

// Original synthesized UI sounds; no external audio files.
let audio, soundEnabled=true, lastTone=0;
function unlock(){if(!soundEnabled)return;try{audio ||= new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{});}catch(e){}}
function tone(click=false){if(!soundEnabled||!audio||audio.state!=='running')return;const t=audio.currentTime;if(!click&&t-lastTone<.10)return;lastTone=t;const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(click?520:760,t);o.frequency.exponentialRampToValueAtTime(click?900:1050,t+.075);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.14);}
document.addEventListener('pointerdown',unlock,{passive:true});document.addEventListener('keydown',unlock);
document.querySelectorAll('a,button,.card-icon,.service-card,.route-country,.contact-symbol').forEach(el=>{el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')tone();});});
document.addEventListener('click',e=>{if(e.target.closest('a,button,.card-icon,.service-card,.route-country'))tone(true);});

const euDialog=document.getElementById('eu-details');
const euMore=document.getElementById('eu-more');
euMore.addEventListener('click',e=>{e.preventDefault();euDialog.showModal();document.body.style.overflow='hidden';});
euDialog.querySelector('.modal-close').addEventListener('click',()=>euDialog.close());
euDialog.addEventListener('click',e=>{if(e.target===euDialog)euDialog.close();});
euDialog.addEventListener('close',()=>{document.body.style.overflow='';euMore.focus();tone(true);});

const themeButton=document.querySelector('.theme-toggle');
const moon='<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/>';
const sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
function applyTheme(dark){document.documentElement.classList.toggle('deep-dark',dark);themeButton.setAttribute('aria-pressed',String(dark));themeButton.setAttribute('aria-label',dark?'بازگشت به تم سبز':'فعال کردن تم تیره');themeButton.querySelector('svg').innerHTML=dark?sun:moon;}
let dark=false;try{dark=localStorage.getItem('gi-theme')==='dark';}catch(e){}applyTheme(dark);
themeButton.addEventListener('click',()=>{dark=!dark;applyTheme(dark);try{localStorage.setItem('gi-theme',dark?'dark':'green');}catch(e){}});

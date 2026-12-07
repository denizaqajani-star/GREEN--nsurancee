(() => {
  'use strict';
  function init() {
    if (document.getElementById('green-support-widget')) return;
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://cdn.jsdelivr.net/npm/vazirmatn@33.0.3/Vazirmatn-font-face.css';
    document.head.appendChild(font);
    const host = document.createElement('div');
    host.id = 'green-support-widget';
    document.body.appendChild(host);
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `<style>
    :host{all:initial;position:fixed;right:16px;bottom:16px;z-index:2147483647;font-family:Vazirmatn,Tahoma,Arial,sans-serif;direction:rtl}
    *{box-sizing:border-box}button,input,a{font:inherit}button,a{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #39a96b;outline-offset:2px}
    #toggle{display:grid;place-items:center;width:62px;height:62px;border:0;border-radius:50%;background:#176b43;color:white;box-shadow:0 5px 24px #0004;margin-left:auto}
    #panel{position:absolute;right:0;bottom:76px;width:min(360px,calc(100vw - 32px));max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px);display:flex;flex-direction:column;background:white;color:#183b29;border-radius:20px;overflow:hidden;box-shadow:0 12px 50px #0004;font-size:14px}
    #panel[hidden]{display:none}header{background:#145c3b;color:white;padding:18px;position:relative}header strong{font-size:17px}header small{display:block;margin-top:8px}#close{position:absolute;left:12px;top:10px;background:none;border:0;color:white;font-size:24px}#content{overflow:auto;min-height:0;padding:12px}.bot,.user{padding:10px;border-radius:12px;margin:8px 0;line-height:1.8;overflow-wrap:anywhere}.bot{background:#edf5ef}.user{background:#176b43;color:white;margin-right:24px}#options{display:grid;gap:6px}#options button{border:1px solid #d5e5d9;background:white;color:#145c3b;border-radius:9px;padding:10px;text-align:right}form{display:flex;gap:6px;padding:10px;border-top:1px solid #eee}input{min-width:0;flex:1;border:1px solid #ccc;border-radius:9px;padding:9px;font-size:16px}form button{border:0;background:#176b43;color:white;border-radius:9px;padding:9px}#wa{margin:0 10px 10px;background:#128c4e;color:white;text-align:center;text-decoration:none;padding:12px;border-radius:10px;border:0}#wa small{display:block;margin-top:5px}footer{text-align:center;font-size:10px;color:#666;padding:0 0 10px}
    
    #toggle{position:relative;background:linear-gradient(145deg,#194b35,#081e17);border:1px solid #65eea0;color:#e2ffeb;box-shadow:0 0 22px #39ff8855;animation:gsGlow 2.8s ease-in-out infinite}
    #toggle::after{content:'';position:absolute;right:1px;top:1px;width:11px;height:11px;border-radius:50%;background:#56ff8b;border:2px solid #102b1e;box-shadow:0 0 12px #56ff8b}
    @keyframes gsGlow{50%{box-shadow:0 0 32px #39ff8880,0 0 0 7px #39ff8815}}
    @media(prefers-reduced-motion:reduce){#toggle{animation:none}}
    #panel{background:rgba(9,29,22,.96);backdrop-filter:blur(18px);color:#eaf8ef;border:1px solid #31543e;box-shadow:0 15px 50px #0008}
    header{background:#102e21;border-bottom:1px solid #294b38}header small{color:#83e7a6}.bot{background:#142f23;color:#e1eee5}.user{background:#245a3b}#options button{background:#10291e;border-color:#31543e;color:#eaf8ef;display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:500}#options button:hover{background:#1c3929}#options button span:last-child{color:#83f5a9;font-size:12px;white-space:nowrap}form{border-color:#294b38}input{background:#10291e;color:#eaf8ef;border-color:#31543e}input::placeholder{color:#a8bdb0}#wa{background:#19482e;border:1px solid #4d9866}#wa small{color:#a8d7b7}footer{color:#9ab5a4}
    </style><section id="panel" hidden lang="fa" dir="rtl"><header><strong>پشتیبانی بیمه سبز</strong><small>🟢 پاسخگویی خودکار ۲۴ ساعته</small><button id="close" aria-label="بستن" type="button">×</button></header><div id="content"><div class="bot">سلام، به بیمه سبز خوش آمدید 🌿<br>برای مشاهده قیمت، بیمه موردنظر خود را انتخاب کنید.</div><div id="options"></div><div id="messages" aria-live="polite"></div></div><form><input aria-label="پیام شما" placeholder="پیام خود را بنویسید..." autocomplete="off"><button type="submit">ارسال</button></form><button id="wa" type="button">ارتباط مستقیم با کارشناس<small>از طریق واتس‌اپ</small></button><footer>GREEN INSURANCE</footer></section><button id="toggle" type="button" aria-label="پشتیبانی بیمه سبز" aria-expanded="false"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 14v-3a9 9 0 0 1 18 0v3M21 17v1a4 4 0 0 1-4 4h-4"/><rect x="3" y="12" width="4" height="7" rx="2"/><rect x="17" y="12" width="4" height="7" rx="2"/></svg></button>`;
    const get = id => root.getElementById(id);
    const panel = get('panel'), toggle = get('toggle'), input = root.querySelector('input');
    const whatsappNumber = '905057848490'; // Confirm company number before publishing.
    let selected = '';
    function show(open){panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));}
    toggle.onclick=()=>show(panel.hidden);get('close').onclick=()=>show(false);
    function add(text,kind){const div=document.createElement('div');div.className=kind;div.textContent=text;div.style.whiteSpace="pre-line";get('messages').appendChild(div);get('content').scrollTop=get('content').scrollHeight;}
    function send(value){const text=value.trim();if(!text)return;add(text,'user');input.value='';let answer;
      if(/ترکیه/.test(text))selected='بیمه ترکیه';else if(/ارمنستان/.test(text))selected='بیمه ارمنستان';else if(/آذربایجان|اذربایجان/.test(text))selected='بیمه آذربایجان';else if(/سبز|green card/i.test(text))selected='بیمه سبز';
      const specific = /ترکیه|ارمنستان|آذربایجان|اذربایجان|سبز|green card/i.test(text);
      const pricing = /قیمت|هزینه|تعرفه|چند/.test(text);
      const prices = {'بیمه سبز':'۱۶۰ یورو','بیمه ترکیه':'۲۴۰۰ لیر ترکیه'};
      if(/مدارک/.test(text)) answer='برای اطلاع از مدارک لازم با کارشناس در واتس‌اپ ارتباط بگیرید.';
      else if(text==='استعلام قیمت' || (pricing && !specific && !selected)) answer='بیمه سبز: ۱۶۰ یورو\nبیمه ترکیه: ۲۴۰۰ لیر ترکیه\nبیمه ارمنستان و آذربایجان: استعلام از کارشناس.';
      else if(specific || (pricing && selected)) answer=prices[selected]?'قیمت '+selected+': '+prices[selected]+'. برای خرید و صدور بیمه با کارشناس ارتباط بگیرید.':'برای استعلام قیمت '+selected+' با کارشناس در واتس‌اپ ارتباط بگیرید.';
      else if(/سلام|درود/.test(text))answer='سلام، خوش آمدید! چطور می‌توانم کمکتان کنم؟';else if(/ممنون|مرسی|تشکر/.test(text))answer='خواهش می‌کنم. سفر خوبی داشته باشید.';else answer='برای راهنمایی دقیق‌تر، لطفاً از دکمه ارتباط با کارشناس استفاده کنید.';add(answer,'bot');}
    [['🌍 بیمه سبز','بیمه سبز','160 €'],['🇹🇷 بیمه ترکیه','بیمه ترکیه','2,400 TL'],['🇦🇲 بیمه ارمنستان','بیمه ارمنستان','استعلام قیمت'],['🇦🇿 بیمه آذربایجان','بیمه آذربایجان','استعلام قیمت'],['💰 استعلام قیمت بیمه','استعلام قیمت','']].forEach(([label,value,price])=>{const b=document.createElement('button');b.type='button';const name=document.createElement('span');name.textContent=label;b.appendChild(name);if(price){const tag=document.createElement('span');tag.dir='auto';tag.textContent=price;b.appendChild(tag);}b.onclick=()=>send(value);get('options').appendChild(b);});
    root.querySelector('form').onsubmit=e=>{e.preventDefault();send(input.value);};
    get('wa').onclick=()=>{const message='سلام، از سایت بیمه سبز پیام می‌دهم. '+(selected?'برای '+selected+' راهنمایی می‌خواهم.':'لطفاً راهنمایی بفرمایید.');window.open('https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

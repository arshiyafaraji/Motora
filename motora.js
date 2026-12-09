window.MOTORA_PAYMENT={bank:"نام بانک را از تنظیمات وارد کنید",card:"شماره کارت در تنظیمات بک‌اند",owner:"نام صاحب کارت"};window.MOTORA_CONTENT={bikes:null,blog:null,gallery:null,testimonials:null,faqs:null,settings:{}};

window.MOTORA_PAYMENT = window.MOTORA_PAYMENT;window.MOTORA_CONTENT = window.MOTORA_CONTENT;
document.addEventListener('DOMContentLoaded',()=>{const s=window.MOTORA_CONTENT.settings||{};if(s.site_name)document.title=s.site_name+' | موتورسیکلت‌های لوکس و اسپرت';const h=document.querySelector('.hero-content h1');if(h&&s.hero_title)h.textContent=s.hero_title;const sub=document.querySelector('.hero-content .lead');if(sub&&s.hero_subtitle)sub.textContent=s.hero_subtitle;const infos=document.querySelectorAll('.contact-info .cinfo');const vals=[s.phone,s.email,s.address,s.working_hours];infos.forEach((el,i)=>{if(vals[i]){const target=el.querySelector('span');if(target)target.textContent=vals[i];}});const foot=document.querySelector('.foot-brand p');if(foot&&s.footer_text)foot.textContent=s.footer_text;const socials=document.querySelectorAll('.foot-social a');if(s.instagram&&socials[0])socials[0].href=s.instagram;if(s.telegram&&socials[3])socials[3].href=s.telegram;
// Apply the editable brand name everywhere in visible copy, including dynamically rendered routes/cards.
const brand='MOTORA';if(brand){const replaceBrand=root=>{const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(node.parentElement&&/^(SCRIPT|STYLE|NOSCRIPT)$/.test(node.parentElement.tagName))continue;if(node.nodeValue.includes('MOTORA'))node.nodeValue=node.nodeValue.replace(/RAD MOTOR/g,brand);}root.querySelectorAll('*').forEach(el=>{for(const attr of ['aria-label','title','alt']){const v=el.getAttribute(attr);if(v&&v.includes('MOTORA'))el.setAttribute(attr,v.replace(/MOTORA/g,brand));}});};replaceBrand(document.body);const observer=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE){if(n.nodeValue.includes('MOTORA'))n.nodeValue=n.nodeValue.replace(/MOTORA/g,brand);}else if(n.nodeType===Node.ELEMENT_NODE)replaceBrand(n);})));observer.observe(document.body,{childList:true,subtree:true});document.querySelectorAll('meta[property="og:site_name"],meta[property="og:title"],meta[name="twitter:title"]').forEach(m=>{if(m.content.includes('MOTORA'))m.content=m.content.replace(/MOTORA/g,brand);});}
});


/* ============================================================
   DATA
   ============================================================ */
const IMG = {
  hero:      'https://unsplash.com/photos/0g1s4v_CpXY/download?w=1920&q=80',
  nero:      'https://unsplash.com/photos/dEywIWIJbas/download?w=1200&q=80',
  titan:     'https://unsplash.com/photos/MtEvj9s7PQU/download?w=1200&q=80',
  vortex:    'https://unsplash.com/photos/jco-JXGIuKk/download?w=1200&q=80',
  phantom:   'https://unsplash.com/photos/gUzr3I3h864/download?w=1200&q=80',
  blaze:     'https://unsplash.com/photos/yzJTUBP6ec0/download?w=1200&q=80',
  shadow:    'https://unsplash.com/photos/qgtbI31XxsI/download?w=1200&q=80',
  road:      'https://unsplash.com/photos/AJVaur563B0/download?w=1600&q=80',
  curvy:     'https://unsplash.com/photos/6Yn9rACAMRo/download?w=1600&q=80',
  highway:   'https://unsplash.com/photos/0g1s4v_CpXY/download?w=1600&q=80'
};

const PLACEHOLDER = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a1d26"/><stop offset="1" stop-color="#0a0d14"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="310" font-family="Arial" font-size="40" font-weight="900" fill="#ff3d1f" text-anchor="middle" letter-spacing="6">MOTORA</text></svg>'
);

const CAT = { sport:'اسپرت', naked:'نیکد', track:'پیست', cruiser:'کروزر', touring:'تورینگ', adventure:'ماجراجویی', scooter:'اسکوتر', standard:'استاندارد' };
const normalizeBikeCategory = value => {
  const raw=String(value||'').trim().toLowerCase();
  const aliases={sports:'sport',superbike:'sport',اسپرت:'sport',nakedbike:'naked',street:'naked',نیکد:'naked',پیست:'track',race:'track',کروزر:'cruiser',cruisers:'cruiser',tour:'touring',adventure_touring:'adventure',اسکوتر:'scooter',استاندارد:'standard'};
  return aliases[raw] || (CAT[raw] ? raw : raw || 'other');
};

let BIKES = (window.MOTORA_CONTENT && window.MOTORA_CONTENT.bikes && window.MOTORA_CONTENT.bikes.length) ? window.MOTORA_CONTENT.bikes : [
  {
    id:'nero-r', name:'NERO R', cat:'sport', badge:'NEW', price:485, stock:3,
    cc:999, power:214, speed:299, accel:2.9, torque:118, weight:175,
    img:IMG.nero, tagline:'اسپرت‌تیونینگ با تکنولوژی مستقیم از MotoGP',
    desc:'سبک، تیز و بی‌رحم روی پیست. NERO R با شاسی آلومینیومی و الکترونیک نسل جدید، مرز بین موتور جاده و پیست را از بین می‌برد.',
    colors:[['#ff3d1f','قرمز آتشین'],['#1a1a1a','مشکی مات'],['#e8e8e8','سفید صدفی'],['#9aa0a8','نقره‌ای']],
    features:['کنترل کشش ۶ حالته','کوییک‌شیفتر دوطرفه','ترمز ABS کورنرینگ','داشبورد TFT ۵ اینچ','حالت‌های رانندگی قابل تنظیم','تعلیق الکترونیکی Öhlins']
  },
  {
    id:'titan-x', name:'TITAN X', cat:'naked', badge:'LIMITED', price:610, stock:2,
    cc:1200, power:208, speed:280, accel:3.1, torque:130, weight:190,
    img:IMG.titan, tagline:'هایپرنیکد با طراحی تهاجمی',
    desc:'موتوری که هر پیچ را به یک نمایش تبدیل می‌کند. TITAN X با گشتاور عظیم و ارگونومی خیابانی، سلطان نیکدهای مدرن است.',
    colors:[['#ff3d1f','قرمز آتشین'],['#1a1a1a','مشکی مات'],['#2d4a6b','آبی شب']],
    features:['موتور V4 ۱۲۰۰ سی‌سی','کلاچ لغزشی','حالت‌های Urban / Sport / Track','چراغ LED ماتریسی','سیستم صوتی بلوتوث','تعلیق نیمه‌فعال']
  },
  {
    id:'vortex-rs', name:'VORTEX RS', cat:'track', badge:'TRACK', price:390, stock:1,
    cc:765, power:165, speed:270, accel:3.3, torque:88, weight:160,
    img:IMG.vortex, tagline:'پیست‌محور با آیرودینامیک پیشرفته',
    desc:'ساخته‌شده برای زمان‌گیری. VORTEX RS با بال‌های آیرودینامیکی، شاسی سبک و تنظیمات کاملاً قابل شخصی‌سازی، ابزار دقیق پیست است.',
    colors:[['#00d4ff','آبی یخی'],['#1a1a1a','مشکی مات'],['#a6ff00','سبز سمی']],
    features:['بال‌های آیرودینامیکی کربنی','شاسی فولاد کرومولی سبک','اگزوز تیتانیومی مسابقه‌ای','کوییک‌شیفتر','لاگ‌بوک دیجیتال','وزن ۱۶۰ کیلوگرم']
  },
  {
    id:'phantom-s', name:'PHANTOM S', cat:'cruiser', badge:'', price:445, stock:4,
    cc:1140, power:150, speed:230, accel:3.8, torque:145, weight:215,
    img:IMG.phantom, tagline:'کروزر لوکس برای سفرهای طولانی',
    desc:'راحتی، شکوه و گشتاور بی‌پایان. PHANTOM S با صندلی چرمی، سیستم صوتی پریمیوم و تعلیق نرم، جاده را به خانه دوم تبدیل می‌کند.',
    colors:[['#1a1a1a','مشکی مات'],['#6b2d2d','قرمز شرابی'],['#c9a227','طلایی']],
    features:['موتور V-Twin ۱۱۴۰ سی‌سی','صندلی چرمی دوخته‌شده','سیستم صوتی ۴ بلندگو','کروز کنترل','کیسه‌های چرمی جانبی','تعلیق بادی']
  },
  {
    id:'blaze-900', name:'BLAZE 900', cat:'sport', badge:'', price:420, stock:5,
    cc:890, power:180, speed:285, accel:3.0, torque:100, weight:168,
    img:IMG.blaze, tagline:'اسپرت میان‌رده با تعادل عالی',
    desc:'بین عملکرد روزمره و هیجان پیست. BLAZE 900 با موتور سه‌سیلندر و ارگونومی هوشمند، انتخاب اول riders شهری است.',
    colors:[['#ff3d1f','قرمز آتشین'],['#1a1a1a','مشکی مات'],['#e8e8e8','سفید صدفی']],
    features:['موتور سه‌سیلندر ۸۹۰ سی‌سی','کوییک‌شیفتر','حالت‌های رانندگی','ترمز ABS','داشبورد رنگی','چراغ LED']
  },
  {
    id:'shadow-r', name:'SHADOW R', cat:'naked', badge:'', price:520, stock:3,
    cc:1000, power:195, speed:275, accel:3.2, torque:115, weight:182,
    img:IMG.shadow, tagline:'نیکد با شخصیت خیابانی',
    desc:'واکنش فوری گاز و کنترل کامل در ترافیک. SHADOW R برای کسانی است که شهر را پیست شخصی خود می‌دانند.',
    colors:[['#1a1a1a','مشکی مات'],['#2d4a6b','آبی شب'],['#ff3d1f','قرمز آتشین']],
    features:['موتور ۱۰۰۰ سی‌سی','شاسی سبک','حالت Urban','چراغ LED','تعلیق قابل تنظیم','کلاچ لغزشی']
  }
]


const BLOG = (window.MOTORA_CONTENT && window.MOTORA_CONTENT.blog && window.MOTORA_CONTENT.blog.length) ? window.MOTORA_CONTENT.blog : [
  { id:'first-ride-nero', title:'اولین سواری با NERO R: از نمایشگاه تا پیست', cat:'تجربه سواری', img:IMG.road, date:'۱۲ آبان ۱۴۰۴', read:'۶ دقیقه', author:'آرش رضایی', excerpt:'سه روز با NERO R در جاده چالوس و پیست آزادی. آیا این موتور می‌تواند انتظارات را برآورده کند؟', body:`
    <p>وقتی کلید را می‌چرخانی، صدای موتور مثل یک اخطار است. NERO R با ۲۱۴ اسب بخار قدرت، در نگاه اول شاید ترسناک به نظر برسد، اما الکترونیک هوشمند آن اجازه نمی‌دهد که این قدرت از کنترل خارج شود.</p>
    <h2>روز اول: شهر</h2>
    <p>در ترافیک تهران، NERO R شگفت‌زده می‌کند. حالت Urban، پاسخ گاز را نرم می‌کند و کلاچ سبک، سواری را در ترافیک قابل تحمل می‌سازد. صندلی نسبتاً بلند است، اما ارگونومی آن برای راننده‌ای با قد ۱۸۰ سانتی‌متر راحت است.</p>
    <blockquote>«تفاوت اصلی NERO R با رقبا، حس اطمینانی است که در سرعت‌های بالا به راننده می‌دهد.»</blockquote>
    <h2>روز دوم: جاده چالوس</h2>
    <p>در پیچ‌های چالوس، شاسی آلومینیومی و تعلیق Öhlins کار خود را نشان می‌دهند. موتور دقیقاً همان‌جایی می‌رود که می‌خواهی و بازخورد فرمان، بی‌نظیر است. کنترل کشش در حالت Sport اجازه می‌دهد کمی لیز بخوری، اما نه بیشتر.</p>
    <h2>روز سوم: پیست آزادی</h2>
    <p>اینجا خانه واقعی NERO R است. با حالت Track و کوییک‌شیفتر، زمان دور پیست به طرز محسوسی کاهش پیدا می‌کند. ترمزهای ABS کورنرینگ در ورودی پیچ‌ها، اعتماد کامل می‌دهند.</p>
    <h2>جمع‌بندی</h2>
    <p>NERO R یک موتور کامل نیست — مصرف سوخت بالا، گرمای موتور در ترافیک و قیمت آن از جمله نقاط ضعف هستند. اما اگر به دنبال موتوری هستید که هم در شهر و هم در پیست احساس زنده بودن بدهد، NERO R یکی از بهترین گزینه‌های بازار است.</p>
  `},
  { id:'choose-first-bike', title:'چطور اولین موتورسیکلت خود را انتخاب کنیم؟', cat:'راهنمای خرید', img:IMG.curvy, date:'۵ آبان ۱۴۰۴', read:'۸ دقیقه', author:'تیم MOTORA', excerpt:'از حجم موتور تا سبک سواری؛ چک‌لیستی که قبل از خرید اولین موتور باید بدانید.', body:`
    <p>خرید اولین موتورسیکلت یکی از هیجان‌انگیزترین تصمیم‌های زندگی است، اما بدون تحقیق می‌تواند به یک تجربه پرهزینه تبدیل شود. در این راهنما، مهم‌ترین فاکتورها را بررسی می‌کنیم.</p>
    <h2>۱. حجم موتور مناسب</h2>
    <p>برای شروع، موتورهای ۲۵۰ تا ۴۰۰ سی‌سی بهترین انتخاب هستند. قدرت کافی برای بزرگراه، اما نه آن‌قدر زیاد که کنترل را سخت کند.</p>
    <h2>۲. سبک سواری</h2>
    <ul><li><strong>نیکد:</strong> ارگونومی راحت، مناسب شهر و سفرهای کوتاه.</li><li><strong>اسپرت:</strong> هیجان بیشتر، اما ارگونومی خمیده و خسته‌کننده در ترافیک.</li><li><strong>کروزر:</strong> راحتی حداکثری برای سفرهای طولانی.</li></ul>
    <h2>۳. وزن و قد</h2>
    <p>حتماً قبل از خرید بنشینید و وزن موتور را در حالت ایستاده تست کنید. موتوری که در نمایشگاه سبک به نظر می‌رسد، ممکن است در ترافیک سنگین شود.</p>
    <blockquote>«بهترین موتور، قوی‌ترین موتور نیست؛ موتوری است که با آن احساس راحتی می‌کنید.»</blockquote>
    <h2>۴. هزینه‌های پنهان</h2>
    <p>بیمه، مالیات، سرویس دوره‌ای، لاستیک و تجهیزات ایمنی را در بودجه خود لحاظ کنید. به‌طور کلی، سالانه حدود ۱۰٪ ارزش موتور را برای نگهداری در نظر بگیرید.</p>
  `},
  { id:'tehran-ride-spots', title:'۵ مسیر رویایی برای سواری در اطراف تهران', cat:'مسیرشناسی', img:IMG.highway, date:'۲۸ مهر ۱۴۰۴', read:'۵ دقیقه', author:'نیلوفر کاظمی', excerpt:'از جاده فشم تا گردنه امامزاده هاشم؛ مسیرهایی که هر موتورسواری باید تجربه کند.', body:`
    <p>تهران با وجود ترافیکش، دروازه‌ای به برخی از زیباترین جاده‌های ایران است. در این مقاله، پنج مسیر محبوب موتورسواران را معرفی می‌کنیم.</p>
    <h2>۱. جاده فشم — امامزاده هاشم</h2>
    <p>مسیری کوهستانی با پیچ‌های نرم و منظره‌های نفس‌گیر. مناسب برای سواری آرام و لذت‌بردن از طبیعت.</p>
    <h2>۲. جاده چالوس</h2>
    <p>کلاسیک‌ترین مسیر موتورسواری ایران. پیچ‌های تند، تونل‌ها و کنار رودخانه. در روزهای تعطیل شلوغ است، پس صبح زود حرکت کنید.</p>
    <h2>۳. جاده هراز</h2>
    <p>برای کسانی که به دنبال مسیرهای طولانی‌تر و سریع‌تر هستند. گردنه امامزاده هاشم یکی از بهترین نقاط برای توقف و عکاسی است.</p>
    <h2>۴. جاده لواسان — کند</h2>
    <p>مسیری کوتاه اما فنی با پیچ‌های باریک. مناسب برای تمرین کنترل موتور در سرعت‌های پایین.</p>
    <h2>۵. جاده طالقان</h2>
    <p>دور از شلوغی، با مناظر روستایی و جاده‌های خلوت. برای سفر یک‌روزه عالی است.</p>
    <blockquote>«قبل از هر سفر، وضعیت لاستیک، ترمز و روغن را بررسی کنید. جاده هرگز بخشش نمی‌کند.»</blockquote>
  `}
];

const TESTIMONIALS = (window.MOTORA_CONTENT && window.MOTORA_CONTENT.testimonials && window.MOTORA_CONTENT.testimonials.length) ? window.MOTORA_CONTENT.testimonials : [
  { name:'آرش رضایی', role:'مالک NERO R', text:'بعد از سه سال سواری با برندهای مختلف، این اولین موتوری است که واقعاً حس می‌کنم برای من ساخته شده. واکنش گاز و پایداری در سرعت بالا فوق‌العاده است.', rating:5 },
  { name:'نیلوفر کاظمی', role:'مالک VORTEX RS', text:'تست‌درایو رایگانشان را رزرو کردم و بعد از ده دقیقه فهمیدم این همان موتوری است که می‌خواهم. تیم پشتیبانی هم واقعاً حرفه‌ای است.', rating:5 },
  { name:'سعید محمدی', role:'مالک TITAN X', text:'کیفیت ساخت و توجه به جزئیات در حد برندهای اروپایی است. سرویس دوره‌ای هم بدون دردسر و در زمان مقرر انجام شد.', rating:4 }
];

const FAQS = (window.MOTORA_CONTENT && window.MOTORA_CONTENT.faqs && window.MOTORA_CONTENT.faqs.length) ? window.MOTORA_CONTENT.faqs : [
  { q:'آیا امکان مشاهده مدل‌ها وجود دارد؟', a:'بله. از بخش موتورها می‌توانید مدل‌های نمایشی را بررسی کنید و در نمایشگاه سه‌بعدی، مدل‌های عمومی را از زاویه‌های مختلف ببینید.' },
  { q:'آیا مدل‌های سه‌بعدی مربوط به محصولات واقعی هستند؟', a:'خیر. مدل‌های بخش سه‌بعدی نمونه‌های عمومی برای نمایش تعاملی هستند و به سازنده یا محصول واقعی مشخصی نسبت داده نمی‌شوند.' },
  { q:'اطلاعات قیمت و موجودی از کجا دریافت می‌شود؟', a:'قیمت، موجودی و مشخصات نهایی باید پیش از انتشار از فروشنده یا منبع رسمی همان محصول دریافت و در پنل مدیریت ثبت شوند.' },
  { q:'شرایط گارانتی چگونه است؟', a:'شرایط گارانتی به سازنده، واردکننده و فروشنده هر موتورسیکلت بستگی دارد. پیش از خرید، دفترچه و مدارک رسمی همان محصول را بررسی کنید.' }
];

const DEALERS = [];

const CONFIG_DATA = {
  models:[
    { id:'nero-r', name:'NERO R', price:485, img:IMG.nero },
    { id:'titan-x', name:'TITAN X', price:610, img:IMG.titan },
    { id:'vortex-rs', name:'VORTEX RS', price:390, img:IMG.vortex },
    { id:'phantom-s', name:'PHANTOM S', price:445, img:IMG.phantom }
  ],
  colors:[
    { name:'قرمز آتشین', price:0, color:'#ff3d1f' },
    { name:'مشکی مات', price:15, color:'#1a1a1a' },
    { name:'سفید صدفی', price:20, color:'#e8e8e8' },
    { name:'نقره‌ای تیتانیوم', price:35, color:'#9aa0a8' }
  ],
  wheels:[ {name:'استاندارد',price:0}, {name:'فورج',price:45}, {name:'کربن',price:90} ],
  exhausts:[ {name:'استاندارد',price:0}, {name:'تیتانیوم',price:25}, {name:'کربن کامل',price:55} ]
};

const GALLERY = (window.MOTORA_CONTENT && window.MOTORA_CONTENT.gallery && window.MOTORA_CONTENT.gallery.length) ? window.MOTORA_CONTENT.gallery : [
  { name:'NERO R', img:IMG.nero, cls:'' },
  { name:'TITAN X', img:IMG.titan, cls:'wide' },
  { name:'VORTEX RS', img:IMG.vortex, cls:'' },
  { name:'PHANTOM S', img:IMG.phantom, cls:'tall' },
  { name:'BLAZE 900', img:IMG.blaze, cls:'' },
  { name:'SHADOW R', img:IMG.shadow, cls:'' }
];

/* ============================================================
   UTILS
   ============================================================ */
const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

// ✅ اصلاح شد: استفاده از en-US تا اعداد انگلیسی نمایش داده شوند و فونت Orbitron اعمال شود
const fmt = n => Number(n).toLocaleString('en-US');

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const store = {
  get(k, d){ try { const v = localStorage.getItem('velocity.'+k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem('velocity.'+k, JSON.stringify(v)); } catch(e){} }
};

function toast(msg, type='ok'){
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  const icon = type==='ok' ? '✓' : type==='warn' ? '⚠' : '✕';
  el.innerHTML = `<span style="font-weight:900">${icon}</span><span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.style.animation = 'toastOut .3s forwards'; setTimeout(() => el.remove(), 300); }, 3600);
}

function loadScript(src, cb){
  if (document.querySelector(`script[src="${src}"]`)) { cb && cb(); return; }
  const s = document.createElement('script');
  s.src = src; s.onload = cb; document.head.appendChild(s);
}

document.addEventListener('error', e => {
  const t = e.target;
  if (t && t.tagName === 'IMG' && !t.dataset.fallback) { t.dataset.fallback = '1'; t.src = PLACEHOLDER; }
}, true);

/* ============================================================
   PRELOADER
   ============================================================ */
(function(){
  const pre = $('#preloader'), num = $('#preNum'), bar = $('#preBar');
  let p = 0;
  const tick = setInterval(() => {
    p += Math.random()*14 + 6;
    if (p >= 100) { p = 100; clearInterval(tick); setTimeout(() => pre.classList.add('done'), 380); }
    num.textContent = Math.floor(p);
    bar.style.width = p + '%';
  }, 100);
})();

/* ============================================================
   CURSOR
   ============================================================ */
(function(){
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  document.body.classList.add('has-cursor');
  const dot = $('.cursor-dot'), ring = $('.cursor-ring');
  let mx = innerWidth/2, my = innerHeight/2, rx = mx, ry = my;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });
  (function loop(){
    rx += (mx-rx)*0.16; ry += (my-ry)*0.16;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => {
    if (e.target.closest('a,button,.card,.g-item,.dot,.swatch,.pill,.filter,.cal-day,.time-slot,.pg-thumbs button,.pcolor,.dealer-item,.blog-card')) ring.classList.add('grow');
  });
  document.addEventListener('mouseout', e => {
    if (!e.relatedTarget || !e.relatedTarget.closest?.('a,button,.card,.g-item,.dot,.swatch,.pill,.filter,.cal-day,.time-slot,.pg-thumbs button,.pcolor,.dealer-item,.blog-card')) ring.classList.remove('grow');
  });
})();

/* ============================================================
   THEME + ACCENT
   ============================================================ */
(function(){
  const savedTheme = store.get('theme', 'dark');
  if (savedTheme === 'light') document.body.classList.add('light');
  updateThemeIcon();

  $('#themeBtn').addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    store.set('theme', isLight ? 'light' : 'dark');
    updateThemeIcon();
  });
  function updateThemeIcon(){
    const ic = $('#themeIcon');
    ic.innerHTML = document.body.classList.contains('light')
      ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
      : '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>';
  }

  const savedAccent = store.get('accent', null);
  if (savedAccent) {
    document.documentElement.style.setProperty('--accent', savedAccent.a);
    document.documentElement.style.setProperty('--accent2', savedAccent.b);
  }
  $$('.dot').forEach((dot, i) => {
    if (savedAccent && savedAccent.idx === i) { $$('.dot').forEach(d => d.classList.remove('active')); dot.classList.add('active'); }
    dot.addEventListener('click', () => {
      $$('.dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      document.documentElement.style.setProperty('--accent', dot.dataset.a);
      document.documentElement.style.setProperty('--accent2', dot.dataset.b);
      store.set('accent', {a:dot.dataset.a, b:dot.dataset.b, idx:i});
    });
  });
})();

/* ============================================================
   NAV
   ============================================================ */
(function(){
  const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), {passive:true});
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => {
    if (e.target.tagName === 'A') { burger.classList.remove('open'); links.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
  });

  const map = {};
  $$('.nav-links a').forEach(a => { const h = a.getAttribute('href'); if (h && h.startsWith('#') && !h.startsWith('#/')) map[h.slice(1)] = a; });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        $$('.nav-links a').forEach(a => a.classList.remove('active'));
        const a = map[e.target.id]; if (a) a.classList.add('active');
      }
    });
  }, {rootMargin:'-45% 0px -50% 0px'});
  ['home','bikes','specs','config','gallery','blog','contact'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
})();

/* ============================================================
   SCROLL / REVEAL / COUNTER / BARS
   ============================================================ */
(function(){
  const prog = $('#scrollProgress');
  let raf = null;
  function onScroll(){
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? y/h*100 : 0) + '%';
    $('#backTop').classList.toggle('show', y > 600);
  }
  addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { onScroll(); raf = null; }); }, {passive:true});
  onScroll();

  const io = new IntersectionObserver(entries => {
    entries.forEach((e,i) => {
      if (e.isIntersecting) { e.target.style.transitionDelay = (i*70)+'ms'; e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.12, rootMargin:'0px 0px -50px 0px'});
  $$('[data-reveal]').forEach(el => io.observe(el));

  $$('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.decimal||'0');
    const io2 = new IntersectionObserver(en => {
      en.forEach(e => {
        if (!e.isIntersecting) return;
        const t0 = performance.now(), dur = 1500;
        (function tick(t){
          const p = Math.min((t-t0)/dur, 1), eased = 1 - Math.pow(1-p,3);
          el.textContent = (target*eased).toFixed(dec);
          if (p < 1) requestAnimationFrame(tick); else el.textContent = target.toFixed(dec);
        })(t0);
        io2.unobserve(e.target);
      });
    }, {threshold:.5});
    io2.observe(el);
  });

  const ioBar = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.value+'%'; ioBar.unobserve(e.target); } });
  }, {threshold:.5});
  $$('.bar i').forEach(b => ioBar.observe(b));

  $('#backTop').addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));
})();

/* ============================================================
   STATE
   ============================================================ */
const state = {
  filter:'all',
  query:'',
  compare:new Set(store.get('compare', [])),
  wishlist:new Set(store.get('wishlist', [])),
  currentProduct:null,
  cart:store.get('cart', [])
};

function cartCount(){ return state.cart.reduce((n,x)=>n+(Number(x.qty)||0),0); }
function cartTotal(){ return state.cart.reduce((n,x)=>{const b=BIKES.find(y=>y.id===x.id);return n+(b?b.price*(Number(x.qty)||0):0);},0); }
function saveCart(){store.set('cart',state.cart);const el=$('#cartCount');if(el){el.hidden=cartCount()===0;el.textContent=cartCount();}}
function addToCart(id){const b=BIKES.find(x=>x.id===id);if(!b)return;if(b.stock<=0&&b.availabilityMode!=='preorder'){toast('این محصول فعلاً موجود نیست','warn');return;}const found=state.cart.find(x=>x.id===id);if(found)found.qty=Math.min((found.qty||1)+1,99);else state.cart.push({id,qty:1});saveCart();toast('محصول به سبد خرید اضافه شد');}
saveCart();

function saveCompare(){ store.set('compare', [...state.compare]); updateCompareBar(); }
function saveWishlist(){ store.set('wishlist', [...state.wishlist]); updateWishBadge(); }

function updateWishBadge(){
  const n = state.wishlist.size;
  const el = $('#wishCount');
  el.hidden = n === 0;
  el.textContent = n;
}

/* ============================================================
   BIKE CARDS
   ============================================================ */
function bikeCard(b){
  const wished = state.wishlist.has(b.id);
  const compared = state.compare.has(b.id);
  return `
    <article class="card" data-id="${b.id}" data-cat="${b.cat}">
      <div class="card-media">
        <img class="bike-card-image" data-card-image="${esc(b.id)}" src="${esc(b.img)}" alt="${esc(b.name)}" loading="lazy" decoding="async">
        <span class="badge ${b.badge?'':'dim'}">${b.badge || 'AVAILABLE'}</span>
        ${(Array.isArray(b.colors)&&b.colors.length)?`<div class="card-color-swatches" aria-label="انتخاب رنگ محصول">${b.colors.map((c,i)=>`<button type="button" class="card-color-swatch ${i===0?'active':''}" data-card-color="${esc(b.id)}" data-color-index="${i}" style="--swatch:${esc(c[0]||'#222222')}" title="${esc(c[1]||'رنگ محصول')}" aria-label="${esc(c[1]||'رنگ محصول')}"></button>`).join('')}</div>`:''}
      </div>
      <div class="card-body">
        <div class="card-top">
          <span class="card-cat">${(CAT[b.cat]||b.cat||'MOTORCYCLE').toString().toUpperCase()}</span>
          <span class="stock">${b.stock>0?`${b.stock} دستگاه موجود`:((b.availabilityMode==='preorder')?'پیش‌سفارش فعال':'ناموجود')}</span>
        </div>
        <h3 class="en">${b.name}</h3>
        <p class="desc">${b.desc}</p>
        <div class="card-bottom">
          <span class="price">${fmt(b.price)} <small>میلیون تومان</small></span>
        </div>
        <div class="card-actions">
          <a class="btn btn-ghost btn-sm" href="#/bike/${b.id}">جزئیات</a>
          <button class="btn btn-primary btn-sm" data-add-cart="${b.id}" ${b.stock<=0&&b.availabilityMode!=='preorder'?'disabled':''}>افزودن به سبد</button>
          <button class="cmp-btn ${compared?'on':''}" data-cmp="${b.id}" aria-label="افزودن به مقایسه" title="مقایسه">⇄</button>
          <button class="wish-btn ${wished?'on':''}" data-wish="${b.id}" aria-label="افزودن به علاقه‌مندی" title="علاقه‌مندی">♥</button>
        </div>
      </div>
    </article>`;
}

function renderBikes(){
  let list = state.filter === 'all' ? BIKES : BIKES.filter(b => b.cat === state.filter);
  if (state.query) {
    const q = state.query.toLowerCase();
    list = list.filter(b => (b.name+' '+b.desc+' '+CAT[b.cat]).toLowerCase().includes(q));
  }
  const grid = $('#bikeGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
      <h3>نتیجه‌ای پیدا نشد</h3><p>عبارت جستجو یا فیلتر را تغییر دهید.</p>
      <button class="btn btn-ghost btn-sm" onclick="document.getElementById('bikeSearch').value='';document.getElementById('bikeSearch').dispatchEvent(new Event('input'));">پاک کردن جستجو</button>
    </div>`;
    return;
  }
  grid.innerHTML = list.map(bikeCard).join('');
  $$('#bikeGrid .card').forEach((c,i) => c.style.animationDelay = (i*55)+'ms');
}

/* filters */
$('#filters').addEventListener('click', e => {
  const f = e.target.closest('.filter'); if (!f) return;
  $$('.filter').forEach(x => x.classList.remove('active'));
  f.classList.add('active');
  state.filter = f.dataset.filter;
  renderBikes();
});
$('#bikeSearch').addEventListener('input', e => {
  state.query = e.target.value.trim();
  renderBikes();
});

/* compare / wishlist clicks */
document.addEventListener('click', e => {
  const addCart = e.target.closest('[data-add-cart]');
  if(addCart){e.preventDefault();addToCart(addCart.dataset.addCart);return;}
  const cardColor = e.target.closest('[data-card-color]');
  if (cardColor) {
    e.preventDefault(); e.stopPropagation();
    const bike = BIKES.find(x => x.id === cardColor.dataset.cardColor);
    if (!bike) return;
    const color = (bike.colors || [])[Number(cardColor.dataset.colorIndex)];
    const card = cardColor.closest('.card');
    const image = card && card.querySelector('[data-card-image]');
    if (image) image.src = (color && color[2] && String(color[2]).trim()) ? color[2] : bike.img;
    card.querySelectorAll('[data-card-color]').forEach(x => x.classList.toggle('active', x === cardColor));
    return;
  }
  const cmpBtn = e.target.closest('[data-cmp]');
  if (cmpBtn) {
    const id = cmpBtn.dataset.cmp;
    if (state.compare.has(id)) state.compare.delete(id);
    else if (state.compare.size >= 4) { toast('حداکثر ۴ موتور قابل مقایسه است','warn'); return; }
    else state.compare.add(id);
    saveCompare(); syncCardButtons(); return;
  }
  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    if (state.wishlist.has(id)) { state.wishlist.delete(id); toast('از علاقه‌مندی‌ها حذف شد'); }
    else { state.wishlist.add(id); toast('به علاقه‌مندی‌ها اضافه شد'); }
    saveWishlist(); syncCardButtons(); return;
  }
});

function syncCardButtons(){
  $$('#bikeGrid [data-cmp]').forEach(btn => btn.classList.toggle('on', state.compare.has(btn.dataset.cmp)));
  $$('#bikeGrid [data-wish]').forEach(btn => btn.classList.toggle('on', state.wishlist.has(btn.dataset.wish)));
}

/* 3D tilt */
(function(){
  if (!matchMedia('(hover:hover)').matches) return;
  document.addEventListener('mousemove', e => {
    const card = e.target.closest?.('#bikeGrid .card'); if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width - .5, y = (e.clientY-r.top)/r.height - .5;
    card.style.transform = `perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`;
  });
  document.addEventListener('mouseout', e => {
    const card = e.target.closest?.('#bikeGrid .card');
    if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
  });
})();

/* ============================================================
   GALLERY / TESTIMONIALS / FAQ / BLOG PREVIEW / CONFIG
   ============================================================ */
function renderGallery(){
  $('#galleryGrid').innerHTML = GALLERY.map((g,i) => `
    <div class="g-item ${g.cls}" data-g="${i}">
      <img src="${g.img}" alt="${g.name}" loading="lazy" decoding="async">
      <div class="g-cap en">${g.name}</div>
    </div>`).join('');
}
renderGallery();

$('#galleryGrid').addEventListener('click', e => {
  const item = e.target.closest('[data-g]'); if (!item) return;
  const g = GALLERY[+item.dataset.g];
  openModal(`<img src="${g.img}" alt="${g.name}" style="width:100%;border-radius:16px;max-height:65vh;object-fit:cover"><h3 class="en" style="font-size:24px;margin-top:18px;text-align:center">${g.name}</h3>`);
});

(function(){
  const box = $('#homepageReviews');
  if (!box) return;
  fetch('api/reviews.php', {headers:{'Accept':'application/json'}})
    .then(r => { if(!r.ok) throw new Error('reviews'); return r.json(); })
    .then(data => {
      const reviews = (data.reviews || []).filter(r => r && r.comment);
      if (!reviews.length) {
        box.innerHTML = '<div class="review-home-empty">هنوز نظر تأییدشده‌ای ثبت نشده است. پس از ثبت و تأیید اولین نظر، تجربه مشتریان در این قسمت نمایش داده می‌شود.</div>';
        return;
      }
      box.innerHTML = reviews.map(r => {
        const rating = Math.max(1, Math.min(5, Number(r.rating) || 5));
        const name = String(r.full_name || 'مشتری MOTORA');
        const product = String(r.product_name || 'محصول MOTORA');
        const comment = String(r.comment || '');
        const safe = v => v.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        return `<article class="review-home-card"><div class="review-home-stars" aria-label="${rating} از ۵ ستاره">${'★'.repeat(rating)}${'☆'.repeat(5-rating)}</div><p class="review-home-comment">${safe(comment)}</p><div class="review-home-meta"><b>${safe(name)}</b><span>${safe(product)}</span></div></article>`;
      }).join('');
    })
    .catch(() => { box.innerHTML = '<div class="review-home-empty">دریافت نظرات در حال حاضر ممکن نیست.</div>'; });
})();

(function(){
  const list = $('#faqList');
  list.innerHTML = FAQS.map((f,i) => `
    <div class="faq-item" data-i="${i}">
      <button class="faq-q" aria-expanded="false"><span>${f.q}</span><span class="ic">+</span></button>
      <div class="faq-a"><div><p>${f.a}</p></div></div>
    </div>`).join('');
  list.addEventListener('click', e => {
    const q = e.target.closest('.faq-q'); if (!q) return;
    const item = q.closest('.faq-item'), open = item.classList.toggle('open');
    q.setAttribute('aria-expanded', open);
    if (open) $$('.faq-item').forEach(x => { if (x !== item) { x.classList.remove('open'); x.querySelector('.faq-q').setAttribute('aria-expanded','false'); } });
  });
})();

function blogCardHTML(p){
  return `<a class="blog-card" href="#/blog/${p.id}">
    <div class="bc-media"><img src="${p.img}" alt="${p.title}" loading="lazy" decoding="async"></div>
    <div class="bc-body">
      <div class="bc-meta"><span>${p.cat}</span><span>${p.date}</span><span>${p.read} مطالعه</span></div>
      <h3>${p.title}</h3><p>${p.excerpt}</p>
      <span class="bc-link">ادامه مطلب ←</span>
    </div>
  </a>`;
}
$('#blogPreview').innerHTML = BLOG.map(blogCardHTML).join('');

/* ============================================================
   MODAL
   ============================================================ */
const modal = $('#modal'), modalBody = $('#modalBody'), modalBox = $('#modalBox');
let lastFocus = null;

function openModal(html){
  lastFocus = document.activeElement;
  modalBody.innerHTML = html;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('lock');
  setTimeout(() => { const f = modalBox.querySelector('button,a,input,[tabindex]'); f && f.focus(); }, 60);
}
function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  if (!$('#routeView').classList.contains('open')) document.body.classList.remove('lock');
  lastFocus && lastFocus.focus && lastFocus.focus();
}
$('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

// Header global search: searches the live motorcycle catalog and blog entries.
$('#searchBtn').addEventListener('click', () => {
  openModal(`<div class="global-search">
    <p class="eyebrow">MOTORA / SEARCH</p>
    <h2 id="modalTitle">جستجو در سایت</h2>
    <label class="global-search-field"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><input id="globalSearchInput" type="search" placeholder="نام موتور، دسته‌بندی یا مقاله..." autocomplete="off" aria-label="عبارت جستجو"></label>
    <div id="globalSearchResults" class="global-search-results"><p class="muted">برای شروع، نام موتور یا موضوع موردنظرت را وارد کن.</p></div>
  </div>`);
  const input = $('#globalSearchInput');
  const results = $('#globalSearchResults');
  const search = () => {
    const term = input.value.trim().toLocaleLowerCase();
    if (!term) { results.innerHTML = '<p class="muted">برای شروع، نام موتور یا موضوع موردنظرت را وارد کن.</p>'; return; }
    const bikes = BIKES.filter(b => `${b.name} ${b.desc} ${CAT[b.cat]||''} ${b.tagline||''}`.toLocaleLowerCase().includes(term));
    const posts = BLOG.filter(post => `${post.title} ${post.cat} ${post.excerpt||''}`.toLocaleLowerCase().includes(term));
    const items = [
      ...bikes.map(b => `<a class="global-search-result" href="#/bike/${encodeURIComponent(b.id)}"><span class="global-search-type">موتورسیکلت</span><b>${esc(b.name)}</b><small>${esc(CAT[b.cat]||'')}</small></a>`),
      ...posts.map(post => `<a class="global-search-result" href="#/blog/${encodeURIComponent(post.id)}"><span class="global-search-type">مقاله</span><b>${esc(post.title)}</b><small>${esc(post.cat||'بلاگ')}</small></a>`)
    ];
    results.innerHTML = items.length ? items.join('') : '<p class="muted">نتیجه‌ای پیدا نشد. عبارت دیگری امتحان کن.</p>';
  };
  input.addEventListener('input', search);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { const first = results.querySelector('a'); if (first) first.click(); } });
});
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

/* focus trap */
addEventListener('keydown', e => {
  if (e.key !== 'Tab' || !modal.classList.contains('open')) return;
  const f = $$('button,a[href],input,textarea,select,[tabindex]:not([tabindex="-1"])', modalBox).filter(x => !x.disabled && x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length-1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ============================================================
   COMPARE BAR
   ============================================================ */
function updateCompareBar(){
  const bar = $('#compareBar');
  if (!state.compare.size) { bar.classList.remove('show'); bar.setAttribute('aria-hidden','true'); return; }
  bar.classList.add('show'); bar.setAttribute('aria-hidden','false');
  $('#cmpItems').innerHTML = [...state.compare].map(id => {
    const b = BIKES.find(x => x.id === id);
    return `<div class="cmp-chip en">${b.name}<button data-rmcmp="${id}" aria-label="حذف">×</button></div>`;
  }).join('');
  $('#cmpOpen').style.opacity = state.compare.size < 2 ? '.5' : '1';
  $('#cmpOpen').style.pointerEvents = state.compare.size < 2 ? 'none' : 'auto';
  $$('[data-rmcmp]').forEach(btn => btn.addEventListener('click', () => {
    state.compare.delete(btn.dataset.rmcmp); saveCompare(); syncCardButtons();
  }));
}

/* ============================================================
   ROUTER
   ============================================================ */
const routeView = $('#routeView');
const radMatchSection = document.getElementById('rad-match');
const radMatchHomeParent = radMatchSection ? radMatchSection.parentNode : null;

function closeRoute(){
  if (radMatchSection && radMatchHomeParent && radMatchSection.parentNode !== radMatchHomeParent) { radMatchSection.classList.remove('route-active'); radMatchHomeParent.insertBefore(radMatchSection, document.getElementById('gallery') || null); }
  routeView.classList.remove('open');
  routeView.innerHTML = '';
  if (!modal.classList.contains('open')) document.body.classList.remove('lock');
  document.body.style.overflow = '';
}

function openRoute(html, title){
  routeView.innerHTML = html;
  routeView.classList.add('open');
  document.body.classList.add('lock');
  document.body.style.overflow = 'hidden';
  routeView.scrollTop = 0;
  if (title) document.title = title + ' | MOTORA';
  setTimeout(() => { const h = routeView.querySelector('h1,h2'); h && h.focus && h.focus(); }, 50);
}

function routeBar(crumb){
  return `<div class="route-bar">
    <a href="#bikes" class="back" data-close-route>→ بازگشت</a>
    <a href="#home" class="logo" style="font-size:13px"><i></i>MOTORA</a>
  </div>
  <div class="route-body">
    <nav class="breadcrumb" aria-label="مسیر">${crumb}</nav>`;
}

function crumb(items){
  return items.map((it,i) => {
    const last = i === items.length-1;
    return last ? `<span aria-current="page">${it.label}</span>` : `<a href="${it.href}">${it.label}</a><span class="sep">/</span>`;
  }).join('');
}

function renderRadMatchPage(){
  if (!radMatchSection) return render404();
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'پیدا کردن موتور'}]))}<div class="route-content"><h1 class="route-title">پیدا کردن موتور مناسب</h1><p class="section-sub">با تنظیم اولویت‌ها، پیشنهادهای کاتالوگ را بررسی کن.</p></div>`);
  radMatchSection.classList.add('route-active');
  routeView.appendChild(radMatchSection);
  routeView.scrollTop = 0;
  document.title = 'پیدا کردن موتور | MOTORA';
}

function handleRoute(){
  const raw = location.hash;
  if (!raw.startsWith('#/')) { closeRoute(); return; }
  const path = raw.slice(2).split('?')[0];
  const parts = path.split('/').filter(Boolean);
  const q = new URLSearchParams((raw.split('?')[1]||''));
  const page = parts[0] || 'home';
  if (page !== 'match' && radMatchSection && radMatchSection.parentNode === routeView && radMatchHomeParent) { radMatchSection.classList.remove('route-active'); radMatchHomeParent.insertBefore(radMatchSection, document.getElementById('gallery') || null); }

  try {
    if (page === 'bike' && parts[1]) return renderProduct(parts[1]);
    if (page === 'cart') return renderCartPage();
    if (page === 'account') return renderAccountPage();
    if (page === 'blog' && parts[1]) return renderArticle(parts[1]);
    if (page === 'blog') return renderBlogPage();
    if (page === 'about') return renderAbout();
    if (page === 'warranty') return renderWarranty();
    if (page === 'dealers') return renderDealers();
    if (page === 'testdrive') return renderTestDrive(q.get('bike'));
    if (page === 'compare') return renderComparePage();
    if (page === 'intel') return renderIntelPage();
    if (page === 'match') return renderRadMatchPage();
    if (page === 'costs') return renderCostCalculator();
    if (page === 'filters') return renderAdvancedFilters();
    if (page === 'wishlist') return renderWishlist();
    if (page === 'search') { const term=q.get('q')||''; closeRoute(); $('#bikeSearch').value=term; state.query=term; renderBikes(); document.getElementById('bikes').scrollIntoView({behavior:'smooth'}); return; }
    return render404();
  } catch(err) {
    console.error(err);
    render404();
  }
}
addEventListener('hashchange', handleRoute);

routeView.addEventListener('click', e => {
  if (e.target.closest('[data-close-route]')) { e.preventDefault(); location.hash = '#bikes'; if (location.hash === '#bikes') closeRoute(); }
});

/* product */
function renderProduct(id){
  const b = BIKES.find(x => String(x.id) === String(id));
  if (!b) return render404();
  // Normalize optional fields so a newly-created product can always open its detail page.
  b.colors = Array.isArray(b.colors) && b.colors.length ? b.colors : [['#ff512f','قرمز'],['#20242c','مشکی']];
  b.features = Array.isArray(b.features) ? b.features : [];
  b.galleryImages = Array.isArray(b.galleryImages) ? b.galleryImages : [];
  b.price = Number(b.price) || 0; b.stock = Number(b.stock) || 0;
  ['cc','power','speed','accel','torque','weight'].forEach(k=>{ b[k] = Number(b[k]) || 0; });
  b.name = b.name || 'موتور بدون نام'; b.tagline = b.tagline || ''; b.desc = b.desc || '';
  b.img = b.img || PLACEHOLDER;
  state.currentProduct = b;
  const related = BIKES.filter(x => x.id !== b.id).slice(0,3);
  const wished = state.wishlist.has(b.id), compared = state.compare.has(b.id);
  const initialColorImage = (b.colors||[]).find(c=>c[2] && String(c[2]).trim());
  const initialProductImage = initialColorImage ? initialColorImage[2] : b.img;
  const html = `${routeBar(crumb([{label:'خانه',href:'#home'},{label:'موتورها',href:'#bikes'},{label:b.name}]))}
    <div class="product-dashboard">
      <div class="product-heading">
        <div><span class="badge ${b.badge?'':'dim'}">${b.badge || 'AVAILABLE'}</span><h1 class="en">${b.name}</h1><p class="tagline">${b.tagline}</p></div>
        <div class="product-quick-specs">
          <div><b>حجم موتور</b><strong class="en">${b.cc} CC</strong></div>
          <div><b>قدرت</b><strong class="en">${b.power} HP</strong></div>
          <div><b>گشتاور</b><strong class="en">${b.torque} NM</strong></div>
          <div><b>وزن</b><strong class="en">${b.weight} KG</strong></div>
        </div>
      </div>
      <div class="product-grid">
      <div class="product-gallery">
        <div class="pg-main"><img id="pgMain" src="${initialProductImage}" alt="${b.name}" decoding="async"></div>
        <div class="pg-thumbs">
          <button class="active" data-thumb="${initialProductImage}"><img src="${initialProductImage}" alt="نمای اصلی" loading="lazy"></button>
          ${(Array.isArray(b.galleryImages)&&b.galleryImages.length?b.galleryImages:[IMG.road,IMG.curvy]).map((src,i)=>`<button data-thumb="${src}"><img src="${src}" alt="نمای ${i+2}" loading="lazy"></button>`).join('')}
        </div>
      </div>
      <aside class="product-info product-booking-panel">
        <div class="booking-panel-head"><span class="panel-eyebrow">MOTORA / MODEL OVERVIEW</span><h2>اطلاعات و خرید موتور</h2><p>جزئیات مدل، رنگ‌بندی و گزینه‌های ثبت درخواست</p></div>
        <div class="rating"><span class="stars">★★★★★</span><span>۴.۸ از ۵ — ۳۲ نظر تأییدشده</span></div>
        <div class="product-price"><b>${fmt(b.price)}</b><small>میلیون تومان</small></div>
        <div class="color-row"><small>رنگ:</small>${b.colors.map((c,i) => `<button class="pcolor ${i===0?'active':''}" style="--c:${c[0]}" data-pcolor="${i}" title="${c[1]}" aria-label="${c[1]}"></button>`).join('')}<span style="font-size:11px;color:var(--muted)" id="pColorName">${b.colors[0][1]}</span></div>
        <div class="product-actions">
          <a href="#/testdrive?bike=${b.id}" class="btn btn-primary">رزرو تست‌درایو</a>
          <button class="btn btn-primary" data-add-cart="${b.id}" ${b.stock<=0&&b.availabilityMode!=='preorder'?'disabled':''}>افزودن به سبد خرید</button>
          <span class="btn btn-ghost" style="pointer-events:none">${b.stock>0?'آماده فروش':(b.availabilityMode==='preorder'?'قابل پیش‌سفارش':'فعلاً ناموجود')}</span>
          <button class="btn btn-ghost" data-wish="${b.id}">${wished?'♥ در علاقه‌مندی‌ها':'♡ افزودن به علاقه‌مندی'}</button>
          <button class="btn btn-ghost" data-cmp="${b.id}">${compared?'⇄ در مقایسه':'⇄ مقایسه'}</button>
          <button class="btn btn-ghost" data-share="${b.id}">↗ اشتراک‌گذاری</button>
        </div>
        <div class="trust-row">
          <div class="trust"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>گارانتی ۲ ساله رسمی</div>
          <div class="trust"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>پرداخت اقساطی تا ۲۴ ماه</div>
          <div class="trust"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>۶ نمایندگی در ایران</div>
        </div>
      </aside>
      </div>
      <div class="product-performance-row">
        <section class="product-highlight-card"><h3>ویژگی‌های برجسته</h3><div class="highlight-mini-grid">${b.features.slice(0,3).map((f,i)=>`<div class="highlight-mini"><span class="highlight-symbol">${['✦','◈','⌁'][i]}</span><b>${f}</b></div>`).join('')}</div></section>
        <section class="product-performance-card"><h3>عملکرد موتور</h3><div class="performance-layout"><div class="speed-dial"><div><strong>${b.speed}</strong><span>KM/H</span></div></div><div class="performance-stats"><div><small>شتاب ۰ تا ۱۰۰</small><b>${b.accel} SEC</b></div><div><small>حداکثر سرعت</small><b>${b.speed} KM/H</b></div><div><small>گشتاور</small><b>${b.torque} NM</b></div></div></div></section>
      </div>
    </div>

    <div class="product-sections">
      <section><h2 class="block-title">مشخصات فنی کامل</h2>
        <div class="spec-grid">
          <div class="spec-box"><b>حجم موتور</b><span class="en">${b.cc} CC</span></div>
          <div class="spec-box"><b>قدرت</b><span class="en">${b.power} HP</span></div>
          <div class="spec-box"><b>حداکثر سرعت</b><span class="en">${b.speed} KM/H</span></div>
          <div class="spec-box"><b>شتاب ۰-۱۰۰</b><span class="en">${b.accel} SEC</span></div>
          <div class="spec-box"><b>گشتاور</b><span class="en">${b.torque} NM</span></div>
          <div class="spec-box"><b>وزن</b><span class="en">${b.weight} KG</span></div>
        </div>
      </section>
      <section><h2 class="block-title">درباره ${b.name}</h2><div class="long-desc"><p>${b.desc}</p><p>طراحی ${b.name} با تمرکز بر تعادل بین عملکرد و کنترل انجام شده است. شاسی سبک، توزیع وزن بهینه و الکترونیک پیشرفته باعث می‌شوند که این موتور در هر شرایطی قابل پیش‌بینی و امن باشد. تیم مهندسی MOTORA بیش از ۱۸ ماه روی تنظیمات تعلیق و پاسخ گاز کار کرده تا تجربه‌ای یکپارچه بسازد.</p></div></section>
      <section><h2 class="block-title">ویژگی‌ها</h2><ul class="feature-list">${b.features.map(f => `<li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>${f}</li>`).join('')}</ul></section>
      <section><h2 class="block-title">محاسبه‌گر اقساط</h2>
        <div class="finance-box">
          <div>
            <h4>پرداخت ماهانه را محاسبه کنید</h4>
            <p>پیش‌پرداخت، مدت بازپرداخت و نرخ سود را تنظیم کنید. محاسبه تقریبی است.</p>
            <div class="fin-inputs">
              <label>پیش‌پرداخت <span id="finDownLbl">30%</span><input type="range" id="finDown" min="10" max="70" value="30" step="5"></label>
              <label>مدت بازپرداخت <span id="finMonthsLbl">18 ماه</span><input type="range" id="finMonths" min="6" max="24" value="18" step="6"></label>
              <label>نرخ سود سالانه <span id="finRateLbl">18%</span><input type="range" id="finRate" min="10" max="30" value="18" step="1"></label>
            </div>
          </div>
          <div class="fin-result"><b id="finMonthly">—</b><span>میلیون تومان در ماه</span><small id="finTotal" style="display:block;margin-top:6px;font-size:10.5px;color:var(--muted)"></small></div>
        </div>
      </section>
      <section class="product-reviews"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h2 class="block-title">نظرات خریداران</h2><a class="btn btn-ghost btn-sm" href="#/account">ثبت نظر درباره این محصول</a></div><p class="muted" style="font-size:12px;line-height:1.9">برای ثبت امتیاز و نظر، وارد حساب کاربری شوید. نظرات پس از تأیید مدیر در همین صفحه منتشر می‌شوند.</p><div id="approvedProductReviews" class="review-list"><p class="muted">در حال دریافت نظرات تأییدشده...</p></div></section>
      <section><h2 class="block-title">مدل‌های مشابه</h2><div class="cards">${related.map(bikeCard).join('')}</div></section>
    </div>
  </div>`;
  openRoute(html, b.name);
  initFinance(b.price);
  fetch('api/reviews.php?product='+encodeURIComponent(b.id)).then(r=>r.json()).then(data=>{
    const box=$('#approvedProductReviews'); if(!box)return;
    const items=data.reviews||[];
    box.innerHTML=items.length?items.map(x=>`<article class="account-entry"><div><b>${esc(x.full_name||'مشتری MOTORA')} · ${'★'.repeat(Math.max(0,Math.min(5,Number(x.rating)||0)))}</b><p>${esc(x.comment||'')}</p><small class="muted">${new Date(String(x.created_at||'').replace(' ','T')).toLocaleDateString('fa-IR')}</small></div></article>`).join(''):'<p class="muted">هنوز نظری برای این محصول تأیید و منتشر نشده است.</p>';
  }).catch(()=>{const box=$('#approvedProductReviews');if(box)box.innerHTML='<p class="muted">در حال حاضر دریافت نظرات ممکن نیست.</p>';});
  // dynamic product JSON-LD
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context':'https://schema.org','@type':'Product','name':b.name,'image':b.img,'description':b.desc,
    'brand':{'@type':'Brand','name':'MOTORA'},
    'offers':{'@type':'Offer','priceCurrency':'IRR','price':b.price*10000000,'availability':'https://schema.org/InStock','url':location.href}
  });
  routeView.appendChild(ld);
}

routeView.addEventListener('click', e => {
  const thumb = e.target.closest('[data-thumb]');
  if (thumb) {
    $('#pgMain').src = thumb.dataset.thumb;
    $$('.pg-thumbs button').forEach(x => x.classList.remove('active'));
    thumb.classList.add('active'); return;
  }
  const pc = e.target.closest('[data-pcolor]');
  if (pc && state.currentProduct) {
    $$('.pcolor').forEach(x => x.classList.remove('active'));
    pc.classList.add('active');
    const chosen = state.currentProduct.colors[+pc.dataset.pcolor];
    $('#pColorName').textContent = chosen[1] || 'رنگ محصول';
    const chosenImage = (chosen[2] && String(chosen[2]).trim()) ? chosen[2] : state.currentProduct.img;
    const main = $('#pgMain'); if (main) main.src = chosenImage;
    const thumbs = $('.pg-thumbs');
    if (thumbs) {
      const extras = Array.isArray(state.currentProduct.galleryImages) ? state.currentProduct.galleryImages.filter(src=>src && src!==chosenImage) : [];
      thumbs.innerHTML = `<button class="active" data-thumb="${esc(chosenImage)}"><img src="${esc(chosenImage)}" alt="${esc(chosen[1]||'تصویر محصول')}"></button>` + extras.map((src,i)=>`<button data-thumb="${esc(src)}"><img src="${esc(src)}" alt="نمای ${i+2}" loading="lazy"></button>`).join('');
    }
  }
  const share = e.target.closest('[data-share]');
  if (share) shareBike(share.dataset.share);
});

function shareBike(id){
  const url = location.origin + location.pathname + '#/bike/' + id;
  const b = BIKES.find(x => x.id === id);
  if (navigator.share) {
    navigator.share({ title: `MOTORA ${b.name}`, text: b.tagline, url }).catch(()=>{});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => toast('لینک محصول کپی شد')).catch(() => toast('کپی ناموفق بود','err'));
  } else { toast(url); }
}

function initFinance(price){
  const down = $('#finDown'), months = $('#finMonths'), rate = $('#finRate');
  if (!down) return;
  function calc(){
    const d = +down.value, m = +months.value, r = +rate.value;
    $('#finDownLbl').textContent = d + '%';
    $('#finMonthsLbl').textContent = m + ' ماه';
    $('#finRateLbl').textContent = r + '%';
    const loan = price * (1 - d/100);
    const total = loan * (1 + (r/100) * (m/12));
    const monthly = total / m;
    $('#finMonthly').textContent = fmt(monthly.toFixed(1));
    $('#finTotal').textContent = `مبلغ کل: ${fmt(total.toFixed(1))} میلیون تومان`;
  }
  [down,months,rate].forEach(el => el.addEventListener('input', calc));
  calc();
}

/* customer account */
async function renderAccountPage(){
  let me={logged_in:false};try{me=await (await fetch('api/auth.php?action=me')).json();}catch(e){}
  const authCss=``;
  if(!me.logged_in){
    openRoute(`${authCss}${routeBar(crumb([{label:'خانه',href:'#home'},{label:'ورود و ثبت‌نام'}]))}<div class="account-auth"><div class="account-auth-head"><span class="auth-kicker">✦ حساب مشتریان MOTORA</span><h1>همه تجربه‌های شما، <span class="grad">یک‌جا</span></h1><p>برای پیگیری سفارش‌ها، رزرو تست‌درایو و مدیریت علاقه‌مندی‌ها وارد حساب شوید یا حساب جدید بسازید.</p></div><div class="account-auth-grid"><section class="account-auth-card"><h2>ورود به حساب</h2><p class="auth-desc">به حساب کاربری خود دسترسی پیدا کنید.</p><form id="customerLogin" class="form-grid"><label>شماره موبایل<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="0912 123 4567"></label><label>رمز عبور<input name="password" type="password" required minlength="8" autocomplete="current-password" placeholder="رمز عبور شما"></label><button class="btn btn-primary" type="submit">ورود به حساب ←</button></form></section><section class="account-auth-card"><h2>ساخت حساب جدید</h2><p class="auth-desc">ثبت‌نام رایگان و سریع برای مدیریت درخواست‌ها.</p><form id="customerRegister" class="form-grid"><label>نام و نام خانوادگی<input name="full_name" required minlength="3" autocomplete="name" placeholder="نام کامل شما"></label><label>شماره موبایل<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="0912 123 4567"></label><label>ایمیل <span class="muted">(اختیاری)</span><input name="email" type="email" autocomplete="email" placeholder="name@example.com"></label><label>انتخاب رمز عبور<input name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="حداقل ۸ کاراکتر"></label><button class="btn btn-primary" type="submit">ایجاد حساب کاربری</button></form></section></div><p id="accountMsg" class="account-auth-message" role="alert"></p></div>`,'ورود و ثبت‌نام');
    const submit=async(form,action)=>{form.addEventListener('submit',async e=>{e.preventDefault();const b=form.querySelector('button');b.disabled=true;try{const r=await fetch('api/auth.php?action='+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form).entries()))});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.message||'خطا');toast(d.message||'موفق');await renderAccountPage();}catch(err){$('#accountMsg').textContent=err.message;}finally{b.disabled=false;}});};
    submit($('#customerLogin'),'login');submit($('#customerRegister'),'register');return;
  }
  let orders=[],extra={bookings:[],reviews:[]};
  try{const d=await(await fetch('api/my-orders.php')).json();orders=d.orders||[];}catch(e){}
  try{const d=await(await fetch('api/my-account.php')).json();extra=d||extra;}catch(e){}
  const bikeName=id=>(BIKES.find(b=>b.id===id)||{}).name||id||'—';
  const dateFa=v=>{if(!v)return'—';const d=new Date(String(v).slice(0,10)+'T12:00:00');return isNaN(d)?esc(v):d.toLocaleDateString('fa-IR',{year:'numeric',month:'long',day:'numeric'});};
  const orderHtml=orders.length?orders.map(o=>`<div class="account-entry"><div><b class="en">${esc(o.order_number)}</b><p>${dateFa(o.created_at)} · ${(o.items||[]).map(i=>esc(i.product_name)+' × '+esc(i.quantity)).join('، ')}</p><p>وضعیت: ${esc(o.status)} · پرداخت: ${o.payment_status==='paid'?'تأیید شده':'در انتظار بررسی'}</p></div><b>${fmt(Number(o.subtotal))} میلیون تومان</b></div>`).join(''):'<div class="account-empty">هنوز سفارشی ثبت نکرده‌اید. <a href="#bikes">مشاهده محصولات</a></div>';
  const bookingHtml=(extra.bookings||[]).length?extra.bookings.map(x=>`<div class="account-entry"><div><b>${esc(bikeName(x.bike))}</b><p>تاریخ: ${dateFa(x.booking_date)} · ساعت: ${esc(String(x.booking_time||'').slice(0,5))}</p></div><span class="badge">${({new:'در انتظار تأیید',confirmed:'تأیید شده',cancelled:'لغو شده',done:'انجام شده'}[x.status]||esc(x.status))}</span></div>`).join(''):'<div class="account-empty">رزرو تست‌درایوی با این شماره موبایل پیدا نشد. <a href="#/testdrive">رزرو تست‌درایو</a></div>';
  const reviewHtml=(extra.reviews||[]).length?extra.reviews.map(x=>`<div class="account-entry"><div><b>${esc(x.product_name||'نظر شما')}</b><p>${esc(x.comment||'')} · امتیاز: ${esc(x.rating||'—')} · ${dateFa(x.created_at)}</p></div><span>${({pending:'در انتظار بررسی',approved:'تأیید و منتشر شده',rejected:'رد شده'}[x.status]||esc(x.status||'ثبت شده'))}</span></div>`).join(''):'<div class="account-empty">هنوز نظری با این حساب ثبت نکرده‌اید. می‌توانید از فرم زیر نظر خود را ارسال کنید.</div>';
  const wishlist=[...state.wishlist], compare=[...state.compare], cart=state.cart||[];
  const localItems=(ids)=>ids.length?ids.map(id=>`<div class="account-entry"><b>${esc(bikeName(id))}</b><a class="btn btn-ghost btn-sm" href="#/bike/${encodeURIComponent(id)}">مشاهده محصول</a></div>`).join(''):'<div class="account-empty">موردی در این بخش ندارید.</div>';
  const cartHtml=cart.length?cart.map(x=>`<div class="account-entry"><b>${esc(bikeName(x.id))} × ${Number(x.qty)||1}</b><span>${fmt((BIKES.find(b=>b.id===x.id)?.price||0)*(Number(x.qty)||1))} میلیون تومان</span></div>`).join(''):'<div class="account-empty">سبد خرید شما خالی است.</div>';
  openRoute(`${authCss}${routeBar(crumb([{label:'خانه',href:'#home'},{label:'حساب کاربری'}]))}<div class="account-wrap"><div class="account-hero"><div style="display:flex;justify-content:space-between;gap:16px;align-items:center;flex-wrap:wrap"><div><p class="eyebrow">MY MOTORA</p><h1>سلام، ${esc(me.user.full_name)}</h1><p>از اینجا می‌توانید سفارش‌ها، رزروها و انتخاب‌های خود را مدیریت کنید.</p><p style="margin-top:7px">موبایل: <b dir="ltr">${esc(me.user.phone)}</b> ${me.user.email?' · '+esc(me.user.email):''}</p></div><button class="btn btn-ghost" id="logoutCustomer">خروج از حساب</button></div></div>
  <div class="account-stats"><a class="account-stat" href="#/account"><b>${orders.length}</b><span>سفارش‌ها</span></a><a class="account-stat" href="#/account"><b>${(extra.bookings||[]).length}</b><span>تست‌درایو</span></a><a class="account-stat" href="#/account"><b>${(extra.reviews||[]).length}</b><span>نظرات</span></a><a class="account-stat" href="#/account"><b>${wishlist.length}</b><span>علاقه‌مندی</span></a><a class="account-stat" href="#/account"><b>${cartCount()}</b><span>سبد خرید</span></a><a class="account-stat" href="#/account"><b>${compare.length}</b><span>مقایسه</span></a></div>
  <section class="account-section" id="account-orders"><div class="account-section-head"><h2>سفارش‌های من</h2><a href="#/cart" class="btn btn-ghost btn-sm">سبد خرید</a></div>${orderHtml}</section>
  <section class="account-section" id="account-bookings"><div class="account-section-head"><h2>رزروهای تست‌درایو</h2><a href="#/testdrive" class="btn btn-ghost btn-sm">رزرو جدید</a></div>${bookingHtml}</section>
  <section class="account-section" id="account-reviews"><div class="account-section-head"><h2>نظرات محصولات</h2></div><p class="muted" style="line-height:1.9">نظر و امتیاز خود را ثبت کنید. پس از بررسی و تأیید مدیر، نظر شما در صفحه همان محصول برای دیگران نمایش داده می‌شود.</p>${reviewHtml}<form id="customerReviewForm" style="display:grid;gap:10px;margin-top:18px;padding-top:16px;border-top:1px solid var(--line)"><b>ثبت نظر درباره محصول</b><select name="product_id" required style="padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--txt)"><option value="">انتخاب محصول</option>${BIKES.map(b=>`<option value="${esc(b.id)}">${esc(b.name)}</option>`).join('')}</select><select name="rating" required style="padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--txt)"><option value="5">۵ ستاره</option><option value="4">۴ ستاره</option><option value="3">۳ ستاره</option><option value="2">۲ ستاره</option><option value="1">۱ ستاره</option></select><textarea name="comment" required minlength="5" maxlength="2000" placeholder="تجربه و نظر شما درباره محصول..." style="padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--txt);min-height:95px"></textarea><button class="btn btn-primary" type="submit">ارسال نظر برای بررسی</button><small id="reviewMsg" class="muted"></small></form></section>
  <section class="account-section" id="account-wishlist"><div class="account-section-head"><h2>علاقه‌مندی‌ها</h2><a href="#/wishlist" class="btn btn-ghost btn-sm">مشاهده همه</a></div>${localItems(wishlist)}</section>
  <section class="account-section" id="account-cart"><div class="account-section-head"><h2>سبد خرید</h2><a href="#/cart" class="btn btn-primary btn-sm">تکمیل خرید</a></div>${cartHtml}</section>
  <section class="account-section" id="account-compare"><div class="account-section-head"><h2>لیست مقایسه</h2><a href="#/compare" class="btn btn-ghost btn-sm">مقایسه محصولات</a></div>${localItems(compare)}</section></div>`,'حساب کاربری');
  $('#logoutCustomer')?.addEventListener('click',async()=>{await fetch('api/auth.php?action=logout',{method:'POST'});await renderAccountPage();});
  $('#customerReviewForm')?.addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,btn=form.querySelector('button'),msg=$('#reviewMsg');btn.disabled=true;try{const r=await fetch('api/reviews.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form).entries()))});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.message||'خطا');msg.textContent=d.message;form.reset();setTimeout(()=>renderAccountPage(),500);}catch(err){msg.textContent=err.message;}finally{btn.disabled=false;}});
}

/* cart and checkout */
function renderCartPage(){
  const rows=state.cart.map(item=>({item,bike:BIKES.find(b=>b.id===item.id)})).filter(x=>x.bike);
  const lines=rows.map(({item,bike})=>`<div class="panel" style="display:grid;grid-template-columns:100px 1fr auto;gap:16px;align-items:center;padding:16px;margin:12px 0"><img src="${esc(bike.img)}" alt="${esc(bike.name)}" style="width:100px;height:78px;object-fit:cover;border-radius:10px"><div><b class="en">${esc(bike.name)}</b><p class="muted" style="margin:5px 0">${fmt(bike.price)} میلیون تومان</p><div style="display:flex;gap:8px;align-items:center"><button class="btn btn-ghost btn-sm" data-cart-qty="${esc(bike.id)}" data-delta="-1">−</button><b>${item.qty}</b><button class="btn btn-ghost btn-sm" data-cart-qty="${esc(bike.id)}" data-delta="1">+</button><button class="btn btn-ghost btn-sm" data-cart-remove="${esc(bike.id)}">حذف</button></div></div><b>${fmt(bike.price*item.qty)} میلیون</b></div>`).join('');
  const html=`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'سبد خرید'}]))}<h1 class="block-title">سبد خرید شما</h1>${rows.length?`<div class="cart-layout"><div>${lines}</div><aside class="panel" style="padding:22px;height:max-content"><h3>خلاصه سفارش</h3><p style="display:flex;justify-content:space-between"><span>جمع کل</span><b>${fmt(cartTotal())} میلیون تومان</b></p><small class="muted">هزینه ارسال و جزئیات نهایی پس از هماهنگی اعلام می‌شود.</small><button class="btn btn-primary" id="goCheckout" style="width:100%;margin-top:18px">ادامه و ثبت سفارش</button></aside></div><section id="checkoutSection" hidden class="panel" style="padding:22px;margin-top:20px"><h2>اطلاعات خریدار</h2><div id="checkoutAccountNotice" class="panel" style="padding:12px;margin:12px 0">برای ثبت سفارش باید وارد حساب کاربری شوید. <a href="#/account" class="btn btn-ghost btn-sm">ورود / ثبت‌نام</a></div><form id="checkoutForm" class="form-grid"><label>نام و نام خانوادگی<input name="customer_name" required maxlength="120"></label><label>شماره موبایل<input name="phone" required inputmode="tel" pattern="[0-9۰-۹+() -]{8,20}" maxlength="20"></label><label>ایمیل (اختیاری)<input name="email" type="email" maxlength="190"></label><label>شهر و نشانی تحویل<textarea name="address" required rows="3" maxlength="1000"></textarea></label><label class="full">توضیحات سفارش<textarea name="notes" rows="2" maxlength="1000"></textarea></label><div class="full panel" style="padding:16px"><h3>پرداخت کارت‌به‌کارت</h3><p>پس از ثبت سفارش، مبلغ را به کارت زیر واریز کنید. سفارش تا زمان بررسی و تأیید پرداخت توسط فروشگاه در وضعیت انتظار باقی می‌ماند.</p><p>بانک: <b>${esc((window.MOTORA_PAYMENT||{}).bank||"—")}</b></p><p>شماره کارت: <b class="en">${esc((window.MOTORA_PAYMENT||{}).card||"—")}</b></p><p>به نام: <b>${esc((window.MOTORA_PAYMENT||{}).owner||"—")}</b></p><label>شماره پیگیری / کد مرجع واریز<input name="payment_reference" maxlength="100" required placeholder="کد پیگیری رسید بانکی"></label><label class="full">تصویر رسید پرداخت (JPG، PNG یا WEBP؛ حداکثر ۵ مگابایت)<input name="payment_proof_file" type="file" accept="image/jpeg,image/png,image/webp" required><small class="muted">تصویر رسید باید خوانا و مربوط به همین سفارش باشد.</small><span id="paymentProofPreview" class="muted"></span></label></div><div class="full"><button class="btn btn-primary" type="submit">ارسال رسید و ثبت سفارش</button></div></form></section>`:`<div class="empty-state"><h3>سبد خرید خالی است</h3><p>برای شروع، یک موتورسیکلت به سبد خرید اضافه کنید.</p><a class="btn btn-primary" href="#bikes">مشاهده موتورها</a></div>`}`;
  openRoute(html,'سبد خرید');
  const go=$('#goCheckout');if(go)go.addEventListener('click',()=>{$('#checkoutSection').hidden=false;$('#checkoutSection').scrollIntoView({behavior:'smooth',block:'start'});});
  const form=$('#checkoutForm');if(form){fetch('api/auth.php?action=me').then(r=>r.json()).then(d=>{if(d.logged_in){$('#checkoutAccountNotice')?.remove();form.elements.customer_name.value=d.user.full_name||'';form.elements.phone.value=d.user.phone||'';form.elements.email.value=d.user.email||'';}else{$('#checkoutAccountNotice')?.classList.add('warning');}}).catch(()=>{});form.addEventListener('submit',async ev=>{ev.preventDefault();const fd=new FormData(form);const payload=Object.fromEntries(fd.entries());const proof=fd.get('payment_proof_file');delete payload.payment_proof_file;payload.items=state.cart.map(x=>({slug:x.id,quantity:x.qty}));const btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='در حال بارگذاری رسید...';try{if(!proof||!proof.size)throw new Error('تصویر رسید پرداخت را انتخاب کنید');const proofFd=new FormData();proofFd.append('payment_proof',proof);const up=await fetch('api/upload-payment-proof.php',{method:'POST',body:proofFd});const ud=await up.json();if(!up.ok||!ud.ok)throw new Error(ud.message||'بارگذاری رسید ناموفق بود');payload.payment_proof=ud.path;btn.textContent='در حال ثبت سفارش...';const res=await fetch('api/create-order.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await res.json();if(!res.ok||!data.ok)throw new Error(data.message||'ثبت سفارش انجام نشد');state.cart=[];saveCart();openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'ثبت سفارش'}]))}<div class="empty-state"><h2>سفارش شما ثبت شد</h2><p>شماره سفارش: <b class="en">${esc(data.order_number)}</b></p><p>رسید پرداخت دریافت شد؛ وضعیت پرداخت تا بررسی مدیر در انتظار تأیید است.</p><a class="btn btn-primary" href="#bikes">بازگشت به فروشگاه</a></div>`,'ثبت سفارش');}catch(err){toast(err.message,'err');btn.disabled=false;btn.textContent='ثبت سفارش با کارت‌به‌کارت';}});}
}
routeView.addEventListener('click',e=>{const q=e.target.closest('[data-cart-qty]');if(q){const item=state.cart.find(x=>x.id===q.dataset.cartQty);if(item){item.qty=Math.max(0,Math.min(99,item.qty+Number(q.dataset.delta)));state.cart=state.cart.filter(x=>x.qty>0);saveCart();renderCartPage();}return;}const r=e.target.closest('[data-cart-remove]');if(r){state.cart=state.cart.filter(x=>x.id!==r.dataset.cartRemove);saveCart();renderCartPage();}});

/* blog */
function renderBlogPage(){
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'بلاگ'}]))}
    <h1 style="font-size:clamp(26px,4vw,40px);font-weight:900;margin-bottom:8px">بلاگ <span class="grad">MOTORA</span></h1>
    <p class="muted" style="font-size:13.5px;margin-bottom:26px">داستان‌های جاده، راهنمای خرید و بررسی تخصصی موتورسیکلت.</p>
    <div class="blog-grid">${BLOG.map(blogCardHTML).join('')}</div>
  </div>`, 'بلاگ');
}

function renderArticle(id){
  const p = BLOG.find(x => x.id === id);
  if (!p) return render404();
  const related = BLOG.filter(x => x.id !== id).slice(0,2);
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'بلاگ',href:'#/blog'},{label:p.title}]))}
    <div class="article-hero"><img src="${p.img}" alt="${p.title}" decoding="async"></div>
    <h1 style="font-size:clamp(24px,4vw,38px);font-weight:900;line-height:1.3;margin-bottom:12px">${p.title}</h1>
    <div class="article-meta"><span>${p.cat}</span><span>${p.date}</span><span>${p.read} مطالعه</span><span>نویسنده: ${p.author}</span></div>
    <div class="article-body">${p.body}</div>
    <div class="share-row">
      <button data-article-share="${p.id}">↗ اشتراک‌گذاری</button>
      <button onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>window.__toast('لینک کپی شد'))">⧉ کپی لینک</button>
      <button onclick="window.print()">⎙ چاپ</button>
    </div>
    <h2 class="block-title" style="margin-top:40px">مقالات مرتبط</h2>
    <div class="blog-grid">${related.map(blogCardHTML).join('')}</div>
  </div>`, p.title);
}
routeView.addEventListener('click', e => {
  const s = e.target.closest('[data-article-share]');
  if (s) {
    const p = BLOG.find(x => x.id === s.dataset.articleShare);
    if (navigator.share) navigator.share({ title:p.title, text:p.excerpt, url:location.href }).catch(()=>{});
    else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(()=>toast('لینک کپی شد'));
  }
});
window.__toast = toast;

/* about */
function renderAbout(){
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'درباره ما'}]))}
    <div class="about-hero">
      <div><h1>درباره <span class="grad">MOTORA</span></h1><p>MOTORA یک پروژه دیجیتال برای معرفی و بررسی دنیای موتورسیکلت است. این وب‌سایت با تمرکز بر تجربه کاربری، نمایش دسته‌بندی‌ها، تصاویر و مشخصات قابل‌بررسی و ارائه تجربه تعاملی سه‌بعدی طراحی شده است.</p></div>
      <div class="ah-media"><img src="${IMG.road}" alt="نمای جاده برای هویت بصری MOTORA" loading="lazy"></div>
    </div>
    <div class="about-note"><h2 class="block-title">رویکرد ما</h2><p class="muted" style="line-height:2">شفافیت در معرفی محصولات، تفکیک محتوای نمایشی از اطلاعات تأییدشده و طراحی رابط کاربری ساده و دقیق، اصول اصلی این پروژه هستند. اطلاعات تجاری فقط پس از دریافت از منبع معتبر باید منتشر شوند.</p></div>
  </div>`, 'درباره ما');
}

/* warranty */
function renderWarranty(){
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'گارانتی'}]))}
    <h1 style="font-size:clamp(26px,4vw,40px);font-weight:900;margin-bottom:8px">اطلاعات <span class="grad">گارانتی</span></h1>
    <div class="panel" style="padding:22px;max-width:850px;margin-top:20px">
      <p class="muted" style="font-size:14px;line-height:2">شرایط گارانتی برای هر موتورسیکلت متفاوت است و به سازنده، واردکننده و فروشنده رسمی آن بستگی دارد. این وب‌سایت تا زمان ثبت مدارک تأییدشده، مدت یا پوشش گارانتی مشخصی را تضمین نمی‌کند.</p>
      <p style="line-height:2;margin-top:12px">پیش از خرید، دفترچه گارانتی، نام شرکت ارائه‌دهنده خدمات، مدت پوشش، موارد خارج از تعهد و مراکز خدمات مجاز را از فروشنده دریافت و بررسی کنید.</p>
    </div>
  </div>`, 'گارانتی');
}

/* dealers */
function renderDealers(){
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'نمایندگی‌ها'}]))}
    <h1 style="font-size:clamp(26px,4vw,40px);font-weight:900;margin-bottom:8px">نمایندگی‌های <span class="grad">MOTORA</span></h1>
    <p class="muted" style="font-size:13.5px;margin-bottom:20px">نزدیک‌ترین نمایندگی را روی نقشه پیدا کنید.</p>
    <div class="map-layout">
      <div id="dealerMap"></div>
      <div class="dealer-list" id="dealerList"></div>
    </div>
  </div>`, 'نمایندگی‌ها');
  renderDealerList();
  initMap();
}

function renderDealerList(){
  const list = $('#dealerList');
  if (!list) return;
  list.innerHTML = DEALERS.length ? DEALERS.map((d,i) => `<div class="dealer-item" data-dealer="${i}"><b>${d.city}</b><span>${d.addr}</span><small>${d.phone} · ${d.hours}</small></div>`).join('') : '<div class="dealer-empty">اطلاعات نمایندگی‌ها هنوز ثبت نشده است. پس از افزودن نشانی‌های تأییدشده در پنل مدیریت، موقعیت‌ها در این بخش نمایش داده می‌شوند.</div>'; 
  list.addEventListener('click', e => {
    const item = e.target.closest('[data-dealer]'); if (!item) return;
    $$('.dealer-item').forEach(x => x.classList.remove('active'));
    item.classList.add('active');
    if (window.__dealerMap) {
      const d = DEALERS[+item.dataset.dealer];
      window.__dealerMap.setView([d.lat,d.lng], 13);
      if (window.__dealerMarkers && window.__dealerMarkers[+item.dataset.dealer]) window.__dealerMarkers[+item.dataset.dealer].openPopup();
    }
  });
}

function initMap(){
  const el = $('#dealerMap');
  if (!el) return;
  if (!DEALERS.length) { el.innerHTML = '<div class="dealer-empty">نقشه پس از ثبت موقعیت‌های واقعی نمایندگی‌ها فعال می‌شود.</div>'; return; }
  if (!window.L) { loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', initMap); return; }
  if (el.dataset.init) return;
  el.dataset.init = '1';
  const map = L.map(el, {scrollWheelZoom:false}).setView([32.4279,53.6880], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:18, attribution:'&copy; OpenStreetMap' }).addTo(map);
  window.__dealerMap = map;
  window.__dealerMarkers = DEALERS.map((d,i) => L.marker([d.lat,d.lng]).addTo(map).bindPopup(`<b>${d.city}</b><br>${d.addr}<br><small>${d.phone}</small>`));
}

/* test drive */
function renderTestDrive(preselected){
  const bikeOptions = BIKES.map(b => `<option value="${b.id}" ${preselected===b.id?'selected':''}>${b.name}</option>`).join('');
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'رزرو تست‌درایو'}]))}
    <h1 style="font-size:clamp(26px,4vw,40px);font-weight:900;margin-bottom:8px">رزرو <span class="grad">تست‌درایو</span></h1>
    <p class="muted" style="font-size:13.5px;max-width:620px;line-height:1.9;margin-bottom:22px">تاریخ و ساعت مورد نظر را انتخاب کنید. تست‌درایو رایگان است و کارشناس همراه شما خواهد بود.</p>
    <div class="td-layout">
      <div class="cal-card">
        <div class="cal-head"><button id="calPrev" aria-label="ماه قبل">›</button><b id="calTitle"></b><button id="calNext" aria-label="ماه بعد">‹</button></div>
        <div class="cal-week"><span>ش</span><span>ی</span><span>د</span><span>س</span><span>چ</span><span>پ</span><span>ج</span></div>
        <div class="cal-grid" id="calGrid"></div>
        <div style="display:flex;gap:14px;margin-top:12px;font-size:10.5px;color:var(--dim);flex-wrap:wrap"><span>● امروز</span><span style="color:var(--err)">● رزرو شده</span><span style="color:var(--accent)">■ انتخاب شما</span></div>
      </div>
      <div class="td-side">
        <div class="cal-card">
          <h4 style="font-size:13px;margin-bottom:10px">ساعت مراجعه</h4>
          <div class="time-grid" id="timeGrid"></div>
        </div>
        <div class="td-summary" id="tdSummary">تاریخ و ساعتی انتخاب نشده است.</div>
        <form class="contact-form" id="tdForm" novalidate>
          <div class="field"><label for="tdName">نام و نام خانوادگی</label><input id="tdName" type="text" placeholder="نام شما" required><span class="field-error">نام را وارد کنید</span></div>
          <div class="field"><label for="tdPhone">شماره موبایل</label><input id="tdPhone" type="tel" placeholder="09121234567" required><span class="field-error">شماره موبایل معتبر وارد کنید (۰۹...)</span></div>
          <div class="field"><label for="tdBike">موتور مورد نظر</label><select id="tdBike">${bikeOptions}</select></div>
          <button class="btn btn-primary btn-submit" type="submit">تأیید رزرو</button>
        </form>
      </div>
    </div>
  </div>`, 'رزرو تست‌درایو');
  initCalendar();
}

function initCalendar(){
  const J = window.jalaali || window.Jalaali;
  if (!J) { toast('تقویم شمسی در دسترس نیست','err'); return; }
  const today = new Date(); today.setHours(0,0,0,0);
  const cur = J.toJalaali(today.getFullYear(), today.getMonth()+1, today.getDate());
  let vy = cur.jy, vm = cur.jm;
  let selectedDate = null, selectedTime = null;
  const bookings = store.get('bookings', []);
  const bookedKeys = new Set(bookings.map(b => b.date));
  const times = ['09:00','11:00','14:00','16:00','18:00'];

  function render(){
    const title = $('#calTitle'), grid = $('#calGrid');
    if (!title || !grid) return;
    title.textContent = `${J.jalaaliMonthLength(vy,vm) ? ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'][vm-1] : ''} ${vy}`;
    const len = J.jalaaliMonthLength(vy, vm);
    const first = J.toGregorian(vy, vm, 1);
    const firstDate = new Date(first.gy, first.gm-1, first.gd);
    const offset = (firstDate.getDay() + 1) % 7;
    let html = '';
    for (let i=0;i<offset;i++) html += '<div class="cal-day empty"></div>';
    for (let d=1;d<=len;d++){
      const g = J.toGregorian(vy, vm, d);
      const date = new Date(g.gy, g.gm-1, g.gd);
      const key = `${g.gy}-${String(g.gm).padStart(2,'0')}-${String(g.gd).padStart(2,'0')}`;
      const past = date < today;
      const booked = bookedKeys.has(key);
      const isToday = date.getTime() === today.getTime();
      const sel = selectedDate === key;
      html += `<button class="cal-day ${isToday?'today':''} ${sel?'selected':''} ${booked?'booked':''}" data-date="${key}" ${past||booked?'disabled':''} aria-label="${d} ${['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'][vm-1]}">${d}</button>`;
    }
    grid.innerHTML = html;
    renderTimes();
  }
  function renderTimes(){
    const tg = $('#timeGrid'); if (!tg) return;
    tg.innerHTML = times.map(t => `<button class="time-slot ${selectedTime===t?'active':''}" data-time="${t}" ${!selectedDate?'disabled':''}>${t}</button>`).join('');
  }
  function updateSummary(){
    const el = $('#tdSummary'); if (!el) return;
    if (!selectedDate) { el.textContent = 'تاریخ و ساعتی انتخاب نشده است.'; return; }
    const [gy,gm,gd] = selectedDate.split('-').map(Number);
    const j = J.toJalaali(gy,gm,gd);
    const monthName = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'][j.jm-1];
    el.innerHTML = `تاریخ: <b>${j.jd} ${monthName} ${j.jy}</b><br>ساعت: <b>${selectedTime || '—'}</b><br>مدل: <b>${BIKES.find(b=>b.id===$('#tdBike').value)?.name || '—'}</b>`;
  }
  $('#calPrev').onclick = () => { vm--; if (vm<1){vm=12;vy--;} render(); };
  $('#calNext').onclick = () => { vm++; if (vm>12){vm=1;vy++;} render(); };
  $('#calGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-date]'); if (!b || b.disabled) return;
    selectedDate = b.dataset.date; selectedTime = null; render(); updateSummary();
  });
  $('#timeGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-time]'); if (!b || b.disabled) return;
    selectedTime = b.dataset.time; renderTimes(); updateSummary();
  });
  $('#tdBike').addEventListener('change', updateSummary);
  render();

  $('#tdForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#tdName'), phone = $('#tdPhone');
    let ok = true;
    [name,phone].forEach(f => f.closest('.field').classList.remove('invalid'));
    if (!name.value.trim()) { name.closest('.field').classList.add('invalid'); ok = false; }
    if (!/^09\d{9}$/.test(phone.value.trim())) { phone.closest('.field').classList.add('invalid'); ok = false; }
    if (!selectedDate || !selectedTime) { toast('تاریخ و ساعت را انتخاب کنید','warn'); ok = false; }
    if (!ok) return;
    const submitBtn = e.target.querySelector('button[type=submit]');
    submitBtn.disabled = true; submitBtn.textContent = 'در حال ثبت...';
    try {
      const r = await fetch('api/book-testdrive.php', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({
        date:selectedDate, time:selectedTime, bike:$('#tdBike').value, name:name.value.trim(), phone:phone.value.trim()
      })});
      const data = await r.json();
      if (!r.ok) throw new Error(data.message || 'ثبت رزرو ناموفق بود');
      toast(data.message || 'رزرو تست‌درایو ثبت شد');
      selectedDate = null; selectedTime = null; name.value = ''; phone.value = '';
      render(); updateSummary();
    } catch(err) { toast(err.message || 'ارتباط با سرور برقرار نشد','err'); }
    finally { submitBtn.disabled = false; submitBtn.textContent = 'تأیید رزرو'; }
  });
}

/* compare page · multi-bike comparison */
function renderComparePage(){
  const ids = [...state.compare].filter(id => BIKES.some(b => b.id === id));
  const selected = ids.map(id => BIKES.find(x => x.id === id));
  const heading = `${routeBar(crumb([{label:'خانه',href:'#home'},{label:'مقایسه'}]))}
    <div class="compare-page-head">
      <div><p class="eyebrow">MOTORA / SIDE BY SIDE</p><h1>مقایسه هوشمند موتورها</h1>
      <p class="dim">تا چهار مدل را کنار هم بررسی کن و تفاوت مشخصاتشان را ببین.</p></div>
      <a href="#bikes" class="btn btn-ghost btn-sm">افزودن موتور</a>
    </div>`;
  if (selected.length < 2) {
    openRoute(`${heading}
      <div class="empty-state">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>
        <h3>برای شروع، حداقل دو موتور انتخاب کن</h3>
        <p>از کارت هر موتور روی دکمه ⇄ بزن. می‌توانی تا چهار مدل را هم‌زمان مقایسه کنی.</p>
        <a href="#bikes" class="btn btn-primary btn-sm">مشاهده موتورها</a>
      </div>`, 'مقایسه');
    return;
  }
  const specs = [
    {label:'دسته‌بندی',key:'cat',format:b=>CAT[b.cat]||b.cat,better:null},
    {label:'حجم موتور',key:'cc',unit:'cc',better:'high'},
    {label:'قدرت',key:'power',unit:'hp',better:'high'},
    {label:'حداکثر سرعت',key:'speed',unit:'km/h',better:'high'},
    {label:'شتاب ۰ تا ۱۰۰',key:'accel',unit:'ثانیه',better:'low'},
    {label:'گشتاور',key:'torque',unit:'Nm',better:'high'},
    {label:'وزن',key:'weight',unit:'kg',better:'low'},
    {label:'قیمت نمونه کاتالوگ',key:'price',unit:'میلیون تومان',better:'low'},
    {label:'وضعیت موجودی',key:'stock',format:b=>b.stock>0?'در کاتالوگ':'نیازمند بررسی',better:null}
  ];
  const tableRows = specs.map(spec=>{
    const values=selected.map(b=>Number(b[spec.key]));
    const numeric=spec.better && values.every(Number.isFinite);
    const best=numeric?(spec.better==='high'?Math.max(...values):Math.min(...values)):null;
    return `<tr><th scope="row">${spec.label}</th>${selected.map(b=>{
      const raw=spec.format?spec.format(b):Number(b[spec.key]).toLocaleString('fa-IR');
      const win=numeric && Number(b[spec.key])===best && values.filter(v=>v===best).length===1;
      return `<td class="${win?'win':''}">${raw}${spec.unit?` <small>${spec.unit}</small>`:''}${win?'<span class="cmp-winner">بهترین در این ردیف</span>':''}</td>`;
    }).join('')}</tr>`;
  }).join('');
  const cards=selected.map(b=>`<div class="cmp-bike-head">
    <img src="${esc(b.img||PLACEHOLDER)}" alt="${esc(b.name)}" onerror="this.onerror=null;this.src='${PLACEHOLDER}'">
    <b>${esc(b.name)}</b><a href="#/bike/${encodeURIComponent(b.id)}">مشاهده جزئیات</a>
    <button type="button" data-remove-compare="${esc(b.id)}" aria-label="حذف ${esc(b.name)} از مقایسه">حذف از مقایسه ×</button>
  </div>`).join('');
  openRoute(`${heading}
    <div class="cmp-table-wrap">
      <table class="cmp-table cmp-table-multi">
        <thead><tr><th>مشخصات</th>${selected.map(b=>`<th><div class="cmp-bike-head"><img src="${esc(b.img||PLACEHOLDER)}" alt="${esc(b.name)}" onerror="this.onerror=null;this.src='${PLACEHOLDER}'"><b>${esc(b.name)}</b><a href="#/bike/${encodeURIComponent(b.id)}">جزئیات موتور ←</a><button type="button" data-remove-compare="${esc(b.id)}">حذف از مقایسه ×</button></div></th>`).join('')}</tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
    <div class="compare-page-actions"><span class="dim">${selected.length} از ۴ موتور انتخاب شده</span><button class="btn btn-ghost btn-sm" id="clearComparePage" type="button">پاک کردن مقایسه</button><a href="#bikes" class="btn btn-primary btn-sm">افزودن مدل دیگر</a></div>
    <p class="dim" style="font-size:11.5px;margin-top:14px">★ ردیف‌های دارای برچسب «بهترین در این ردیف» بر اساس مقدار ثبت‌شده در کاتالوگ مشخص شده‌اند؛ مقادیر نمونه ممکن است با مشخصات رسمی بازار تفاوت داشته باشند.</p>`, 'مقایسه');
  document.querySelectorAll('[data-remove-compare]').forEach(btn=>btn.addEventListener('click',()=>{
    state.compare.delete(btn.dataset.removeCompare); saveCompare(); syncCardButtons(); renderComparePage();
  }));
  document.getElementById('clearComparePage')?.addEventListener('click',()=>{
    state.compare.clear(); saveCompare(); syncCardButtons(); renderComparePage();
  });
}

/* دستیار انتخاب موتور · market positioning and estimated value analysis */
function renderIntelPage(){
  const bikes = BIKES.filter(b => Number(b.price)>0 && Number(b.power)>0 && Number(b.weight)>0);
  const useLabels = {balanced:'متعادل',city:'شهری',touring:'سفر و راحتی',performance:'عملکرد'};
  let filters = {q:'',cat:'all',budget:'',use:'balanced',sort:'score'};
  const median = arr => { const a=arr.filter(Number.isFinite).sort((x,y)=>x-y); if(!a.length)return 0; const m=Math.floor(a.length/2); return a.length%2?a[m]:(a[m-1]+a[m])/2; };
  const clamp = n => Math.max(0,Math.min(100,n));
  const scoreFor = b => {
    const maxPrice=Math.max(...bikes.map(x=>Number(x.price))), maxPower=Math.max(...bikes.map(x=>Number(x.power))), maxTorque=Math.max(...bikes.map(x=>Number(x.torque)||0)), minWeight=Math.min(...bikes.map(x=>Number(x.weight)));
    const price=100*(1-Number(b.price)/maxPrice), power=100*Number(b.power)/maxPower, torque=100*(Number(b.torque)||0)/(maxTorque||1), light=100*minWeight/Number(b.weight);
    const weights = filters.use==='city' ? [0.40,0.15,0.15,0.30] :
      filters.use==='touring' ? [0.20,0.20,0.35,0.25] :
      filters.use==='performance' ? [0.10,0.40,0.30,0.20] : [0.30,0.30,0.20,0.20];
    return Math.round(clamp(price*weights[0]+power*weights[1]+torque*weights[2]+light*weights[3]));
  };
  const relativeNotes = b => {
    const same=bikes.filter(x=>x.cat===b.cat);
    const peer=same.length>1?same:bikes;
    const notes=[];
    const checks=[['قدرت','power','hp',true],['گشتاور','torque','Nm',true],['وزن','weight','kg',false],['قیمت','price','میلیون تومان',false]];
    checks.forEach(([label,key,unit,high])=>{
      const v=Number(b[key]), med=median(peer.map(x=>Number(x[key])));
      if(!v||!med)return;
      if(high ? v>=med*1.08 : v<=med*.92) notes.push({label,kind:'up',text:`${label} بالاتر/مناسب‌تر از میانه کلاس`});
      else if(high ? v<=med*.92 : v>=med*1.08) notes.push({label,kind:'down',text:`${label} پایین‌تر/بالاتر از میانه کلاس`});
    });
    return notes.slice(0,3);
  };
  const render=()=>{
    let list=bikes.filter(b=>(filters.cat==='all'||b.cat===filters.cat) &&
      (!filters.q||(b.name+' '+(b.desc||'')+' '+(CAT[b.cat]||'')).toLowerCase().includes(filters.q.toLowerCase())) &&
      (!filters.budget||Number(b.price)<=Number(filters.budget)));
    list=list.map(b=>({...b,_score:scoreFor(b)}));
    if(filters.sort==='price')list.sort((a,b)=>a.price-b.price);
    else if(filters.sort==='power')list.sort((a,b)=>b.power-a.power);
    else list.sort((a,b)=>b._score-a._score);
    const cards=list.map((b,i)=>{
      const notes=relativeNotes(b);
      return `<article class="intel-market-card">
        <div class="intel-market-rank">رتبه ${i+1}<b>${b._score}<small>/۱۰۰</small></b></div>
        <div class="intel-market-main"><img src="${esc(b.img||PLACEHOLDER)}" alt="${esc(b.name)}" onerror="this.onerror=null;this.src='${PLACEHOLDER}'">
          <div><span>${esc(CAT[b.cat]||b.cat||'')}</span><h3>${esc(b.name)}</h3><b>${Number(b.price).toLocaleString('fa-IR')} میلیون تومان</b></div></div>
        <div class="intel-score-track"><i style="width:${b._score}%"></i></div>
        <div class="intel-market-stats"><span>قدرت <b>${Number(b.power).toLocaleString('fa-IR')} hp</b></span><span>وزن <b>${Number(b.weight).toLocaleString('fa-IR')} kg</b></span><span>حجم <b>${Number(b.cc||0).toLocaleString('fa-IR')} cc</b></span></div>
        <div class="intel-market-notes">${notes.length?notes.map(n=>`<span class="${n.kind}">${n.kind==='up'?'نکته مثبت':'قابل توجه'} · ${n.label}</span>`).join(''):'<span>داده کافی برای نکته‌سنجی کلاس موجود نیست</span>'}</div>
        <p class="intel-market-explain">امتیاز تخمینی با اولویت «${useLabels[filters.use]}» و بر اساس داده‌های ثبت‌شده در کاتالوگ محاسبه شده است.</p>
        <a href="#/bike/${encodeURIComponent(b.id)}">بررسی مشخصات مدل ←</a>
      </article>`;
    }).join('');
    const classes=[...new Set(bikes.map(b=>b.cat))];
    const classStats=classes.map(cat=>{
      const group=bikes.filter(b=>b.cat===cat), avg=group.reduce((s,b)=>s+Number(b.price),0)/group.length;
      return `<div class="intel-class-stat"><span>${esc(CAT[cat]||cat)}</span><b>${group.length} مدل</b><small>میانگین قیمت کاتالوگ: ${Math.round(avg).toLocaleString('fa-IR')} میلیون تومان</small></div>`;
    }).join('');
    const top=list[0];
    const resultNote=top?`با فیلترهای فعلی، ${list.length} مدل پیدا شد. بالاترین امتیاز تخمینی مربوط به ${esc(top.name)} است.`:'با این فیلترها مدلی پیدا نشد؛ سقف بودجه یا عبارت جستجو را تغییر بده.';
    openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'دستیار انتخاب موتور'}]))}
      <header class="intel-hero"><p class="eyebrow">MOTORA / SMART MOTORCYCLE GUIDE</p><h1>انتخاب آگاهانه با <span>دستیار انتخاب موتور</span></h1><p>مدل‌ها را از نظر جایگاه قیمتی، ارزش نسبی و تناسب با نوع استفاده بررسی کن؛ بدون تکرار جدول مقایسه فنی.</p>
      <div class="intel-meta"><span>تحلیل کل کاتالوگ</span><span>${bikes.length} مدل دارای داده پایه</span><span>امتیازدهی قابل تنظیم</span></div></header>
      <section class="intel-market-intro"><div><p class="eyebrow">SMART MARKET FILTER</p><h2>چه موتوری به نیازت نزدیک‌تر است؟</h2><p>فیلترها را تنظیم کن تا رتبه‌بندی بر اساس بودجه و اولویت استفاده دوباره محاسبه شود.</p></div>
      <div class="intel-market-filters">
        <label>جستجوی مدل<input id="intelSearch" type="search" placeholder="نام یا توضیح موتور..." value="${esc(filters.q)}"></label>
        <label>کلاس موتور<select id="intelCategory"><option value="all">همه کلاس‌ها</option>${classes.map(c=>`<option value="${esc(c)}" ${filters.cat===c?'selected':''}>${esc(CAT[c]||c)}</option>`).join('')}</select></label>
        <label>سقف بودجه (میلیون تومان)<input id="intelBudget" type="number" min="0" placeholder="بدون محدودیت" value="${esc(filters.budget)}"></label>
        <label>اولویت استفاده<select id="intelUse">${Object.entries(useLabels).map(([k,v])=>`<option value="${k}" ${filters.use===k?'selected':''}>${v}</option>`).join('')}</select></label>
        <label>مرتب‌سازی<select id="intelSort"><option value="score" ${filters.sort==='score'?'selected':''}>امتیاز تناسب</option><option value="price" ${filters.sort==='price'?'selected':''}>قیمت کمتر</option><option value="power" ${filters.sort==='power'?'selected':''}>قدرت بیشتر</option></select></label>
        <button class="btn btn-ghost btn-sm" id="intelClear" type="button">پاک‌کردن فیلترها</button>
      </div></section>
      <section class="intel-market-results"><div class="intel-section-head"><div><p class="eyebrow">CATALOG POSITIONING</p><h2>رتبه‌بندی و ارزش نسبی</h2></div><span class="dim">${list.length} نتیجه</span></div><p class="intel-market-result-note">${resultNote}</p><div class="intel-market-grid">${cards||'<div class="empty-state">مدلی با این شرایط پیدا نشد.</div>'}</div></section>
      <section class="intel-section"><div class="intel-section-head"><div><p class="eyebrow">CATEGORY OVERVIEW</p><h2>نمای کلی کلاس‌ها</h2></div></div><div class="intel-class-grid">${classStats}</div></section>
      <section class="intel-disclaimer"><b>روش محاسبه و محدودیت داده‌ها</b><p>امتیازها شاخص تخمینی داخلی برای مرتب‌سازی مدل‌های همین کاتالوگ‌اند؛ قیمت کمتر، قدرت و گشتاور بیشتر و وزن کمتر با وزن‌دهی متفاوت بر اساس اولویت انتخاب می‌شوند. این امتیاز، آمار فروش، محبوبیت بازار، تست مستقل یا توصیه خرید نیست. داده‌های نمونه کاتالوگ باید پیش از استفاده تجاری با مشخصات و قیمت‌های تأییدشده جایگزین شوند.</p></section>
      <div class="intel-footer"><span>دستیار انتخاب موتور / پیشنهاد بر اساس بودجه و نوع استفاده</span><a href="#bikes" class="btn btn-primary btn-sm">مشاهده کاتالوگ</a></div>`, 'دستیار انتخاب موتور');
    const bind=(id,key,event='change')=>document.getElementById(id)?.addEventListener(event,e=>{filters[key]=e.target.value;render();});
    const bindLive=(id,key)=>document.getElementById(id)?.addEventListener('input',e=>{
      filters[key]=e.target.value;
      const start=(()=>{try{return e.target.selectionStart}catch(_){return null}})();
      render();
      const next=document.getElementById(id);
      if(next){next.focus();if(start!==null){try{next.setSelectionRange(start,start)}catch(_){}}}
    });
    bindLive('intelSearch','q'); bind('intelCategory','cat'); bindLive('intelBudget','budget'); bind('intelUse','use'); bind('intelSort','sort');
    document.getElementById('intelClear')?.addEventListener('click',()=>{filters={q:'',cat:'all',budget:'',use:'balanced',sort:'score'};render();});
  };
  render();
}

/* ============================================================
   MOTORA TOOLS · COSTS / ADVANCED FILTERS
   ============================================================ */
function renderCostCalculator(){
  const num = (id) => Math.max(0, Number(document.getElementById(id)?.value)||0);
  const fmtNum = n => Math.round(n).toLocaleString('fa-IR');
  const calc = () => {
    const distance=num('costDistance'), consumption=num('costFuelUse'), fuel=num('costFuelPrice');
    const service=num('costService'), insurance=num('costInsurance'), other=num('costOther');
    const fuelYear=(distance/100)*consumption*fuel;
    const serviceYear=(distance/1000)*service;
    const total=fuelYear+serviceYear+insurance+other;
    const monthly=total/12;
    const perKm=distance?total/distance:0;
    const out=document.getElementById('costResults');
    if(!out)return;
    out.innerHTML=`<div class="cost-result-card"><span>هزینه تخمینی سالانه</span><b>${fmtNum(total)} <small>تومان</small></b></div>
      <div class="cost-result-card"><span>میانگین ماهانه</span><b>${fmtNum(monthly)} <small>تومان</small></b></div>
      <div class="cost-result-card"><span>هزینه به‌ازای هر کیلومتر</span><b>${fmtNum(perKm)} <small>تومان</small></b></div>
      <div class="cost-breakdown"><div><span>سوخت سالانه</span><b>${fmtNum(fuelYear)} تومان</b></div><div><span>سرویس دوره‌ای</span><b>${fmtNum(serviceYear)} تومان</b></div><div><span>بیمه و هزینه‌های ثابت</span><b>${fmtNum(insurance+other)} تومان</b></div></div>`;
  };
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'محاسبه‌گر هزینه موتور'}]))}
    <header class="tool-hero"><p class="eyebrow">MOTORA / OWNERSHIP COST</p><h1>محاسبه‌گر <span>هزینه موتور</span></h1><p>هزینه تقریبی استفاده و نگهداری را بر اساس میزان پیمایش و ارقامی که خودت وارد می‌کنی برآورد کن.</p></header>
    <section class="cost-layout"><div class="cost-input-panel"><h2>اطلاعات محاسبه</h2><p>مقادیر نمونه‌اند؛ برای نتیجه قابل اتکا، قیمت‌های روز و هزینه‌های واقعی خودت را وارد کن.</p>
      <div class="cost-fields">
        <label>مسافت سالانه (کیلومتر)<input id="costDistance" type="number" min="0" value="6000"></label>
        <label>مصرف سوخت (لیتر در ۱۰۰ کیلومتر)<input id="costFuelUse" type="number" min="0" step="0.1" value="4.5"></label>
        <label>قیمت هر لیتر سوخت (تومان)<input id="costFuelPrice" type="number" min="0" value="30000"></label>
        <label>هزینه سرویس به‌ازای هر ۱۰۰۰ کیلومتر (تومان)<input id="costService" type="number" min="0" value="500000"></label>
        <label>بیمه سالانه (تومان)<input id="costInsurance" type="number" min="0" value="3000000"></label>
        <label>سایر هزینه‌های سالانه (تومان)<input id="costOther" type="number" min="0" value="0"></label>
      </div><button class="btn btn-primary" id="costRecalc" type="button">محاسبه دوباره</button>
    </div><div class="cost-output-panel"><p class="eyebrow">ESTIMATED OWNERSHIP COST</p><h2>برآورد هزینه‌ها</h2><div id="costResults" class="cost-results" aria-live="polite"></div></div></section>
    <p class="tool-disclaimer">این محاسبه‌گر تخمینی است و هزینه‌هایی مانند تعمیرات غیرمنتظره، افت قیمت، عوارض و تغییر قیمت سوخت را فقط در صورت وارد کردن دستی پوشش می‌دهد. هیچ قیمت یا تعرفه‌ای به‌صورت زنده تأیید نمی‌شود.</p>`, 'محاسبه‌گر هزینه موتور');
  ['costDistance','costFuelUse','costFuelPrice','costService','costInsurance','costOther'].forEach(id=>document.getElementById(id)?.addEventListener('input',calc));
  document.getElementById('costRecalc')?.addEventListener('click',calc); calc();
}

function renderAdvancedFilters(){
  const bikes=BIKES.slice();
  let f={q:'',cat:'all',minPrice:'',maxPrice:'',minCc:'',maxCc:'',minPower:'',maxWeight:'',sort:'relevance'};
  const categories=[...new Set(bikes.map(b=>b.cat))];
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'فیلتر پیشرفته موتورها'}]))}
    <header class="tool-hero"><p class="eyebrow">MOTORA / ADVANCED CATALOG FILTER</p><h1>فیلتر پیشرفته <span>موتورها</span></h1><p>با چند مشخصه، کاتالوگ را محدود کن و فقط مدل‌های متناسب با معیارهایت را ببین.</p></header>
    <section class="advanced-filter-panel"><div class="advanced-filter-grid">
      <label>جستجوی نام یا توضیح<input id="advQ" type="search" placeholder="مثلاً اسپرت یا NERO"></label>
      <label>کلاس موتور<select id="advCat"><option value="all">همه کلاس‌ها</option>${categories.map(c=>`<option value="${esc(c)}">${esc(CAT[c]||c)}</option>`).join('')}</select></label>
      <label>حداقل قیمت (میلیون تومان)<input id="advMinPrice" type="number" min="0" placeholder="بدون محدودیت"></label>
      <label>حداکثر قیمت (میلیون تومان)<input id="advMaxPrice" type="number" min="0" placeholder="بدون محدودیت"></label>
      <label>حداقل حجم موتور (سی‌سی)<input id="advMinCc" type="number" min="0" placeholder="بدون محدودیت"></label>
      <label>حداکثر حجم موتور (سی‌سی)<input id="advMaxCc" type="number" min="0" placeholder="بدون محدودیت"></label>
      <label>حداقل قدرت (اسب‌بخار)<input id="advMinPower" type="number" min="0" placeholder="بدون محدودیت"></label>
      <label>حداکثر وزن (کیلوگرم)<input id="advMaxWeight" type="number" min="0" placeholder="بدون محدودیت"></label>
      <label>مرتب‌سازی<select id="advSort"><option value="relevance">ترتیب کاتالوگ</option><option value="price">ارزان‌ترین</option><option value="power">قدرت بیشتر</option><option value="cc">حجم موتور بیشتر</option></select></label>
      <button id="advClear" class="btn btn-ghost" type="button">پاک‌کردن همه فیلترها</button>
    </div></section><div class="advanced-filter-summary" id="advSummary" aria-live="polite"></div><div class="filter-bike-list" id="advResults"></div>
    <p class="tool-disclaimer">نتایج فقط بر اساس اطلاعات موجود در کاتالوگ سایت فیلتر می‌شوند. کامل یا به‌روز بودن مشخصات و قیمت‌ها تضمین نشده است.</p>`, 'فیلتر پیشرفته موتورها');
  const update=()=>{
    const list=bikes.filter(b=>{
      const q=(b.name+' '+(b.desc||'')+' '+(CAT[b.cat]||'')).toLowerCase();
      return (!f.q||q.includes(f.q.toLowerCase()))&&(f.cat==='all'||b.cat===f.cat)&&(!f.minPrice||Number(b.price)>=Number(f.minPrice))&&(!f.maxPrice||Number(b.price)<=Number(f.maxPrice))&&(!f.minCc||Number(b.cc)>=Number(f.minCc))&&(!f.maxCc||Number(b.cc)<=Number(f.maxCc))&&(!f.minPower||Number(b.power)>=Number(f.minPower))&&(!f.maxWeight||Number(b.weight)<=Number(f.maxWeight));
    });
    if(f.sort==='price')list.sort((a,b)=>a.price-b.price);else if(f.sort==='power')list.sort((a,b)=>b.power-a.power);else if(f.sort==='cc')list.sort((a,b)=>b.cc-a.cc);
    const cards=list.map(b=>`<article class="filter-bike-card"><img src="${esc(b.img||PLACEHOLDER)}" alt="${esc(b.name)}" loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER}'"><div><small>${esc(CAT[b.cat]||b.cat||'')}</small><h3>${esc(b.name)}</h3><p>${esc(b.tagline||b.desc||'')}</p><div class="filter-bike-specs"><span>${Number(b.price).toLocaleString('fa-IR')} میلیون تومان</span><span>${Number(b.cc||0).toLocaleString('fa-IR')} سی‌سی</span><span>${Number(b.power||0).toLocaleString('fa-IR')} اسب‌بخار</span><span>${Number(b.weight||0).toLocaleString('fa-IR')} کیلوگرم</span></div><a href="#/bike/${encodeURIComponent(b.id)}">مشاهده مشخصات ←</a></div></article>`).join('');
    const summary=document.getElementById('advSummary'),results=document.getElementById('advResults');
    if(summary)summary.textContent=`${list.length.toLocaleString('fa-IR')} مدل از ${bikes.length.toLocaleString('fa-IR')} مدل کاتالوگ پیدا شد.`;
    if(results)results.innerHTML=cards||'<div class="empty-state">موتوری با این شرایط پیدا نشد. فیلترها را تغییر بده.</div>';
  };
  const ids={advQ:'q',advCat:'cat',advMinPrice:'minPrice',advMaxPrice:'maxPrice',advMinCc:'minCc',advMaxCc:'maxCc',advMinPower:'minPower',advMaxWeight:'maxWeight',advSort:'sort'};
  Object.entries(ids).forEach(([id,key])=>document.getElementById(id)?.addEventListener(id==='advQ'?'input':'change',e=>{f[key]=e.target.value;update();}));
  document.getElementById('advClear')?.addEventListener('click',()=>{f={q:'',cat:'all',minPrice:'',maxPrice:'',minCc:'',maxCc:'',minPower:'',maxWeight:'',sort:'relevance'};Object.entries(ids).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.value=key==='cat'?'all':'';});update();});
  update();
}

function renderWishlist(){
  const bikes=[...state.wishlist].map(id=>BIKES.find(b=>b.id===id)).filter(Boolean);
  const cards=bikes.length?bikes.map(b=>bikeCard(b)).join(''):`<div class="empty-state"><h3>هنوز موتوری ذخیره نکرده‌ای</h3><p>با زدن قلب روی کارت موتورها، آن‌ها را به علاقه‌مندی‌ها اضافه کن.</p><a href="#bikes" class="btn btn-primary btn-sm">مشاهده موتورها</a></div>`;
  openRoute(`${routeBar(crumb([{label:'خانه',href:'#home'},{label:'علاقه‌مندی‌ها'}]))}<div class="compare-page-head"><div><p class="eyebrow">MOTORA / SAVED BIKES</p><h1>علاقه‌مندی‌ها</h1><p class="dim">مدل‌هایی که نشان کرده‌ای، اینجا جمع می‌شوند.</p></div></div><div class="bike-grid">${cards}</div>`,'علاقه‌مندی‌ها');
}

/* ============================================================
   INIT
   ============================================================ */
renderBikes();
updateCompareBar();
updateWishBadge();
syncCardButtons();
handleRoute();

/* smooth close route on back */
addEventListener('popstate', () => { if (!location.hash.startsWith('#/')) closeRoute(); });

/* ============ MOTORA · RAD MATCH 2.0 ENGINE ============ */
(() => {
  const $id = id => document.getElementById(id);
  const category = $id('matchCategory');
  const budget = $id('matchBudget');
  const budgetValue = $id('matchBudgetValue');
  const use = $id('matchUse');
  const priorityWrap = $id('matchPriority');
  const button = $id('runMatch');
  const reset = $id('resetMatch');
  const results = $id('matchResults');
  const count = $id('matchCount');
  const displayCount = $id('matchDisplayCount');
  const title = $id('matchResultTitle');
  const caption = $id('matchResultCaption');
  const summary = $id('matchSummary');
  if (!category || !budget || !use || !priorityWrap || !button || !reset || !results) return;

  let priority = 'balanced';
  const money = value => `${Number(value).toLocaleString('fa-IR')} میلیون تومان`;
  const usageNames = {
    all:'ترجیح عمومی', city:'استفاده روزمره', tour:'سفر و مسیر طولانی',
    style:'طراحی و ظاهر', performance:'مشخصات فنی'
  };
  const priorityNames = {
    balanced:'تعادل کلی', weight:'وزن کمتر', price:'قیمت مناسب‌تر', power:'مشخصات فنی'
  };
  const reason = (bike, key, maxBudget) => {
    const items = [];
    if (bike.price <= maxBudget) items.push('داخل محدوده بودجه');
    if (key === 'price' && bike.price <= 450) items.push('قیمت پایین‌تر در کاتالوگ');
    if (key === 'weight' && bike.weight <= 175) items.push('وزن کمتر در این فهرست');
    if (key === 'power' && bike.power >= 180) items.push('قدرت درج‌شده بالاتر');
    if (key === 'balanced') items.push('ترکیب متعادل مشخصات');
    if (bike.cat === 'cruiser') items.push('کلاس کروزر');
    if (bike.cat === 'sport') items.push('کلاس اسپرت');
    if (bike.cat === 'naked') items.push('کلاس نیکد');
    if (bike.cat === 'track') items.push('کلاس پیست‌محور');
    return [...new Set(items)].slice(0,3);
  };

  const scoreBike = (bike, selected) => {
    const maxBudget = Number(budget.value);
    let score = 50;
    const reasons = [];

    if (selected.category === 'all' || bike.cat === selected.category) {
      score += selected.category === 'all' ? 5 : 24;
      reasons.push(selected.category === 'all' ? 'سبک آزاد' : `سبک ${CAT[bike.cat] || bike.cat}`);
    } else {
      score -= 18;
    }

    if (bike.price <= maxBudget) {
      const headroom = maxBudget - bike.price;
      score += 18 + Math.min(7, headroom / 35);
      reasons.push('در محدوده بودجه');
    } else {
      score -= Math.min(38, (bike.price - maxBudget) / 4);
    }

    if (selected.use === 'city') {
      if (bike.cat === 'naked') { score += 12; reasons.push('کلاس نیکد'); }
      if (bike.weight <= 180) { score += 6; reasons.push('وزن کمتر در این فهرست'); }
    } else if (selected.use === 'tour') {
      if (bike.cat === 'cruiser') { score += 14; reasons.push('کلاس کروزر'); }
      if (bike.torque >= 120) { score += 5; reasons.push('گشتاور درج‌شده'); }
    } else if (selected.use === 'style') {
      if (bike.badge === 'LIMITED' || bike.badge === 'NEW') { score += 8; reasons.push('نسخه شاخص کاتالوگ'); }
      if (bike.colors && bike.colors.length >= 3) { score += 4; reasons.push('تنوع رنگ'); }
    } else if (selected.use === 'performance') {
      if (bike.power >= 180) { score += 8; reasons.push('قدرت درج‌شده'); }
      if (bike.cc >= 900) { score += 4; reasons.push('حجم موتور بالاتر'); }
    }

    if (selected.priority === 'price') {
      score += Math.max(0, 15 - (bike.price - 390) / 12);
      reasons.push('قیمت نسبی پایین‌تر');
    } else if (selected.priority === 'weight') {
      score += Math.max(0, 16 - (bike.weight - 160) / 3.5);
      reasons.push('وزن نسبی کمتر');
    } else if (selected.priority === 'power') {
      score += Math.min(16, bike.power / 14);
      reasons.push('قدرت درج‌شده در کاتالوگ');
    } else {
      score += bike.stock > 0 ? 4 : 0;
      reasons.push('تعادل مشخصات');
    }

    return { bike, score: Math.max(0, Math.min(99, Math.round(score))), reasons: [...new Set(reasons)].slice(0,3) };
  };

  const render = () => {
    const selected = { category:category.value, use:use.value, priority };
    const maxBudget = Number(budget.value);
    if (budgetValue) budgetValue.textContent = money(maxBudget);

    const ranked = BIKES
      .map(bike => scoreBike(bike, selected))
      .filter(item => item.bike.price <= maxBudget)
      .sort((a,b) => b.score - a.score || a.bike.price - b.bike.price);

    const limit = displayCount?.value || 'all';
    const visible = limit === 'all' ? ranked : ranked.slice(0, Number(limit));
    count.textContent = `${ranked.length.toLocaleString('fa-IR')} گزینه`;
    title.textContent = ranked.length ? 'نزدیک‌ترین گزینه‌ها به پروفایل تو' : 'مدلی در این محدوده پیدا نشد';
    caption.textContent = `${usageNames[selected.use]} · ${priorityNames[selected.priority]} · سقف ${money(maxBudget)}`;

    if (!ranked.length) {
      summary.innerHTML = `<div class="match-summary-mark">!</div><div><b>نیاز به تغییر فیلترها</b><p>سقف بودجه را افزایش بده یا سبک دیگری انتخاب کن تا گزینه‌های بیشتری بررسی شوند.</p></div>`;
      results.innerHTML = `<div class="match-empty match-no-results"><span class="match-empty-mark">R</span><b>نتیجه‌ای در این محدوده نداریم</b><p>این نتیجه فقط بر اساس داده‌های فعلی کاتالوگ است.</p></div>`;
      return;
    }

    const best = ranked[0];
    summary.innerHTML = `<div class="match-summary-mark">#1</div><div><b>بالاترین امتیاز: ${esc(best.bike.name)}</b><p>امتیاز تطبیق ${best.score.toLocaleString('fa-IR')} از ۹۹؛ ${esc(best.reasons.join('، '))}</p></div>`;

    results.innerHTML = visible.map((item,index) => {
      const b = item.bike;
      const why = item.reasons.map(x => `<span class="match-reason">${esc(x)}</span>`).join('');
      return `<article class="match-card ${index<3?'is-best':''}" style="animation-delay:${Math.min(index,8)*70}ms">
        ${index<3?`<span class="match-best-label">${index===0?'BEST MATCH':`TOP ${index+1}`}</span>`:''}
        <div class="match-card-media">
          <img src="${esc(b.img || PLACEHOLDER)}" alt="${esc(b.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${PLACEHOLDER}'">
          <span class="match-card-tag">${esc(CAT[b.cat] || b.cat || 'RAD PICK')}</span>
        </div>
        <div class="match-card-body">
          <div class="match-card-meta"><span>RAD MATCH / ${String(index+1).padStart(2,'0')}</span><span>${b.stock>0?'در کاتالوگ':'نیازمند بررسی'}</span></div>
          <h4>${esc(b.name)}</h4>
          <div class="match-card-score"><div class="match-score-track"><div class="match-score-fill" style="width:${item.score}%"></div></div><span class="match-score-number">${item.score}%</span></div>
          <div class="match-reasons">${why}</div>
          <div class="match-card-specs"><span>${Number(b.cc).toLocaleString('fa-IR')} سی‌سی</span><span>${Number(b.weight).toLocaleString('fa-IR')} کیلوگرم</span><span>${Number(b.power).toLocaleString('fa-IR')} اسب‌بخار</span></div>
          <div class="match-card-bottom">
            <span class="match-card-price">${money(b.price)}<small>قیمت نمونه کاتالوگ</small></span>
            <a class="btn btn-ghost btn-sm" href="#/bike/${encodeURIComponent(b.id)}">جزئیات</a>
          </div>
        </div>
      </article>`;
    }).join('');
  };

  priorityWrap.addEventListener('click', event => {
    const choice = event.target.closest('[data-priority]');
    if (!choice) return;
    priority = choice.dataset.priority;
    priorityWrap.querySelectorAll('[data-priority]').forEach(button => {
      const active = button === choice;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    render();
  });

  [category,budget,use].forEach(control => control.addEventListener('input', render));
  displayCount?.addEventListener('change', render);
  button.addEventListener('click', render);
  reset.addEventListener('click', () => {
    category.value = 'all';
    budget.value = '650';
    use.value = 'all';
    priority = 'balanced';
    priorityWrap.querySelectorAll('[data-priority]').forEach(button => {
      const active = button.dataset.priority === 'balanced';
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    render();
  });

  render();
})();

const wrap=document.getElementById('envelopeWrap');

/* ========== موسیقی پس‌زمینه ========== */
const bgMusic   = document.getElementById('bgMusic');
const musicBtn  = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');

// تلاش برای پخش (بعد از اولین کلیک کاربر)
function tryPlayMusic(){
  if (!bgMusic) return;
  bgMusic.volume = 0.5;               // حجم صدا ۰ تا ۱
  const p = bgMusic.play();
  if (p && p.catch){
    p.catch(() => { /* اگر مرورگر اجازه نداد، بی‌صدا رد شو */ });
  }
  updateMusicIcon();
}

// به‌روزرسانی آیکن دکمه
function updateMusicIcon(){
  if (!bgMusic || !musicIcon) return;
  musicIcon.textContent = bgMusic.paused ? '🔇' : '🔊';
}

// قطع/وصل دستی
if (musicBtn){
  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();              // جلوگیری از باز شدن پاکت
    if (bgMusic.paused){
      bgMusic.play().catch(()=>{});
    } else {
      bgMusic.pause();
    }
    updateMusicIcon();
  });
}

// اولین کلیک/لمس/کلید در صفحه → شروع موسیقی
['click','touchstart','keydown'].forEach(evt => {
  document.addEventListener(evt, tryPlayMusic, { once: true, passive: true });
});

function openInvite(){document.body.classList.add('open');setTimeout(()=>document.getElementById('invitation').scrollIntoView({behavior:'smooth',block:'start'}),450)}
wrap.addEventListener('click',openInvite);
wrap.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openInvite()}});
document.getElementById('moreBtn').addEventListener('click',()=>{
 const box=document.getElementById('moreInfo');box.classList.toggle('show');
 document.getElementById('moreBtn').textContent=box.classList.contains('show')?'بستن اطلاعات ↑':'اطلاعات بیشتر ↓';
 if(box.classList.contains('show')) setTimeout(()=>box.scrollIntoView({behavior:'smooth',block:'nearest'}),150);
});
const target=new Date('2026-12-23T00:00:00+03:30').getTime();
const ids=['days','hours','minutes','seconds'];
function tick(){
 let diff=target-Date.now(); if(diff<0)diff=0;
 const vals=[Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];
 ids.forEach((id,i)=>document.getElementById(id).textContent=String(vals[i]).padStart(2,'0'));
}
tick();setInterval(tick,1000);
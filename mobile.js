<script>
/* تحسينات الهاتف: عصا حركة عائمة، زر جري وإيقاف، تبديل السلاح باللمس، اهتزاز، منع إطفاء الشاشة */
(()=>{if(!window.THREE||!matchMedia('(pointer:coarse)').matches)return;
const st=document.createElement('style');st.textContent='#tc .tb{touch-action:none;-webkit-tap-highlight-color:transparent;border:1px solid #fff5}#tc .tb:active{background:#f0b04aaa;transform:scale(.93)}#bF{width:96px!important;height:96px!important;font-size:34px!important}#bP{right:calc(env(safe-area-inset-right,0px) + 12px);top:calc(env(safe-area-inset-top,0px) + 8px);z-index:3}#bS{left:150px;bottom:120px}#bS.on{background:#f0b04acc}#rot{position:fixed;inset:0;z-index:80;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#050b07f2;color:#fff;text-align:center;font-family:Tahoma;padding:24px}#rot .ph{font-size:64px;animation:rr 2.2s ease-in-out infinite}@keyframes rr{0%,30%{transform:rotate(0)}70%,100%{transform:rotate(-90deg)}}#wp .sl i{pointer-events:auto;width:42px;height:32px;font-size:15px}';document.head.appendChild(st);
const tc=$('tc'),mk=(id,t,c)=>{const b=document.createElement('button');b.id=id;b.className='tb s';b.textContent=t;c&&(b.style.cssText=c);tc.appendChild(b);return b};
const bP=mk('bP','⏸'),bS=mk('bS','🏃');tact.bP=()=>pause(true);tact.bS=()=>{K.ShiftLeft=K.ShiftLeft?0:1};
// عصا حركة عائمة: المس الجهة اليسرى الفارغة فتظهر العصا تحت إصبعك
const je=$('joy');tc.addEventListener('touchstart',e=>{if(e.changedTouches.length!==1||jid!==null)return;const t=e.changedTouches[0];if(e.target!==tc||t.clientX>innerWidth*.42)return;e.stopImmediatePropagation();e.preventDefault();je.style.left=clamp(t.clientX-60,0,innerWidth)+'px';je.style.top=(t.clientY-60)+'px';je.style.setProperty('bottom','auto','important');jid=t.identifier;jmove(t)},{capture:true,passive:false});
const rs=()=>setTimeout(()=>{if(jid===null){je.style.left='';je.style.top='';je.style.removeProperty('bottom')}},0);tc.addEventListener('touchend',rs);tc.addEventListener('touchcancel',rs);
// تبديل السلاح بالضغط على خاناته
document.getElementById('wp').addEventListener('touchstart',e=>{const i=e.target.closest&&e.target.closest('i');if(i){e.preventDefault();setWeapon([...i.parentNode.children].indexOf(i))}},{passive:false});
// تلميح بقلب الهاتف أفقياً
const rot=document.createElement('div');rot.id='rot';rot.innerHTML='<div class="ph">📱</div><div style="font-size:22px;font-weight:bold">قلّب هاتفك أفقياً</div><div style="opacity:.8">اللعب أفضل بكثير بالوضع الأفقي</div><button id="rk">المتابعة عمودياً</button>';document.body.appendChild(rot);let rd=0;$('rk').onclick=()=>{rd=1;rot.style.display='none'};
// شاشة مضاءة دائماً
let wl=null;const lockScr=async()=>{try{wl=await navigator.wakeLock.request('screen')}catch(e){}};document.addEventListener('visibilitychange',()=>{if(!document.hidden&&run)lockScr()});
const S0=start;start=c=>{lockScr();S0(c)};
// جودة الهاتف الخفيفة بلا ظلال
const SQ=setQuality;setQuality=q=>{SQ(q);sun.castShadow=q>0};
// اهتزاز عند الإطلاق والإصابة
const SH=shoot;shoot=()=>{const k=shots;SH();if(shots>k&&navigator.vibrate)navigator.vibrate(22)};
const HB=hitBird;hitBird=(b,pe)=>{const a=b.st;HB(b,pe);if(navigator.vibrate)navigator.vibrate(b.st==='dead'&&a!=='dead'?[30,40,70]:12)};
// نصائح لمس تظهر مرة واحدة
const TIPS=[[40,'🕹️ المس الجهة اليسرى فتظهر عصا الحركة'],[48,'👆 اسحب باليمين لتدوير الكاميرا'],[56,'🎯 اضغط 🎯 للتصويب ثم 🔥 للإطلاق'],[64,'🔄 زر 🔫 يبدّل السلاح، وخاناته أسفل الشاشة']];let tp=0;try{tp=localStorage.getItem('cedarTips')?TIPS.length:0}catch(e){}
const L=loop;loop=now=>{L(now);if(!run)return;rot.style.display=!rd&&!paused&&innerHeight>innerWidth*1.05?'flex':'none';bS.classList.toggle('on',!!K.ShiftLeft);bS.style.display=drive.on?'none':'';bP.style.display=paused?'none':'';
 if(tp<TIPS.length&&el>TIPS[tp][0]){say(TIPS[tp][1]);if(++tp===TIPS.length)try{localStorage.setItem('cedarTips','1')}catch(e){}}};
})();
</script>

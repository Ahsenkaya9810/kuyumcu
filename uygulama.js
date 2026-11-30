'use strict';
(function(){
  const data=window.PIYASA_VERILERI;
  const list=document.getElementById('marketList');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  data.forEach((v,i)=>{
    const row=document.createElement('div');
    row.className='market-row';
    const pts=Array.from({length:22},(_,p)=>{const n=29 + 7*Math.sin((p+i*2.7)*.43)+2.5*Math.cos((p+i*4)*1.2)+(v.yon==='up'?p*.32:-p*.32);return (p*6)+','+(55-n).toFixed(1)}).join(' ');
    row.innerHTML='<div class="market-title"><span class="market-number">'+String(i+1).padStart(2,'0')+'</span><strong>'+esc(v.ad)+'</strong><span class="change '+esc(v.yon)+'">'+(v.yon==='up'?'▲':'▼')+' '+esc(v.degisim)+'%</span></div><div class="prices"><span class="price">'+esc(v.alis)+'</span><span class="price sale">'+esc(v.satis)+'</span></div><svg class="spark '+esc(v.yon)+'" viewBox="0 0 128 60" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+pts+'"/></svg>';
    list.appendChild(row);
  });
  const track=document.getElementById('tickerTrack');
  const chunk=data.map(v=>'<span class="ticker-item"><strong>'+esc(v.ad)+'</strong><span class="ticker-price">'+esc(v.satis)+' ₺</span><span class="ticker-chg '+esc(v.yon)+'">'+(v.yon==='up'?'▲':'▼')+' '+esc(v.degisim)+'%</span></span>').join('');
  track.innerHTML='<div class="ticker-copy">'+chunk+'</div><div class="ticker-copy" aria-hidden="true">'+chunk+'</div>';
  document.documentElement.style.setProperty('--marquee-time',(window.PİYASA_AYAR?.bantSuresiSn||31)+'s');
  const slides=[...document.querySelectorAll('.slide')];let active=0;
  const setSlide=n=>{slides[active].classList.remove('active');active=n;slides[active].classList.add('active');};
  setInterval(()=>setSlide((active+1)%slides.length),window.PİYASA_AYAR?.slaytSuresiMs||8500);
  function updateClock(){const fmt=new Intl.DateTimeFormat('tr-TR',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hour12:false});document.getElementById('clock').textContent=fmt.format(new Date());}
  updateClock();setInterval(updateClock,15000);
})();

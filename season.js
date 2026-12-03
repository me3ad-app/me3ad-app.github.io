/* بانر موسمي — يتظبط من config.js (SEASON) */
(function(){
  var cfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG) ? APP_CONFIG : window.APP_CONFIG;
  var S = (cfg && cfg.SEASON) || null;
  if(!S || !S.ENABLED) return;
  function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
  var t=today();
  if(t < (S.FROM||'') || t > (S.TO||'')) return;
  var key='ma3ad_season_'+S.FROM;
  try{ if(localStorage.getItem(key)==='off') return; }catch(e){}
  function mount(){
    if(document.querySelector('.seasonBar')) return;
    var b=document.createElement('div');
    b.className='seasonBar';
    b.style.cssText='position:relative;background:linear-gradient(90deg,#6b2d2d,#b8893b);color:#fff;font-size:14px;font-weight:600;padding:11px 44px 11px 14px;text-align:center;line-height:1.7';
    b.innerHTML='<span>'+(S.TEXT||'')+'</span>'+
      (S.CTA_URL?' <a href="'+S.CTA_URL+'" style="color:#ffe9c2;text-decoration:underline;font-weight:700">'+(S.CTA_TEXT||'اعرف أكتر')+'</a>':'');
    var x=document.createElement('button');
    x.type='button';x.setAttribute('aria-label','إغلاق');
    x.textContent='✕';
    x.style.cssText='position:absolute;left:8px;top:50%;transform:translateY(-50%);background:transparent;border:none;color:#fff;font-size:15px;cursor:pointer;padding:6px';
    x.onclick=function(){ b.remove(); try{localStorage.setItem(key,'off');}catch(e){} };
    b.appendChild(x);
    document.body.insertBefore(b, document.body.firstChild.nextSibling);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount); else mount();
})();

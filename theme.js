(function(){
  var KEY='ma3ad_theme';
  var saved=null;
  try{saved=localStorage.getItem(KEY);}catch(e){}
  var dark = saved ? saved==='dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if(dark) document.documentElement.classList.add('dark');
  function mount(){
    if(document.querySelector('.themeBtn')) return;
    var b=document.createElement('button');
    b.className='themeBtn'; b.type='button';
    b.setAttribute('aria-label','تبديل الوضع الليلي');
    b.title='الوضع الليلي';
    b.textContent=document.documentElement.classList.contains('dark')?'☀️':'🌙';
    b.onclick=function(){
      var d=document.documentElement.classList.toggle('dark');
      try{localStorage.setItem(KEY, d?'dark':'light');}catch(e){}
      b.textContent=d?'☀️':'🌙';
    };
    document.body.appendChild(b);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount);
  else mount();
})();

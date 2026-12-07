(function(){
  var T={ar:{t:'بيات — الناصرة (معاينة)',d:'rtl'},he:{t:'ביאת — נצרת (תצוגה מקדימה)',d:'rtl'},en:{t:'Bayat — Nazareth (preview)',d:'ltr'}};
  var h=document.documentElement,btns=document.querySelectorAll('.lang button');
  function set(l,save){
    if(!/^(ar|he|en)$/.test(l)) l='ar';
    h.dataset.l=l; h.lang=l; h.dir=T[l].d; document.title=T[l].t;
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.set===l))});
    if(save){try{localStorage.setItem('bayat-lang',l)}catch(e){}}
  }
  var q=(location.search.match(/[?&]lang=(ar|he|en)/)||[])[1],s=null;
  try{s=localStorage.getItem('bayat-lang')}catch(e){}
  set(q||s||'ar',false);
  document.querySelector('.lang').addEventListener('click',function(e){
    var b=e.target.closest('button'); if(b) set(b.dataset.set,true);
  });
})();

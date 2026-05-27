/* Aura Archive — Shared JS */
(function(){
  var h=document.getElementById('hdr');
  if(!h)return;
  function u(){h.classList.toggle('on',window.scrollY>60)}
  window.addEventListener('scroll',u,{passive:true});u();
})();
(function(){
  var b=document.querySelector('.burger'),m=document.querySelector('.mob'),x=document.querySelector('.mob-x');
  if(!b||!m)return;
  b.addEventListener('click',function(){m.classList.add('open');document.body.style.overflow='hidden'});
  function cl(){m.classList.remove('open');document.body.style.overflow=''}
  if(x)x.addEventListener('click',cl);
  m.querySelectorAll('.ml').forEach(function(l){l.addEventListener('click',cl)});
})();
(function(){
  var els=document.querySelectorAll('.rv,.rvl,.rvr');
  if(!els.length)return;
  var obs=new IntersectionObserver(function(en){
    en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');obs.unobserve(e.target)}});
  },{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
  els.forEach(function(el){obs.observe(el)});
})();
(function(){
  var pg=window.location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nl,.ml').forEach(function(l){
    if(l.getAttribute('href')===pg)l.classList.add('act');
  });
})();

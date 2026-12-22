
// Progressive enhancement only: nav, tabs, swatches work without JS.
document.querySelectorAll('.rotator').forEach(function(r){
 var items=r.querySelectorAll('.rot');if(items.length<2)return;var i=0;
 setInterval(function(){items[i].classList.remove('on');i=(i+1)%items.length;items[i].classList.add('on');},3400);
});
document.querySelectorAll('.ba').forEach(function(ba){
 var range=ba.querySelector('input[type=range]');if(!range)return;
 ba.classList.add('js-on');
 var wrap=ba.closest('.ph-wrap');
 function stage(v){if(!wrap)return;var n=v>78?1:v>50?2:v>22?3:4;
  var chips=wrap.querySelector('.ph-chips');
  if(chips)chips.style.setProperty('--fill',(n-1)/3);
  wrap.querySelectorAll('.ph-chips label').forEach(function(x,i){
   x.classList.toggle('on',i===n-1);x.classList.toggle('done',i<n-1);});
  wrap.querySelectorAll('.ph-cap').forEach(function(x,i){x.style.display=i===n-1?'block':'none';});}
 function set(){ba.style.setProperty('--pos',range.value+'%');stage(+range.value);}
 range.addEventListener('input',set);
 ba.querySelectorAll('.z-in').forEach(function(r,i){
  r.addEventListener('change',function(){range.value=i*10+5;set();});});
 set();
});
document.querySelectorAll('.calc').forEach(function(c){
 var sq=c.querySelector('.calc-sqft'),tier=c.querySelector('.calc-tier'),
     out=c.querySelector('.calc-out'),lab=c.querySelector('.calc-sqft-lab');
 if(!sq||!tier||!out)return;
 function fmt(n){return '₹'+n.toLocaleString('en-IN');}
 function set(){var v=+sq.value,r=+tier.value;if(lab)lab.textContent=v+' sq ft';
  out.textContent=fmt(v*r)+' – '+fmt(Math.round(v*r*1.15));}
 sq.addEventListener('input',set);tier.addEventListener('change',set);set();
});
document.querySelectorAll('.lang button').forEach(function(b){
 b.addEventListener('click',function(){
  document.body.classList.remove('lang-hi','lang-gu');
  if(b.dataset.lang!=='en')document.body.classList.add('lang-'+b.dataset.lang);
  document.querySelectorAll('.lang button').forEach(function(x){x.classList.toggle('on',x.dataset.lang===b.dataset.lang);});
 });
});

document.querySelectorAll('form.enq').forEach(function(f){
 f.addEventListener('submit',function(e){e.preventDefault();
  var d=new FormData(f);
  var msg='Namaste, mujhe interior site visit book karni hai. Naam: '+(d.get('name')||'')+
   ', Ghar: '+(d.get('home')||'')+', Area: '+(d.get('area')||'')+', Budget: '+(d.get('budget')||'');
  window.open('https://wa.me/919999999999?text='+encodeURIComponent(msg),'_blank');
 });
});

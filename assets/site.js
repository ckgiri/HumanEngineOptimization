(function(){var $=function(s){return [].slice.call(document.querySelectorAll(s))},K='heo-habits',done=[],flt='all',N=60;
try{done=JSON.parse(localStorage.getItem(K))||[]}catch(e){}if(!Array.isArray(done))done=[];
var boxes=$('input[data-i]'),cards=$('.c');
function show(){cards.forEach(function(c){var i=+c.id.slice(1);c.hidden=!(flt==='all'||c.dataset.a===flt||(flt==='todo'&&done.indexOf(i)<0))})}
function setF(f){flt=f;$('[data-f]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});show()}
function dial(){var n=done.length;if(!document.getElementById('num'))return;document.getElementById('num').textContent=Math.round(n*100/N);document.getElementById('arc').setAttribute('stroke-dasharray',(314.2*n/N)+' 999');var v=n*100/N;document.getElementById('say').textContent=n?n+' of '+N+' habits. '+(v<25?'Your engine is warming up.':v<50?'Your engine is running.':v<75?'Your engine runs well.':v<100?'Your engine runs very well.':'You do them all.'):'Tick what you already do.'}
boxes.forEach(function(b){b.checked=done.indexOf(+b.dataset.i)>=0;b.onchange=function(){var i=+b.dataset.i;done=done.filter(function(x){return x!==i});if(b.checked)done.push(i);try{localStorage.setItem(K,JSON.stringify(done))}catch(e){}dial()}});
$('[data-f]').forEach(function(b){b.onclick=function(){setF(b.dataset.f)}});
var go=document.getElementById('go');if(go)go.onclick=function(){var l=boxes.filter(function(b){return !b.checked&&!b.closest('.c').dataset.cond});if(!l.length)l=boxes.filter(function(b){return !b.checked});if(!l.length){this.textContent='You do all 60. Well done!';return}setF('all');$('.hit').forEach(function(c){c.classList.remove('hit')});var c=document.getElementById('h'+l[Math.floor(Math.random()*l.length)].dataset.i);c.classList.add('hit');c.scrollIntoView({block:'center'});c.focus({preventScroll:true})};
dial()})();


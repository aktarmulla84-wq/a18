(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var W='mild',F='regular',T='road';function pk(){var d=+$('pk-d').value;$('pk-dv').textContent=d+' km';var th,ht,fb,cz,name;
 if(F==='snug')th='Thin, light cushion';else if(F==='roomy')th='Medium cushion';else th=d>=21?'Light to medium cushion':'Light cushion';if(d>=30&&F!=='snug')th='Medium cushion with padded heel';
 ht=T==='trail'?'Crew':W==='cold'?'Quarter or crew':'Quarter';if(W==='hot'&&T==='road'&&d<15)ht='Low or no-show';
 fb=W==='cold'?'Merino blend':W==='wet'?'Merino blend, quick drying':W==='hot'?'Lightweight polyester mesh':'Polyester and nylon blend';
 cz=d>=21?'Heel and forefoot':'Heel';name=d>=30?'The long-haul pair':d>=15?'The everyday trainer':'The quick-run pair';
 $('pk-t1').textContent=name;$('pk-l').innerHTML=[['Thickness',th],['Height',ht],['Fibre',fb],['Extra cushion',cz],['Must have',T==='trail'?'Tall cuff to block grit':'Seamless toe and heel tab']].map(function(x){return '<li><span>'+x[0]+'</span><b>'+x[1]+'</b></li>';}).join('');
 var cuf=ht.indexOf('Crew')===0?60:ht.indexOf('Low')===0?14:36;$('pk-cuf').setAttribute('d','M70 '+(10+(60-cuf))+'h70v'+cuf+'H70z');$('pk-fz').style.display=d>=21?'':'none';$('pk-cuf').setAttribute('fill',W==='cold'?'#FF5A5F':'#3A86FF');}
function chips(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});pk();});});}
if($('pk-d')){$('pk-d').addEventListener('input',pk);chips('pk-w',function(v){W=v;});chips('pk-f',function(v){F=v;});chips('pk-t',function(v){T=v;});pk();}
var st=0,G=['<path d="M110 66L124 58M124 58L138 50M138 50L152 44M152 44L166 46M110 66L208 70M124 58L194 62M138 50L180 54" stroke="#3A86FF" stroke-width="4" fill="none"/>',
 '<path d="M152 44C150 30 162 26 166 46M180 54C178 40 192 40 194 62" stroke="#FF5A5F" stroke-width="4" fill="none"/>','<path d="M166 46C190 30 200 50 194 62M194 62C170 70 150 50 152 44" stroke="#FF5A5F" stroke-width="4" fill="none"/>',
 '<path d="M152 44L120 110M194 62L230 110" stroke="#141414" stroke-width="4" fill="none"/><path d="M150 100c20-20 40-20 60 0" stroke="#3A86FF" stroke-width="5" fill="none"/>'];
function lc(){var h='';for(var i=0;i<=st;i++)h+=G[i];$('lc-g').innerHTML=h;$('lc-c').textContent='step '+(st+1)+' of 4';[].slice.call($('lc-l').children).forEach(function(li,i){li.classList.toggle('on',i===st);});$('lc-n').textContent=st===3?'Start again':'Next step';}
if($('lc-g')){$('lc-n').addEventListener('click',function(){st=st===3?0:st+1;lc();});$('lc-p').addEventListener('click',function(){st=Math.max(0,st-1);lc();});lc();}
})();

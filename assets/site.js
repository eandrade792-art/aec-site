(function(){var d=document;
var b=d.querySelector('.abre'),m=d.querySelector('.menu');
function fechar(){m.classList.remove('on');b.setAttribute('aria-expanded','false');b.textContent='Menu';}
b.onclick=function(){var on=m.classList.toggle('on');b.setAttribute('aria-expanded',on);b.textContent=on?'Fechar':'Menu';};
var s=m.querySelector('details');
m.addEventListener('click',function(e){if(e.target.closest('a')){fechar();s.open=false;}});
d.addEventListener('click',function(e){if(!s.contains(e.target))s.open=false;});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){if(s.open){s.open=false;s.querySelector('summary').focus();}else if(m.classList.contains('on')){fechar();b.focus();}}});
var t=[].slice.call(d.querySelectorAll('[role=tab]'));
function ver(i,foco){t.forEach(function(x,k){var on=k===i;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on;});if(foco)t[i].focus();}
t.forEach(function(x,i){x.onclick=function(){ver(i);};x.onkeydown=function(e){var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:-9;if(n!==-9)ver((n+t.length)%t.length,true);};});
if(t.length)ver(0);
var f=d.querySelector('form');
if(f)f.onsubmit=function(e){e.preventDefault();var v=function(n){return f.elements[n].value.trim();};
var x='Olá, Eduardo! Vim pelo site e quero uma proposta para o meu condomínio.\n\nCondomínio: '+v('condominio')+'\nUnidades: '+v('unidades')+'\nCidade: '+v('cidade')+'\nSou: '+v('papel').toLowerCase()+'\nNome: '+v('nome')+(v('mensagem')?'\n\n'+v('mensagem'):'');
window.open('https://wa.me/5535992240939?text='+encodeURIComponent(x),'_blank','noopener');};
})();

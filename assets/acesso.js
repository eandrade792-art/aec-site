// Ferramentas da Mentoria SIEC: um teste gratuito por aparelho; mentorados entram com o código.
(function(){
var H='e95f9537b7c4e930a369036d4dd9bd28e3baf8b89b1dd2e7c33fbcea98a63740',d=document,main=d.querySelector('main'),nav=d.querySelector('nav');
function le(a,k){try{return a.getItem(k)}catch(e){return null}}
function grava(a,k,v){try{a.setItem(k,v)}catch(e){}}
var pag=location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
function atual(){var b=nav.querySelector('[aria-selected=true]');return{id:pag+'#'+b.dataset.t,nome:b.textContent.trim()}}
var st=d.createElement('style');
st.textContent='body.trava main>*:not(#acesso){display:none!important}#acesso h2{margin-bottom:10px}#acesso .card{padding:28px;max-width:680px}#acesso p{max-width:62ch}#acesso .bt{display:inline-block;text-decoration:none;font-size:16px;font-weight:700;line-height:1.3}#acesso form{border-top:1px solid var(--linha);margin-top:26px;padding-top:12px}#acesso .lin{display:flex;gap:10px;flex-wrap:wrap}#acesso input{flex:1 1 200px;width:auto;text-transform:uppercase}#acesso .erro{color:#9C2B1B;font-weight:600;margin:10px 0 0}#faixa-teste{background:#fff7e3;border:1px solid var(--ouro);border-radius:10px;padding:12px 16px;margin:0 0 20px}.volta{color:var(--ouro2)}@media print{#faixa-teste,.volta{display:none}}';
d.head.appendChild(st);
var v=d.createElement('p');v.innerHTML='<a class="volta" href="/ferramentas/">Ver todas as ferramentas</a>';v.style.marginTop='12px';d.querySelector('header .w').appendChild(v);
var cx=d.createElement('div');cx.id='acesso';main.insertBefore(cx,main.firstChild);
var fx=d.createElement('p');fx.id='faixa-teste';fx.hidden=true;main.insertBefore(fx,cx);
var wa='https://wa.me/5535992240939?text='+encodeURIComponent('Olá, Eduardo! Testei uma ferramenta no site e quero saber mais sobre a Mentoria SIEC.');
function form(){return '<form><label for="codigo">Já é mentorado? Digite o seu código de acesso</label><div class="lin"><input type="text" id="codigo" autocomplete="off" autocapitalize="characters" spellcheck="false" required><button class="bt s">Liberar ferramentas</button></div><p class="erro" role="alert"></p><p class="dica">O código fica na área de membros da mentoria. Você só digita uma vez em cada aparelho.</p></form>'}
var mostrado='';
function ver(){
 var a=atual(),mentor=le(localStorage,'siec-acesso')===H,teste=le(localStorage,'siec-teste'),sessao=le(sessionStorage,'siec-sessao');
 var livre=mentor||(teste&&teste===a.id&&sessao===a.id);
 d.body.classList.toggle('trava',!livre);cx.hidden=!!livre;fx.hidden=mentor||!livre;
 if(livre){mostrado='';fx.textContent='Este é o seu teste gratuito. Ele vale até você fechar esta página, então salve em PDF antes de sair.';return}
 var chave=a.id+teste+sessao;if(chave===mostrado)return;mostrado=chave;
 cx.innerHTML='<div class="card">'+(!teste?'<h2>Teste grátis: '+a.nome+'</h2><p>Você pode testar uma ferramenta da Mentoria SIEC, uma única vez. Se preferir outra, escolha no menu acima antes de começar.</p><div class="acoes"><button type="button" class="bt o" id="comeca">Começar o teste grátis</button></div>':'<h2>'+(sessao?'O seu teste grátis é de outra ferramenta':'Você já fez o seu teste grátis')+'</h2><p>As ferramentas são exclusivas dos alunos da Mentoria SIEC. Na mentoria, você usa todas elas quando quiser, com aulas em vídeo e o acompanhamento do Eduardo.</p><div class="acoes"><a class="bt o" href="/#mentoria">Conhecer a mentoria</a><a class="bt s" href="'+wa+'">Falar com o Eduardo</a></div>')+form()+'</div>';
 var c=cx.querySelector('#comeca');
 if(c)c.onclick=function(){if(le(localStorage,'siec-teste'))return ver();var id=atual().id;grava(localStorage,'siec-teste',id);grava(sessionStorage,'siec-sessao',id);
  if(!le(localStorage,'siec-teste')){cx.querySelector('.erro').textContent='Este navegador está bloqueando o armazenamento. Saia do modo privado e tente de novo.';return}ver();scrollTo(0,0)};
 cx.querySelector('form').onsubmit=function(e){e.preventDefault();var er=cx.querySelector('.erro'),cod=d.getElementById('codigo').value.toUpperCase().replace(/[^A-Z0-9]/g,'');er.textContent='';
  var t=new TextEncoder();crypto.subtle.importKey('raw',t.encode(cod),'PBKDF2',false,['deriveBits']).then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',salt:t.encode('aec-siec'),iterations:150000,hash:'SHA-256'},k,256)}).then(function(b){
   var h=Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('');if(h===H){grava(localStorage,'siec-acesso',H);ver();scrollTo(0,0)}else er.textContent='Código não encontrado. Confira na área de membros da mentoria.'}).catch(function(){er.textContent='Não foi possível conferir o código neste navegador. Atualize a página e tente de novo.'})};
}
new MutationObserver(ver).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
addEventListener('storage',ver);ver();
})();

(function(){
var D=document,H=D.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var b=D.querySelector('.menu'),n=D.getElementById('nav'),top=D.querySelector('header.top');
function closeNav(f){if(n&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');if(f)b.focus()}}
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',String(o))});
D.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav(true)});
n.addEventListener('click',function(e){if(e.target.closest('a'))closeNav()});
matchMedia('(min-width:1121px)').addEventListener('change',function(){closeNav()})}
/* cabeçalho: estado ao rolar + parallax sutil do hero (um único rAF) */
var art=D.querySelector('.art'),tk=0,wide=matchMedia('(min-width:1121px)');
function onScroll(){tk=0;var y=window.scrollY;if(top)top.classList.toggle('scrolled',y>8);
if(art&&!rm&&y<1400&&wide.matches)art.style.setProperty('--sy',(y*-.045).toFixed(1))}
window.addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(onScroll)},{passive:true});onScroll();
if(art&&fine&&!rm){var hero=art.closest('.hero');hero.addEventListener('pointermove',function(v){var r=hero.getBoundingClientRect();art.style.setProperty('--mx',(((v.clientX-r.left)/r.width-.5)*2).toFixed(3));art.style.setProperty('--my',(((v.clientY-r.top)/r.height-.5)*2).toFixed(3))});
hero.addEventListener('pointerleave',function(){art.style.setProperty('--mx','0');art.style.setProperty('--my','0')})}
/* inclinação 3D dos cartões de serviço (só com mouse) */
if(fine&&!rm)D.querySelectorAll('[data-tilt]').forEach(function(e){e.addEventListener('pointermove',function(v){var r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;e.style.setProperty('--ry',(x*5).toFixed(2)+'deg');e.style.setProperty('--rx',(-y*5).toFixed(2)+'deg')});e.addEventListener('pointerleave',function(){e.style.setProperty('--rx','0deg');e.style.setProperty('--ry','0deg')})});
/* revelação ao rolar */
if(!rm&&'IntersectionObserver' in window){H.classList.add('js-rv');var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
D.querySelectorAll('main .sec h2,.row,.svc,.steps li,.pr>div,.fq,.contact2>*,.about>*,.split>*,.panel,.cta,.list').forEach(function(e){e.classList.add('rv');e.style.setProperty('--d',(Array.prototype.indexOf.call(e.parentNode.children,e)%4*80)+'ms');io.observe(e)})}else H.classList.add('no-rv');
D.querySelectorAll('.steps li').forEach(function(li){li.insertBefore(D.createElement('i'),li.firstChild)});
/* acordeão com animação de altura (a resposta fica no <details>, funciona sem JS) */
D.querySelectorAll('details').forEach(function(d){var s=d.querySelector('summary'),p=d.querySelector('p'),an=null;
s.addEventListener('click',function(e){if(rm||!p.animate)return;e.preventDefault();if(an)an.cancel();
if(d.open){var h=d.offsetHeight,sh=s.offsetHeight;an=d.animate({height:[h+'px',sh+'px']},{duration:320,easing:'cubic-bezier(.2,.7,.2,1)'});d.style.overflow='hidden';an.onfinish=an.oncancel=function(){d.open=false;d.style.overflow='';an=null}}
else{var sh2=s.offsetHeight;d.open=true;var h2=d.offsetHeight;d.style.overflow='hidden';an=d.animate({height:[sh2+'px',h2+'px']},{duration:380,easing:'cubic-bezier(.2,.7,.2,1)'});an.onfinish=an.oncancel=function(){d.style.overflow='';an=null}}})});
var lead=D.getElementById('lead-form');
if(lead){lead.addEventListener('submit',function(e){e.preventDefault();if(!lead.reportValidity())return;var f=new FormData(lead),msg='Olá! Vim pelo site da P8 e quero analisar meu imóvel.\nNome: '+f.get('nome')+'\nWhatsApp: '+f.get('whatsapp')+'\nCidade e bairro: '+f.get('local')+'\nSituação: '+f.get('situacao')+'\nDetalhes: '+(f.get('mensagem')||'Não informado');var status=D.getElementById('form-status');if(status)status.textContent='Abrindo o WhatsApp. Revise a mensagem e confirme o envio por lá.';window.open('https://wa.me/5541999187629?text='+encodeURIComponent(msg),'_blank','noopener');});}

// aviso inicial: o visitante confirma a ciência (a confirmação fica só na sessão, sem cookies)
(function(){var KEY='p8-aviso-visto';
try{if(sessionStorage.getItem(KEY))return}catch(e){}
if(typeof HTMLDialogElement==='undefined'||!D.body)return;
var logo=D.querySelector('.brand img'),contato=D.querySelector('header nav a[href*="contato"]'),ck=D.querySelector('footer a[href*="politica-de-cookies"]');
function mk(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function link(txt,src){var a=mk('a',null,txt);a.href=src?src.getAttribute('href'):'#';return a}
function show(){
var dlg=mk('dialog','notice');dlg.setAttribute('aria-labelledby','notice-title');
var box=mk('div','notice-in');
if(logo){var im=D.createElement('img');im.className='notice-logo';im.src=logo.getAttribute('src');im.alt='P8 Regularização e Valorização Imobiliária';im.width=156;im.height=39;box.appendChild(im)}
var h=mk('h2',null,'Aviso importante aos clientes');h.id='notice-title';
var p2=mk('p');p2.append('Nossos canais oficiais de atendimento estão na aba ');p2.appendChild(link('Contato',contato));p2.append('.');
var p4=mk('p');p4.append('Este site não usa cookies de estatística nem de publicidade. Saiba mais na ');p4.appendChild(link('Política de Cookies',ck));p4.append('.');
var ok=mk('button','btn','Entendi');ok.type='button';
box.append(mk('p','notice-tag','Comunicado oficial'),h,mk('p',null,'Prezados clientes e visitantes,'),p2,
mk('p',null,'Não forneça dados pessoais nem faça pagamentos a pedido de contatos desconhecidos, mesmo que usem o nome ou o logotipo da P8.'),p4,ok);
dlg.appendChild(box);D.body.appendChild(dlg);
ok.addEventListener('click',function(){dlg.close()});
dlg.addEventListener('close',function(){try{sessionStorage.setItem(KEY,'1')}catch(e){}H.classList.remove('lock');dlg.remove()});
H.classList.add('lock');dlg.showModal();ok.focus()}
setTimeout(show,rm?0:500)})();
var root=document.getElementById('sim');if(!root)return;
var WA='https://wa.me/5541999187629';
// Regras comerciais aprovadas pela P8 (null = estimativa indisponível, análise individual).
var PRECOS=null;
var STEPS=[
{k:'need',q:'O que você precisa?',o:['Regularização imobiliária','Averbação de imóvel','Regularização de construção','Documentação imobiliária','Ainda não sei']},
{k:'tipo',q:'Qual é o tipo de imóvel?',o:['Casa','Apartamento','Terreno','Imóvel comercial','Outro']},
{k:'doc',q:'Como está a documentação?',o:['Tenho a matrícula do imóvel','Não tenho certeza','Não tenho documentação']},
{k:'obs',q:'Quer acrescentar algo? (opcional)',t:1}];
var d={},i=0,N=STEPS.length;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(txt,cls,fn,type){var e=el('button','btn '+(cls||''),txt);e.type=type||'button';e.addEventListener('click',fn);return e}
function frame(h,stepTxt,val){root.replaceChildren();
var p=el('p','prog',stepTxt);p.id='prog';var pr=document.createElement('progress');pr.max=N+2;pr.value=val;pr.setAttribute('aria-label','Progresso da simulação');pr.setAttribute('aria-valuetext',stepTxt);
root.append(p,pr);var err=el('p','err');err.id='err';err.setAttribute('role','alert');root.appendChild(err);return err}
function msg(){var m='Olá! Vim pelo site da P8. Preciso de: '+d.need+'. Tipo de imóvel: '+d.tipo+'. Documentação: '+d.doc+'.';if(d.obs)m+=' Observações: '+d.obs;return m}
function step(){var s=STEPS[i],err=frame(null,'Etapa '+(i+1)+' de '+N,i+1);var fs=el('fieldset');var lg=el('legend',null,s.q);lg.tabIndex=-1;fs.appendChild(lg);
if(s.t){var ta=document.createElement('textarea');ta.rows=4;ta.maxLength=300;ta.value=d.obs||'';ta.setAttribute('aria-label','Observações opcionais, sem dados pessoais');ta.id='f-obs';fs.append(ta,el('p','prog','Não informe CPF, RG, dados bancários ou endereço completo.'))}
else s.o.forEach(function(v,j){var l=el('label','opt');var r=document.createElement('input');r.type='radio';r.name=s.k;r.value=v;r.checked=d[s.k]===v;l.append(r,document.createTextNode(v));fs.appendChild(l)});
root.appendChild(fs);var nav=el('div','nav2');
if(i>0)nav.appendChild(btn('Voltar','alt',function(){save(s);i--;step()}));
nav.appendChild(btn(i<N-1?'Avançar':'Ver resumo','',function(){if(!save(s)){err.textContent='Escolha uma opção para continuar.';var f=root.querySelector('input');if(f)f.focus();return}
if(i<N-1){i++;step()}else summary()}));root.appendChild(nav);lg.focus()}
function save(s){if(s.t){d.obs=root.querySelector('textarea').value.trim().slice(0,300);return true}var c=root.querySelector('input:checked');if(c){d[s.k]=c.value;return true}return !!d[s.k]}
function summary(){frame(null,'Revise suas respostas',N+1);var h=el('h2',null,'Resumo das respostas');h.tabIndex=-1;root.appendChild(h);
var dl=el('dl','sum');[['Necessidade',d.need],['Imóvel',d.tipo],['Documentação',d.doc]].concat(d.obs?[['Observações',d.obs]]:[]).forEach(function(r){dl.append(el('dt',null,r[0]),el('dd',null,r[1]))});root.appendChild(dl);
var nav=el('div','nav2');nav.append(btn('Voltar','alt',function(){i=N-1;step()}),btn('Ver resultado preliminar','',result));root.appendChild(nav);h.focus()}
function result(){frame(null,'Resultado preliminar',N+2);var h=el('h2',null,'Resultado preliminar');h.tabIndex=-1;root.appendChild(h);
root.appendChild(el('p',null,PRECOS?'Estimativa preliminar disponível.':'Estimativa indisponível: valor e prazo dependem de análise individual do seu caso. Esta simulação é preliminar e não garante preço, prazo ou aprovação por órgãos públicos.'));
var lb=el('label',null,'Mensagem que será preparada no WhatsApp (você pode editar):');lb.setAttribute('for','f-msg');lb.style.fontWeight='700';var ta=document.createElement('textarea');ta.id='f-msg';ta.rows=5;ta.maxLength=500;ta.value=msg();root.append(lb,ta);
root.appendChild(el('p','prog','O site apenas abre o WhatsApp com a mensagem preparada; nada é enviado até você enviar. Suas respostas não são armazenadas.'));
var nav=el('div','nav2');nav.append(btn('Voltar','alt',summary),btn('Abrir no WhatsApp','',function(){window.open(WA+'?text='+encodeURIComponent(ta.value.trim().slice(0,500)),'_blank','noopener,noreferrer')}),btn('Descartar respostas','alt',function(){d={};i=0;step()}));root.appendChild(nav);h.focus()}
step()})();

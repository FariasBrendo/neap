// O laboratório tem repositório próprio (laboratorio-construcoes-rurais) e aparece aqui dentro, no mesmo domínio.
const LAB='/laboratorio-construcoes-rurais/';
const $=i=>document.getElementById(i);

// Espécies do laboratório, com os mesmos códigos de lá
const ESPECIES=[['leite','Bovinos de leite','Galpão aberto'],['corte','Bovinos de corte','Curral com cobertura'],['frango','Aves de corte','Aviário de pressão negativa'],['postura','Aves de postura','Galpão aberto com gaiolas'],['suino','Suínos','Galpão de terminação'],['ovino','Ovinos','Aprisco de piso batido'],['caprino','Caprinos','Aprisco suspenso'],['equino','Equinos','Cavalariça com baias'],['bufalo','Bubalinos','Galpão aberto com banho']];
let especie='leite',pedida='';
$('esp').innerHTML=ESPECIES.map(([k,n])=>`<button type="button" data-e="${k}">${n}</button>`).join('');
function mostra(k){
 const[,n,i]=ESPECIES.find(e=>e[0]==k);especie=k;
 $('maq').src=`img/maquetes/${k}.webp`;$('maq').alt=`${n}: ${i.toLowerCase()}, em 3D`;$('maq-n').textContent=n;$('maq-i').textContent=i;
 for(const b of $('esp').children)b.setAttribute('aria-pressed',b.dataset.e==k);
}
$('esp').onclick=e=>{const k=e.target.dataset.e;if(k)mostra(k)};
$('maq-a').onclick=()=>{pedida=especie};
mostra('leite');

// Menu do celular
const menu=v=>{$('nav').classList.toggle('aberto',v);$('menu').setAttribute('aria-expanded',v)};
$('menu').onclick=()=>menu(!$('nav').classList.contains('aberto'));
$('nav').onclick=()=>menu(false);
addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});

// O laboratório abre dentro do site em #laboratorio. Só carrega na primeira visita e continua como estava ao voltar.
const titulo=document.title;let aberto=false,altura=0;
addEventListener('scroll',()=>{if(!aberto)altura=scrollY},{passive:true});
function rota(){
 const h=location.hash.slice(1),lab=h=='laboratorio',vinha=aberto;aberto=lab;
 $('site').hidden=lab;$('lab').hidden=!lab;
 const a=document.querySelector('nav .lab');lab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 document.title=lab?'Laboratório online do NEAP':titulo;
 if(lab){const f=$('quadro');if(!f.src||pedida)f.src=LAB+(pedida?'#'+pedida:'');pedida='';scrollTo({top:0,behavior:'instant'})}
 else if(vinha){const s=h&&$(h);s?s.scrollIntoView({behavior:'instant'}):scrollTo({top:altura,behavior:'instant'})}
}
addEventListener('hashchange',rota);rota();

// Abertura com movimento: um vídeo curto por cima da imagem parada. Não carrega para quem pede menos movimento
// ou economia de dados, e para quando sai da tela.
{
 const v=$('anima'),b=$('pausa');let parado=false,visivel=false;
 const vai=()=>{if(visivel&&!parado)v.play().catch(()=>{});else v.pause()};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData){
  const p=innerWidth<=900?'-p':'';
  for(const[t,m]of[['webm','video/webm'],['mp4','video/mp4']]){const o=document.createElement('source');o.src=`img/fazenda${p}.${t}`;o.type=m;v.append(o)}
  v.addEventListener('playing',()=>{v.classList.add('toca');b.hidden=false},{once:true});
  b.onclick=()=>{parado=!parado;b.textContent=parado?'Animar':'Pausar';vai()};
  const olha=new IntersectionObserver(e=>{visivel=e[e.length-1].isIntersecting;vai()});olha.observe(v);
 }
}

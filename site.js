// O laboratório tem repositório próprio (laboratorio-construcoes-rurais) e aparece aqui dentro, no mesmo domínio.
const LAB='/laboratorio-construcoes-rurais/';
const $=i=>document.getElementById(i);

// Espécies do laboratório, com os mesmos códigos de lá
const ESPECIES=[['leite','Bovinos de leite','Galpão aberto'],['corte','Bovinos de corte','Curral com cobertura'],['frango','Aves de corte','Aviário de pressão negativa'],['postura','Aves de postura','Galpão aberto com gaiolas'],['suino','Suínos','Galpão de terminação'],['ovino','Ovinos','Aprisco de piso batido'],['caprino','Caprinos','Aprisco suspenso'],['equino','Equinos','Cavalariça com baias'],['bufalo','Bubalinos','Galpão aberto com banho']];
let especie='leite',pedida='';
$('esp').innerHTML=ESPECIES.map(([k,n])=>`<button type="button" data-e="${k}"><img src="img/animais/${k}.webp" alt=""><span>${n}</span></button>`).join('');
function mostra(k){
 const[,n,i]=ESPECIES.find(e=>e[0]==k);especie=k;
 $('maq').src=`img/maquetes/${k}.webp`;$('maq').alt=`${n}: ${i.toLowerCase()}, em 3D`;$('maq-n').textContent=n;$('maq-i').textContent=i;
 for(const b of $('esp').children)b.setAttribute('aria-pressed',b.dataset.e==k);
}
$('esp').onclick=e=>{const b=e.target.closest('button');if(b)mostra(b.dataset.e)};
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

// Capa: a cada visita ou recarga, um clima sorteado, sem repetir o anterior. É uma imagem parada com um vídeo curto por cima.
// O vídeo não carrega para quem pede menos movimento ou economia de dados, e para quando sai da tela.
{
 const CLIMAS=[['sol','Sol forte'],['chuva','Chuva'],['nevoa','Nevoeiro'],['vento','Vento']];
 const v=$('anima'),img=$('capa'),b=$('pausa'),anda=!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData;
 const tipo=v.canPlayType('video/mp4; codecs="avc1.640028"')?'mp4':'webm';
 let i=Math.floor(Math.random()*CLIMAS.length),parado=false,visivel=false;
 try{const a=parseInt(localStorage.getItem('neap-clima'));if(a>=0)i=(a+1+Math.floor(Math.random()*(CLIMAS.length-1)))%CLIMAS.length}catch(e){}
 const vai=()=>{if(!anda)return;if(visivel&&!parado)v.play().catch(()=>{});else v.pause()};
 function clima(){
  const[k,n]=CLIMAS[i];try{localStorage.setItem('neap-clima',i)}catch(e){}
  v.classList.remove('toca');
  img.sizes='(max-width:900px) 116vw, 63vw';img.srcset=`img/capa/${k}-p.webp 1000w, img/capa/${k}.webp 1800w`;img.src=`img/capa/${k}.webp`;
  img.alt=`Maquete de uma fazenda em 3D, com galpão de vacas leiteiras, curral, aprisco e aviário. Clima: ${n.toLowerCase()}.`;$('clima').textContent=n;
  if(anda){v.src=`img/capa/${k}${innerWidth<=900?'-p':''}.${tipo}`;vai()}
 }
 v.addEventListener('playing',()=>{v.classList.add('toca');b.hidden=false});
 b.onclick=()=>{parado=!parado;b.textContent=parado?'Animar':'Pausar';vai()};
 clima();
 const olha=new IntersectionObserver(e=>{visivel=e[e.length-1].isIntersecting;vai()});olha.observe(v);
}

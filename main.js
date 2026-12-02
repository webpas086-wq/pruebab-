const NUMERO='5260000000000';
const wa=t=>'https://wa.me/'+NUMERO+'?text='+encodeURIComponent(t);
const $=s=>document.querySelector(s);
const reducido=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tactil=matchMedia('(hover:none),(pointer:coarse)').matches;

/* ---------- Datos (precios y textos de ejemplo: edítalos) ---------- */
const P=[
 {n:'Sauvage',g:'hombre',m:'dia',f:'Fresco · Amaderado',d:'Una fragancia masculina fresca y vibrante, ideal para el día a día.',notas:['Bergamota','Pimienta','Ámbar'],p:2450,t:'rect',c:['#1d3f5c','#06121c'],tint:0x0a2236},
 {n:"J'adore",g:'mujer',m:'noche',f:'Floral',d:'Un ramo floral luminoso y elegante para cualquier ocasión.',notas:['Jazmín','Rosa','Ylang-ylang'],p:2680,t:'round',c:['#5a4616','#140e03'],tint:0x2a1f06},
 {n:'Miss Dior',g:'mujer',m:'dia',f:'Floral · Fresco',d:'Delicada y romántica, con un aire fresco y femenino.',notas:['Rosa','Peonía','Almizcle'],p:2590,t:'tall',c:['#5a2a3c','#160a11'],tint:0x2c1020},
 {n:'Dior Homme',g:'hombre',m:'noche',f:'Amaderado · Polvoso',d:'Sofisticado y sereno, con un fondo cálido que se queda.',notas:['Iris','Cedro','Cuero'],p:2790,t:'rect',c:['#3d4147','#0b0c0d'],tint:0x16181b},
 {n:'Fahrenheit',g:'hombre',m:'noche',f:'Cuero · Amaderado',d:'Intensa y con carácter, para quien busca algo diferente.',notas:['Violeta','Cuero','Vetiver'],p:2350,t:'tall',c:['#52300f','#130a03'],tint:0x2a1606},
 {n:'Hypnotic Poison',g:'mujer',m:'noche',f:'Oriental · Vainilla',d:'Dulce y envolvente, perfecta para las noches.',notas:['Almendra','Vainilla','Jazmín'],p:2520,t:'round',c:['#3a2457','#0d0818'],tint:0x1c1030}
];
const fmt=n=>'$'+n.toLocaleString('es-MX')+'.00';

/* Botella 2D (ficha y respaldo si no hay WebGL). Diseño propio y genérico. */
let uid=0;
function botella(tipo,c1,c2){
  const id='g'+(++uid);
  const defs=`<defs><linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
  <linearGradient id="${id}o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".5" stop-color="#b9b9b9"/><stop offset="1" stop-color="#6a6a6a"/></linearGradient></defs>`;
  let b='';
  if(tipo==='rect') b=`<rect x="46" y="6" width="28" height="24" rx="3" fill="url(#${id}o)"/><rect x="54" y="30" width="12" height="9" fill="url(#${id}o)"/><rect x="18" y="38" width="84" height="116" rx="12" fill="url(#${id}l)"/><rect x="30" y="46" width="6" height="100" rx="3" fill="#fff" opacity=".22"/><rect x="42" y="96" width="36" height="22" rx="2" fill="url(#${id}o)" opacity=".85"/>`;
  if(tipo==='round') b=`<rect x="44" y="8" width="32" height="22" rx="11" fill="url(#${id}o)"/><rect x="53" y="30" width="14" height="10" fill="url(#${id}o)"/><ellipse cx="60" cy="100" rx="50" ry="56" fill="url(#${id}l)"/><ellipse cx="38" cy="84" rx="6" ry="22" fill="#fff" opacity=".22" transform="rotate(18 38 84)"/><rect x="46" y="96" width="28" height="16" rx="2" fill="url(#${id}o)" opacity=".85"/>`;
  if(tipo==='tall') b=`<rect x="50" y="4" width="20" height="34" rx="3" fill="url(#${id}o)"/><rect x="55" y="38" width="10" height="8" fill="url(#${id}o)"/><rect x="32" y="46" width="56" height="110" rx="9" fill="url(#${id}l)"/><rect x="41" y="52" width="5" height="96" rx="2.5" fill="#fff" opacity=".24"/><rect x="42" y="98" width="36" height="18" rx="2" fill="url(#${id}o)" opacity=".85"/>`;
  return `<svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${b}</svg>`;
}

/* ---------- Interfaz ---------- */
$('#pedirSauvage').href=wa('Hola, me interesa el perfume: Dior Sauvage');
const dlg=$('#dlg');
function abre(i){const x=P[i];
  $('#dVit').innerHTML=botella(x.t,x.c[0],x.c[1]);$('#dFam').textContent=x.f;$('#dNom').textContent=x.n;$('#dDesc').textContent=x.d;
  $('#dNotas').innerHTML=x.notas.map(n=>`<span>${n}</span>`).join('');$('#dPrecio').textContent=fmt(x.p);
  $('#dPedir').href=wa('Hola, me interesa el perfume: '+x.n);dlg.showModal();document.body.style.overflow='hidden'}
$('#cerrar').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>document.body.style.overflow='');

let tinte=null; // color objetivo del 3D al pasar sobre una fragancia
const lista=$('#lista');
function pinta(f){
  const l=P.filter(x=>f==='todos'||x.g===f);
  lista.innerHTML=l.map((x,i)=>`<div class="fila" role="button" tabindex="0" data-i="${P.indexOf(x)}" style="animation-delay:${i*60}ms">
    <span class="num">${String(i+1).padStart(2,'0')}</span><div><h3 class="wide">${x.n}</h3><span class="fam">${x.f}</span></div><span class="precio">${fmt(x.p)}</span><span class="f">→</span></div>`).join('');
}
pinta('todos');
lista.addEventListener('click',e=>{const c=e.target.closest('.fila');if(c)abre(+c.dataset.i)});
lista.addEventListener('keydown',e=>{const c=e.target.closest('.fila');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();abre(+c.dataset.i)}});
const ponTinte=e=>{const c=e.target.closest&&e.target.closest('.fila');tinte=c?P[+c.dataset.i].tint:null};
lista.addEventListener('pointerover',ponTinte);lista.addEventListener('focusin',ponTinte);
lista.addEventListener('pointerleave',()=>tinte=null);lista.addEventListener('focusout',()=>tinte=null);
$('#filtros').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  $('#filtros').querySelectorAll('button').forEach(o=>{o.classList.remove('on');o.setAttribute('aria-selected','false')});
  b.classList.add('on');b.setAttribute('aria-selected','true');pinta(b.dataset.f)}));


/* =====================================================================
   CATÁLOGO NUEVO (50 perfumes, 2 por fila) — AQUÍ AGREGAS, QUITAS O CAMBIAS
   Cada perfume es una línea:  ["Marca","Nombre","genero",precio5ml]
   - genero: "hombre", "mujer" o "unisex"
   - precio5ml: precio del tamaño de 5 ml. Los de 3 ml y 10 ml se calculan solos.
   - Para poner tu foto agrega un 5.º dato:  ["Dior","Sauvage","hombre",140,"sauvage.png"]
     (guarda las fotos en la misma carpeta que index.html).
   - Para tamaños propios agrega un 6.º dato:
     ["Dior","Sauvage","hombre",140,"",[["5 ml",140],["Frasco 100 ml",2450]]]
   Los precios son de EJEMPLO. Sin foto se muestra una botella ilustrada.
   ===================================================================== */
const ROWS=[
 ["Armaf","Odyssey Toffee Coffee","unisex",65,"odyssey-toffee-coffee.png"],
 ["Afnan","Rare Carbon","hombre",60,"rare-carbon.png"],
 ["Dior", "Sauvage", "hombre", 140],
 ["Dior", "J'adore", "mujer", 150],
 ["Dior", "Homme", "hombre", 160],
 ["Dior", "Miss Dior", "mujer", 130],
 ["Tom Ford", "Tobacco Vanille", "unisex", 280],
 ["Dior", "Fahrenheit", "hombre", 115],
 ["Dior", "Hypnotic Poison", "mujer", 120],
 ["Chanel", "Bleu de Chanel", "hombre", 150],
 ["Chanel", "Coco Mademoiselle", "mujer", 160],
 ["Tom Ford", "Oud Wood", "unisex", 270],
 ["Armani", "Acqua di Giò Profumo", "hombre", 145],
 ["Chanel", "N°5 Eau de Parfum", "mujer", 165],
 ["Versace", "Eros", "hombre", 105],
 ["Yves Saint Laurent", "Libre", "mujer", 140],
 ["Maison Francis Kurkdjian", "Baccarat Rouge 540", "unisex", 300],
 ["Versace", "Dylan Blue", "hombre", 105],
 ["Yves Saint Laurent", "Black Opium", "mujer", 130],
 ["Paco Rabanne", "1 Million", "hombre", 110],
 ["Lancôme", "La Vie Est Belle", "mujer", 125],
 ["Initio", "Oud for Greatness", "unisex", 300],
 ["Paco Rabanne", "Invictus", "hombre", 110],
 ["Carolina Herrera", "Good Girl", "mujer", 125],
 ["Jean Paul Gaultier", "Le Male Elixir", "hombre", 150],
 ["Carolina Herrera", "212 VIP Rosé", "mujer", 110],
 ["Xerjoff", "Naxos", "unisex", 260],
 ["Viktor&Rolf", "Spicebomb Extreme", "hombre", 140],
 ["Paco Rabanne", "Lady Million", "mujer", 110],
 ["Creed", "Aventus", "hombre", 330],
 ["Versace", "Bright Crystal", "mujer", 90],
 ["Parfums de Marly", "Layton", "unisex", 220],
 ["Armaf", "Club de Nuit Intense Man", "hombre", 70],
 ["Armani", "Sì", "mujer", 130],
 ["Afnan", "9PM", "hombre", 65],
 ["Valentino", "Born in Roma Donna", "mujer", 130],
 ["Byredo", "Gypsy Water", "unisex", 220],
 ["Lattafa", "Asad", "hombre", 55],
 ["Viktor&Rolf", "Flowerbomb", "mujer", 140],
 ["Lattafa", "Khamrah", "hombre", 65],
 ["Jean Paul Gaultier", "Scandal", "mujer", 125],
 ["Le Labo", "Santal 33", "unisex", 230],
 ["Montblanc", "Explorer", "hombre", 95],
 ["Lattafa", "Yara", "mujer", 55],
 ["Carolina Herrera", "Bad Boy", "hombre", 110],
 ["Lattafa", "Fakhar Rose", "mujer", 60],
 ["Lattafa", "Oud Mood", "unisex", 60],
 ["Azzaro", "The Most Wanted", "hombre", 120],
 ["Ariana Grande", "Cloud", "mujer", 65],
 ["Prada", "L'Homme", "hombre", 120],
 ["Mugler", "Alien", "mujer", 130],
 ["Lattafa", "Qaed Al Fursan", "unisex", 55],
];
const PAL=[['#1d3f5c','#06121c',0x0a2236],['#5a4616','#140e03',0x2a1f06],['#5a2a3c','#160a11',0x2c1020],['#3d4147','#0b0c0d',0x16181b],['#52300f','#130a03',0x2a1606],['#3a2457','#0d0818',0x1c1030],['#1f4d3a','#06130e',0x0c2a1e],['#6b2323','#170606',0x330e0e],['#2f5a63','#071417',0x112f35],['#6a5a2a','#17130a',0x31280f]];
const FORMAS=['rect','round','tall'];
const r5=n=>Math.round(n/5)*5;
let kBot=0;
const CAT=ROWS.map((r,i)=>{const [marca,n,g,p,foto,op]=r,k=foto?i:kBot++,c=PAL[k%PAL.length];
  return{marca,n,g,foto:foto||'',op:op||[['3 ml',r5(p*.62)],['5 ml',p],['10 ml',r5(p*1.7)]],t:FORMAS[k%3],c:[c[0],c[1]],tint:c[2]}});
const fmtC=n=>'$'+n.toLocaleString('es-MX');
const limpia=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tamSel={};
const tamIdx=i=>tamSel[i]??Math.min(1,CAT[i].op.length-1);
function aviso(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(aviso.t);aviso.t=setTimeout(()=>el.classList.remove('on'),1500)}

const gridC=$('#cgrid'),buscador=$('#q'),orden=$('#ord');let filtroC='todos';
function tarjeta(i,pos){const x=CAT[i],k=tamIdx(i);
  const img=x.foto?`<img src="${limpia(x.foto)}" alt="${limpia(x.marca+' '+x.n)}" loading="lazy" decoding="async">`:botella(x.t,x.c[0],x.c[1]);
  return `<article class="pc" data-i="${i}" style="animation-delay:${Math.min(pos,6)*45}ms">
    <button class="foto" type="button" data-act="ver" aria-label="Ver ${limpia(x.n)}"><span class="tag">${limpia(x.g)}</span>${img}</button>
    <span class="marca">${limpia(x.marca)}</span><h3 class="wide">${limpia(x.n)}</h3>
    <div class="tams" role="group" aria-label="Tamaño">${x.op.map((o,j)=>`<button class="tam" type="button" data-act="tam" data-j="${j}" aria-pressed="${j===k}"><small>${limpia(o[0])}</small><b>${fmtC(o[1])}</b></button>`).join('')}</div>
    <button class="add" type="button" data-act="add">Agregar · ${fmtC(x.op[k][1])}</button></article>`}
function pintaCat(anim=true){
  const t=buscador.value.trim().toLowerCase();
  const idx=CAT.map((x,i)=>i).filter(i=>{const x=CAT[i];return(filtroC==='todos'||x.g===filtroC)&&(!t||(x.marca+' '+x.n).toLowerCase().includes(t))});
  if(orden.value==='asc')idx.sort((a,b)=>CAT[a].op[0][1]-CAT[b].op[0][1]);
  if(orden.value==='desc')idx.sort((a,b)=>CAT[b].op[0][1]-CAT[a].op[0][1]);
  if(orden.value==='az')idx.sort((a,b)=>CAT[a].n.localeCompare(CAT[b].n,'es'));
  gridC.classList.toggle('sinanim',!anim);
  gridC.innerHTML=idx.length?idx.map(tarjeta).join(''):'<p class="vacio">No encontramos ese perfume. Escríbenos por WhatsApp y lo conseguimos.</p>';
  $('#cuenta').textContent=idx.length+(idx.length===1?' perfume':' perfumes');
}
pintaCat();
gridC.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG')return;const c=im.closest('.pc');if(!c)return;const x=CAT[+c.dataset.i],inc=(window.FOTOS_INCLUIDAS||{})[x.foto];if(inc&&im.getAttribute('src')!==inc){im.src=inc;return}im.outerHTML=botella(x.t,x.c[0],x.c[1])},true);

/* Ficha: reutiliza la ventana de detalle que ya tenías */
function abreCat(i){const x=CAT[i],o=x.op[tamIdx(i)];
  $('#dVit').innerHTML=x.foto?`<img src="${limpia(x.foto)}" alt="${limpia(x.marca+' '+x.n)}" style="max-height:280px;max-width:100%;object-fit:contain">`:botella(x.t,x.c[0],x.c[1]);
  const im=$('#dVit').querySelector('img');if(im)im.addEventListener('error',()=>{const inc=(window.FOTOS_INCLUIDAS||{})[x.foto];if(inc&&im.getAttribute('src')!==inc){im.src=inc;return}$('#dVit').innerHTML=botella(x.t,x.c[0],x.c[1])});
  $('#dFam').textContent=x.marca+' · '+x.g;$('#dNom').textContent=x.n;
  $('#dDesc').textContent='Disponible en '+x.op.map(p=>p[0]+' ('+fmtC(p[1])+')').join(', ')+'. Pregunta por disponibilidad por WhatsApp.';
  $('#dNotas').innerHTML='';$('#dPrecio').textContent='Desde '+fmtC(x.op[0][1]);
  $('#dPedir').href=wa(`Hola, me interesa el perfume: ${x.marca} ${x.n} (${o[0]})`);
  dlg.showModal();document.body.style.overflow='hidden'}

gridC.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const c=b.closest('.pc'),i=+c.dataset.i;
  if(b.dataset.act==='tam'){tamSel[i]=+b.dataset.j;c.querySelectorAll('.tam').forEach((t,j)=>t.setAttribute('aria-pressed',j===tamSel[i]));c.querySelector('.add').textContent='Agregar · '+fmtC(CAT[i].op[tamSel[i]][1])}
  else if(b.dataset.act==='add'){agrega(i,tamIdx(i));b.classList.add('ok');b.textContent='Agregado ✓';setTimeout(()=>{b.classList.remove('ok');b.textContent='Agregar · '+fmtC(CAT[i].op[tamIdx(i)][1])},1100)}
  else if(b.dataset.act==='ver')abreCat(i)});
const ponTinteCat=e=>{const c=e.target.closest&&e.target.closest('.pc');tinte=c?CAT[+c.dataset.i].tint:null};
gridC.addEventListener('pointerover',ponTinteCat);gridC.addEventListener('pointerleave',()=>tinte=null);
buscador.addEventListener('input',()=>pintaCat(false));
orden.addEventListener('change',()=>pintaCat(true));
$('#filtrosCat').querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{
  $('#filtrosCat').querySelectorAll('.chip').forEach(o=>{o.classList.remove('on');o.setAttribute('aria-pressed','false')});
  b.classList.add('on');b.setAttribute('aria-pressed','true');filtroC=b.dataset.f;pintaCat(true)}));

/* Pedido (carrito) */
let carro=[];
try{carro=JSON.parse(localStorage.getItem('savore-carro2')||'[]')}catch(e){carro=[]}
carro=(Array.isArray(carro)?carro:[]).filter(l=>l&&Number.isInteger(l.i)&&Number.isInteger(l.j)&&CAT[l.i]&&CAT[l.i].op[l.j]&&Number.isInteger(l.q)&&l.q>0);
const guarda=()=>{try{localStorage.setItem('savore-carro2',JSON.stringify(carro))}catch(e){}};
const carroDlg=$('#carro');
function agrega(i,j){const l=carro.find(l=>l.i===i&&l.j===j);if(l)l.q++;else carro.push({i,j,q:1});guarda();actualiza();aviso('Agregado a tu pedido')}
function actualiza(){
  const n=carro.reduce((s,l)=>s+l.q,0),tot=carro.reduce((s,l)=>s+l.q*CAT[l.i].op[l.j][1],0);
  $('#nBolsa').textContent=n;$('#bolsa').classList.toggle('on',n>0);
  $('#cLista').innerHTML=carro.length?carro.map((l,k)=>{const x=CAT[l.i],o=x.op[l.j];
    return `<div class="ci-item" data-k="${k}"><div><h4>${limpia(x.marca)} ${limpia(x.n)}</h4><small>${limpia(o[0])} · ${fmtC(o[1])}</small></div><strong>${fmtC(o[1]*l.q)}</strong>
      <div class="qty"><button type="button" data-q="-1" aria-label="Quitar uno">−</button><span>${l.q}</span><button type="button" data-q="1" aria-label="Agregar uno">+</button></div></div>`}).join(''):'<p class="vacio" style="padding:30px 0">Tu pedido está vacío. Agrega un perfume del catálogo.</p>';
  $('#cTotal').textContent=fmtC(tot);
  $('#cEnviar').hidden=!carro.length;$('#cVaciar').hidden=!carro.length;
  const lineas=carro.map(l=>{const x=CAT[l.i],o=x.op[l.j];return `• ${l.q}x ${x.marca} ${x.n} (${o[0]}) — ${fmtC(o[1]*l.q)}`});
  $('#cEnviar').href=wa('Hola, quiero hacer este pedido:\n'+lineas.join('\n')+'\nTotal: '+fmtC(tot))}
$('#cLista').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const k=+b.closest('.ci-item').dataset.k;
  carro[k].q+=+b.dataset.q;if(carro[k].q<=0)carro.splice(k,1);guarda();actualiza()});
$('#cVaciar').addEventListener('click',()=>{carro=[];guarda();actualiza()});
$('#bolsa').addEventListener('click',()=>{actualiza();carroDlg.showModal();document.body.style.overflow='hidden'});
$('#cerrarC').addEventListener('click',()=>carroDlg.close());
carroDlg.addEventListener('click',e=>{if(e.target===carroDlg)carroDlg.close()});
carroDlg.addEventListener('close',()=>document.body.style.overflow='');
actualiza();

const sel={};
function recomienda(){const r=$('#res');
  if(!sel.v1||!sel.v2){r.textContent='Elige una opción en cada pregunta.';return}
  const i=P.findIndex(x=>x.g===sel.v1&&x.m===sel.v2),x=P[i>=0?i:0];
  r.innerHTML=`<div class="rec" role="button" tabindex="0">${botella(x.t,x.c[0],x.c[1])}<div><span class="eti" style="margin:0 0 6px">Te recomendamos</span><h3 class="wide">${x.n}</h3><p>${x.f} · ${fmt(x.p)}</p></div></div>`;
  const el=r.firstElementChild;el.addEventListener('click',()=>abre(P.indexOf(x)));el.addEventListener('keydown',e=>{if(e.key==='Enter')abre(P.indexOf(x))});tinte=x.tint;setTimeout(()=>tinte=null,1800)}
[['#optP','v1'],['#optM','v2']].forEach(([s,k])=>$(s).querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{
  $(s).querySelectorAll('.opt').forEach(o=>o.classList.remove('on'));b.classList.add('on');sel[k]=b.dataset.v;recomienda()})));

const hora=Number(new Intl.DateTimeFormat('en-US',{hour:'numeric',hour12:false,timeZone:'America/Tijuana'}).format(new Date()))%24;
const abierto=hora>=12&&hora<22;
$('#estado').classList.toggle('abierto',abierto);
$('#estado span').textContent=abierto?'Abierto ahora · hasta las 22:00':'Cerrado · abrimos a las 12:00';
const msg=abierto?'Hola, quiero información sobre sus perfumes':'Hola, quiero información para mañana';
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(msg));

/* ---------- Escena 3D ---------- */
const poses=[ // x, y, escala, giro Y, giro X  (escritorio)
  {x:2.5,y:-.1,s:.92,ry:.55,rx:.06},
  {x:-2.6,y:0,s:1,ry:2.5,rx:.12},
  {x:2.9,y:-.1,s:.82,ry:4.1,rx:.05},
  {x:-2.7,y:-.1,s:.8,ry:5.7,rx:.1},
  {x:0,y:1.3,s:.58,ry:7.3,rx:.2}
];
const posesM=[ // móvil: la botella queda arriba
  {x:0,y:1.15,s:.62,ry:.55,rx:.06},{x:0,y:1.3,s:.6,ry:2.5,rx:.12},{x:0,y:1.5,s:.5,ry:4.1,rx:.05},{x:0,y:1.5,s:.5,ry:5.7,rx:.1},{x:0,y:1.3,s:.46,ry:7.3,rx:.2}
];
const ids=['inicio','notas','coleccion','asesor','contacto'];
let motor3d=false;
(function(){
  const cv=$('#c3d');
  function respaldo(){document.body.classList.add('no3d');$('#fb').innerHTML=botella('rect','#1d3f5c','#06121c')}
  if(!window.THREE){respaldo();return}
  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){respaldo();return}
  motor3d=true;
  const T=THREE;
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,tactil?1.6:2));
  renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const scene=new T.Scene();
  const cam=new T.PerspectiveCamera(30,1,.1,60);cam.position.set(0,0,12.5);

  // Estudio fotográfico para los reflejos
  const est=new T.Scene();est.background=new T.Color(0x8d8d8b);
  const caja=(w,h,x,y,z,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);est.add(m)};
  caja(12,6,0,7,4,7);caja(3,14,-8,0,2,6);caja(3,14,8,0,2,4.5);caja(14,3,0,-6,3,1.4);caja(9,5,0,2,-9,3.5);
  const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(est,.03).texture;pm.dispose();

  // Botella
  const g=new T.Group(),bot=new T.Group();g.add(bot);
  const matCuerpo=new T.MeshPhysicalMaterial({color:0x070707,roughness:.1,metalness:0,clearcoat:1,clearcoatRoughness:.03,reflectivity:.9,envMapIntensity:1.35});
  const cromo=new T.MeshStandardMaterial({color:0xe9e9e9,metalness:1,roughness:.1,envMapIntensity:1.3});
  function rr(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
  const cg=new T.ExtrudeGeometry(rr(2,1.2,.3),{depth:2.6,bevelEnabled:true,bevelThickness:.16,bevelSize:.16,bevelSegments:8,curveSegments:20});
  cg.rotateX(-Math.PI/2);cg.computeBoundingBox();cg.translate(0,-cg.boundingBox.min.y,0);
  const cuerpo=new T.Mesh(cg,matCuerpo);bot.add(cuerpo);
  const hB=cg.boundingBox.max.y-cg.boundingBox.min.y;
  const cuello=new T.Mesh(new T.CylinderGeometry(.34,.4,.4,48),cromo);cuello.position.y=hB+.15;bot.add(cuello);
  const pts=[[0,0],[.58,0],[.6,.05],[.6,.8],[.55,.93],[.4,1],[0,1.02]].map(p=>new T.Vector2(p[0],p[1]));
  const tapa=new T.Mesh(new T.LatheGeometry(pts,64),cromo);tapa.position.y=hB+.3;bot.add(tapa);
  const pl=new T.ExtrudeGeometry(rr(1,.46,.08),{depth:.02,bevelEnabled:false});
  const placa=new T.Mesh(pl,cromo);placa.position.set(0,hB*.42,.76);bot.add(placa);
  const alto=hB+.3+1.02;bot.position.y=-alto/2;

  // Creed Aventus: botella 3D con la foto real en las caras (sustituye a la botella genérica)
  (function(){
    const im=new Image();
    im.onload=()=>{
      const tex=new T.Texture(im);tex.encoding=T.sRGBEncoding;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true;
      const C=318,YB=1035,S=alto/1005,TW=640,TH=1080;
      const matCara=new T.MeshStandardMaterial({color:0x000000,emissive:0xffffff,emissiveMap:tex,roughness:.12,metalness:0,envMapIntensity:.5,toneMapped:false});
      const matVidrio=new T.MeshPhysicalMaterial({color:0xdfe7ea,roughness:.04,metalness:0,transparent:true,opacity:.6,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.4});
      function forma(pts){const sh=new T.Shape();pts.forEach((p,i)=>{const x=(p[0]-C)*S,y=(YB-p[1])*S;i?sh.lineTo(x,y):sh.moveTo(x,y)});sh.closePath();return sh}
      function sim(h){const L=h.map(p=>[C-p[1],p[0]]),R=h.slice().reverse().map(p=>[C+p[1],p[0]]);return L.concat(R)}
      function pieza(pts,depth,mats){
        const gg=new T.ExtrudeGeometry(forma(pts),{depth:depth,bevelEnabled:true,bevelThickness:.05,bevelSize:.035,bevelSegments:5,curveSegments:12});
        gg.translate(0,0,-depth/2);
        const pos=gg.attributes.position,uv=gg.attributes.uv;
        for(let i=0;i<pos.count;i++){let u=(pos.getX(i)/S+C)/TW;const v=1-(YB-pos.getY(i)/S)/TH;if(pos.getZ(i)<0)u=1-u;uv.setXY(i,u,v)}
        uv.needsUpdate=true;return new T.Mesh(gg,mats)}
      // perfil [y, mitad del ancho] del cuerpo de vidrio y de la tapa
      const cuerpoAv=sim([[286,88],[345,80],[372,100],[398,140],[420,195],[438,240],[452,257],[470,260],[960,260],[985,263],[1004,276],[1022,278],[1033,262],[1035,230]]);
      const tapaAv=sim([[286,84],[200,98],[110,106],[76,107],[56,100],[42,86],[32,70],[29,52]]);
      const av=new T.Group();
      av.add(pieza(cuerpoAv,1.25,[matCara,matVidrio]));
      av.add(pieza(tapaAv,.95,[matCara,matCuerpo]));
      [cuerpo,cuello,tapa,placa].forEach(m=>m.visible=false);
      bot.add(av);
    };
    im.src='aventus.jpg';
  })();


  // Aro y sombra de contacto (no giran con la botella)
  const piso=new T.Group();
  const aro=new T.Mesh(new T.TorusGeometry(1.95,.035,20,160),cromo);aro.rotation.x=Math.PI/2;piso.add(aro);
  const cs=document.createElement('canvas');cs.width=cs.height=256;const cx=cs.getContext('2d');
  const gr=cx.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.5,'rgba(0,0,0,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.fillRect(0,0,256,256);
  const sombra=new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshBasicMaterial({map:new T.CanvasTexture(cs),transparent:true,depthWrite:false}));sombra.rotation.x=-Math.PI/2;sombra.position.y=-.02;piso.add(sombra);
  scene.add(g,piso);

  // Luces
  const luz=new T.DirectionalLight(0xffffff,1.1);luz.position.set(4,7,6);scene.add(luz);
  const borde=new T.PointLight(0xffffff,0,30);borde.position.set(-5,2,-3);scene.add(borde);

  let W=0,H=0,tops=[],vis=true,run=false,t0=0;
  const cur={x:0,y:0,s:.001,ry:0,rx:0};let px=0,py=0,idle=0,sy=scrollY;
  function medir(){tops=ids.map(i=>document.getElementById(i).offsetTop)}
  function tam(){W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();medir()}
  addEventListener('resize',tam);tam();document.fonts&&document.fonts.ready.then(medir);addEventListener('load',medir);
  addEventListener('scroll',()=>{sy=scrollY;despierta()},{passive:true});
  if(!tactil)addEventListener('pointermove',e=>{px=e.clientX/W-.5;py=e.clientY/H-.5;despierta()},{passive:true});
  const lerp=(a,b,t)=>a+(b-a)*t,suave=t=>t*t*(3-2*t);
  function objetivo(){
    const set=W/H<.85?posesM:poses,y=sy+H*.5;
    let i=0;for(let k=0;k<tops.length-1;k++)if(y>=tops[k])i=k;
    const a=tops[i],b=tops[i+1]||a+H;let f=Math.min(1,Math.max(0,(y-a)/(b-a)));f=suave(Math.min(1,Math.max(0,(f-.22)/.56)));
    const A=set[i],B=set[Math.min(i+1,set.length-1)];
    return{x:lerp(A.x,B.x,f),y:lerp(A.y,B.y,f),s:lerp(A.s,B.s,f),ry:lerp(A.ry,B.ry,f),rx:lerp(A.rx,B.rx,f)};
  }
  const color=new T.Color(0x070707),rim=new T.Color(0xffffff);
  function frame(t){
    if(!vis||document.hidden){run=false;return}
    const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;
    if(!reducido)idle+=dt*.22;
    const o=objetivo(),k=reducido?1:1-Math.pow(.0009,dt); // amortiguación independiente del fps
    cur.x=lerp(cur.x,o.x,k);cur.y=lerp(cur.y,o.y,k);cur.s=lerp(cur.s,o.s,k);cur.ry=lerp(cur.ry,o.ry,k);cur.rx=lerp(cur.rx,o.rx,k);
    g.position.set(cur.x,cur.y,0);g.scale.setScalar(cur.s);
    bot.rotation.y=cur.ry+idle+px*.5;bot.rotation.x=cur.rx+py*.18;
    piso.position.set(cur.x,cur.y-alto/2*cur.s-.02,0);piso.scale.setScalar(cur.s);
    color.lerp(new T.Color(tinte!==null?tinte:0x070707),Math.min(1,dt*5));matCuerpo.color.copy(color);
    rim.lerp(new T.Color(tinte!==null?0xffffff:0x000000),Math.min(1,dt*5));borde.intensity=tinte!==null?lerp(borde.intensity,6,Math.min(1,dt*5)):lerp(borde.intensity,0,Math.min(1,dt*5));
    renderer.render(scene,cam);
    if(!cv.classList.contains('on'))cv.classList.add('on');
    requestAnimationFrame(frame);
  }
  function despierta(){if(!run&&vis&&!document.hidden){run=true;t0=performance.now();requestAnimationFrame(frame)}}
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;despierta()}).observe(cv);
  document.addEventListener('visibilitychange',despierta);
  despierta();
})();

/* ---------- Scroll: header, revelado y notas ---------- */
const cab=$('#cab');let ult=scrollY;
addEventListener('scroll',()=>{const y=scrollY;cab.classList.toggle('fija',y>30);
  const baja=y>ult&&y>500&&!dlg.open;if(baja!==cab.classList.contains('oculta'))cab.classList.toggle('oculta',baja);ult=y},{passive:true});
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.rv').forEach((el,i)=>{el.style.setProperty('--d',(i%3)*80+'ms');io.observe(el)});
  const ip=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-40% 0px -40% 0px'});
  document.querySelectorAll('.paso').forEach(p=>ip.observe(p));
}else{document.querySelectorAll('.rv').forEach(el=>el.classList.add('v'));document.querySelectorAll('.paso').forEach(p=>p.classList.add('on'))}

/* Confío · parte actualizable. Sin nombres ni marcas personales: este archivo es público. */
window.CONFIO_V = 6;
(function () {
const DIAS = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'], DIASL = ['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const TIPOS = {A:['Gym A','Salto y sprint'],B:['Gym B','Balón y un poco de salto'],R:['Rodaje','Suave, sin agobios'],P1:['Pista 1','Academia'],P2:['Pista 2','Academia']};
const FASES = [['2027-01-18','Base y técnica',3,10,'Que te sobren 3 repeticiones'],['2027-02-22','Fuerza',4,6,'Que te sobren 2 repeticiones'],['2027-03-22','Potencia',4,4,'Pesado y subiendo rápido'],['2999-01-01','Descarga y test',2,3,'Ligero. Toca medir marcas']];
/* ejercicio: s = series x reps ('F' = según fase), v = [nombre, cómo]; el último de h es para casa */
const EX = {
A:[
 {id:'sprint',s:'8 x 8 s',rest:60,why:'Arranque del 60',v:[['Sprint en bici','8 segundos a tope, 50 suaves. No necesita espacio.'],['Skipping rápido en el sitio','Rodillas arriba, pies muy rápidos.'],['Salidas cortas de 10 m','Solo si hay un pasillo libre y seguro.'],['Escaladores a tope','Manos en un banco, rodillas rápidas.']],h:['Skipping rápido en el sitio','8 segundos a tope, 50 de descanso.']},
 {id:'shor',s:'5 x 3',rest:90,why:'Es la prueba de salto',v:[['Salto horizontal a pies juntos','Brazos atrás y lánzalos al saltar. Cae estable.'],['Salto vertical con brazos','Si no hay sitio para avanzar.'],['Salto desde sentada en banco','Te levantas y saltas. Muy buena para arrancar.']],h:['Salto horizontal en el salón','Sobre suelo que no resbale.']},
 {id:'cajon',s:'4 x 4',rest:90,why:'Potencia de piernas',v:[['Salto al cajón','Cae suave y baja andando.'],['Salto a un step alto','Si no hay cajón. Que no se mueva.'],['Sentadilla con salto','Sin peso, amortiguando.']],h:['Sentadilla con salto','Amortigua al caer.']},
 {id:'sent',s:'F',rest:120,kg:1,why:'Fuerza para saltar y salir',v:[['Sentadilla en multipower','Profunda y controlada, sube con fuerza.'],['Sentadilla goblet','Con una mancuerna al pecho.'],['Prensa de piernas','Baja lento, empuja rápido.'],['Sentadilla con barra','Si el rack está libre y te sientes segura.']],h:['Sentadilla con mochila cargada','Baja en 3 segundos, sube rápido.']},
 {id:'rdl',s:'3 x 8',rest:90,kg:1,why:'Protege el isquio al esprintar',v:[['Peso muerto rumano con mancuernas','Espalda recta, cadera atrás.'],['Curl femoral en máquina','Sube rápido, baja lento.'],['Peso muerto rumano con barra','Barra pegada a las piernas.']],h:['Puente a una pierna','Aprieta el glúteo arriba.']},
 {id:'bulg',s:'3 x 8',rest:75,kg:1,why:'Cada pierna por separado',v:[['Zancada búlgara','Pie de atrás en un banco. Por pierna.'],['Zancadas caminando','Si no hay banco libre.'],['Subidas al banco','Empuja con la pierna de arriba.']],h:['Zancadas en el sitio','Por pierna, lentas al bajar.']},
 {id:'gem',s:'3 x 12',rest:45,kg:1,why:'Tobillo reactivo y espinillas sanas',v:[['Gemelo de pie','Arriba rápido, abajo lento.'],['Gemelo en prensa','Recorrido completo.'],['Gemelo a una pierna en escalón','Sin peso.']],h:['Gemelo a una pierna en escalón','Arriba rápido, abajo lento.']},
 {id:'plan',s:'3 x 40 s',rest:45,why:'Zona media firme',v:[['Plancha','Cuerpo recto.'],['Bicho muerto','Lumbar pegada al suelo.']],h:['Plancha','Cuerpo recto.']}
],
B:[
 {id:'bal',s:'6 x 4',rest:90,why:'Es la prueba de balón',v:[['Balón por encima de la cabeza contra pared','Solo en pared firme y sin nadie cerca. Piernas, cadera y brazos.'],['Balón de rodillas hacia una colchoneta','Ocupa muy poco. Lanza hacia delante y arriba.'],['Lanzar y recoger con compañera o compañero','En una esquina libre, a corta distancia.'],['Pullover con mancuerna, subida rápida','Sin lanzar. Peso ligero, baja controlado.'],['Jalón de brazos rectos en polea','Tira rápido hacia abajo, vuelve lento.']],h:['Lanzar el balón hacia la cama o un sofá','Misma técnica, 6 series de 4.']},
 {id:'sal2',s:'3 x 3',rest:75,why:'Un poco más de salto',v:[['Salto horizontal a pies juntos','Calidad, no cansancio.'],['Salto vertical con brazos','Si no hay sitio.']],h:['Salto vertical con brazos','Cae suave.']},
 {id:'press',s:'F',rest:120,kg:1,why:'Empuje para el balón',v:[['Press militar con impulso de piernas','Flexiona un poco y empuja con todo.'],['Press de hombro con mancuernas','Sentada, sube rápido.'],['Press de hombro en máquina','Sube rápido, baja lento.'],['Press con un disco','De pie, del pecho arriba.']],h:['Press con mochila','Del pecho arriba, con impulso.']},
 {id:'golpe',s:'3 x 10',rest:60,why:'Fuerza del gesto de lanzar',v:[['Jalón de brazos rectos en polea','Rápido al bajar.'],['Tirón de goma desde arriba','Goma enganchada en alto.'],['Balón contra el suelo','Solo si el balón apenas bota y te dejan.']],h:['Tirón de goma o toalla desde una puerta','Puerta bien cerrada.']},
 {id:'jal',s:'3 x 10',rest:75,kg:1,why:'Espalda para lanzar sin lesionarte',v:[['Jalón al pecho','Codos abajo y atrás.'],['Remo en polea','Pecho fuera.'],['Remo con mancuerna','Apoyada en un banco.']],h:['Remo con mochila','Espalda recta.']},
 {id:'pecho',s:'3 x 10',rest:75,kg:1,why:'Empuje del tren superior',v:[['Press de pecho con mancuernas','Controlado.'],['Press en máquina','Sin bloquear codos.'],['Flexiones','Manos elevadas si cuesta.']],h:['Flexiones','Manos elevadas si cuesta.']},
 {id:'hip',s:'F',rest:90,kg:1,why:'Cadera: sprint y salto',v:[['Hip thrust','Aprieta el glúteo arriba.'],['Puente de glúteo con disco','En el suelo.'],['Patada de glúteo en polea','3 x 10 por pierna.']],h:['Puente de glúteo a una pierna','Arriba 2 segundos.']},
 {id:'pall',s:'3 x 10',rest:45,why:'Transmitir la fuerza',v:[['Press Pallof','Polea o goma, no dejes que te gire.'],['Plancha lateral','30 segundos por lado.'],['Bicho muerto','Lumbar pegada.']],h:['Plancha lateral','30 segundos por lado.']}
]};
const ANIMO = ['Cada sesión cuenta, también las que dan pereza.','No hace falta que salga perfecto. Hace falta que salga.','Hoy sumas algo que el día del examen ya será tuyo.','Constancia gana a ganas.','Confío en ti.'];
const PRUEBAS = {m800:{n:'800 m',u:'',cinco:210,paso:-11},s60:{n:'60 m',u:' s',cinco:10.40,paso:-0.42},balon:{n:'Balón 3 kg',u:' m',cinco:5.5,paso:1},salto:{n:'Salto',u:' m',cinco:1.85,paso:0.20}};

const KEY='confio_data';
const base={weeks:{},log:{},sets:{},kg:{},choice:{},hidden:{},custom:{A:[],B:[]},tests:[],rod:{},horas:[],qz:[],semT:{},resta:0};
let D=base; try{D=Object.assign({},base,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(!D.tests.length && window.CONFIO_SEED && !D.seeded){D.tests.push({d:iso(new Date()),p:'m800',v:CONFIO_SEED.m800});D.seeded=1}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){} avisos()}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function parse(s){const a=s.split('-');return new Date(+a[0],a[1]-1,+a[2],12)}
function add(s,n){const d=parse(s);d.setDate(d.getDate()+n);return iso(d)}
const hoy=()=>iso(new Date()), dow=s=>(parse(s).getDay()+6)%7, lunes=s=>add(s,-dow(s));
const corto=s=>{const d=parse(s);return d.getDate()+'/'+(d.getMonth()+1)};
const fase=()=>FASES.find(f=>hoy()<f[0]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=id=>document.getElementById(id);
const sesiones=()=>{const r=[];for(const w in D.weeks)for(const t in D.weeks[w]){const i=D.weeks[w][t];if(i!=null)r.push({w,t,d:add(w,i),l:D.log[w+'|'+t]})}return r.sort((a,b)=>a.d<b.d?-1:1)};
function racha(){let n=0;const s=sesiones().filter(x=>x.d<hoy()||x.l).reverse();for(const x of s){if(x.l&&x.l.ok)n++;else if(x.l||x.t[0]!=='P')break}return n}

/* ---------- pantallas ---------- */
let zona='gym', rtipo='S', tab='hoy', ses=null, modo='', semana=lunes(hoy());
const escudo=(z)=>`<svg width="${z}" height="${z*1.15}" viewBox="0 0 100 115" aria-hidden="true"><path d="M8 12 Q50 -4 92 12 L90 62 Q84 96 50 112 Q16 96 10 62Z" fill="#14387f" stroke="#f2c14e" stroke-width="5"/><g fill="#fff">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${18+i*8}" y="${i%2?33:25}" width="8" height="8"/>`).join('')}</g><path d="M50 90 C20 70 27 50 40 52 C46 53 50 59 50 59 C50 59 54 53 60 52 C73 50 80 70 50 90Z" fill="#e5484d"/><circle cx="50" cy="15" r="4" fill="#f2c14e"/><circle cx="34" cy="17" r="3" fill="#f2c14e"/><circle cx="66" cy="17" r="3" fill="#f2c14e"/></svg>`;
function css(){const s=document.createElement('style');s.textContent=`
:root{--bg:#0b1630;--c:#14244a;--t:#eef3ff;--m:#9fb0d6;--a:#f2c14e;--ok:#3ecf8e;--no:#e5484d}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--t);font:16px/1.45 system-ui,sans-serif;padding-bottom:84px}
.wm{position:fixed;right:-60px;top:80px;opacity:.07;pointer-events:none;z-index:0}.wm svg{width:300px;height:345px}
header{display:flex;gap:10px;align-items:center;padding:calc(14px + env(safe-area-inset-top)) 16px 10px;border-bottom:8px solid transparent;border-image:repeating-linear-gradient(90deg,#f2c14e 0 12px,#14387f 12px 24px) 8}
h1{font-size:22px;margin:0;flex:1}h2{font-size:18px;margin:18px 0 8px}main{padding:8px 14px;position:relative;z-index:1}
.card{background:var(--c);border-radius:16px;padding:14px;margin:10px 0}.m{color:var(--m);font-size:14px}.a{color:var(--a)}
button,select,input,textarea{font:inherit;border:0;border-radius:12px;padding:10px 12px;background:#24396b;color:var(--t)}
input,textarea{width:100%;background:#0e1c3d;border:1px solid #2d4479}
button.p{background:var(--a);color:#1b1400;font-weight:700}button.g{background:var(--ok);color:#04210f;font-weight:700}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}.row>.f{flex:1}
.chip{padding:6px 0;flex:1;min-width:38px;text-align:center;font-size:13px}.chip.on{background:var(--a);color:#1b1400;font-weight:700}
.set{width:44px;height:44px;border-radius:50%;padding:0}.set.on{background:var(--ok);color:#04210f}
nav{position:fixed;bottom:0;left:0;right:0;display:flex;background:#08112a;padding:6px 4px calc(6px + env(safe-area-inset-bottom));z-index:3}
nav button{flex:1;background:none;font-size:12px;color:var(--m);padding:6px 0}nav button.on{color:var(--a);font-weight:700}
#sheet{position:fixed;inset:0;background:#000a;display:none;align-items:flex-end;z-index:5}#sheet>div{background:var(--c);width:100%;max-height:85vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px}
#sheet button.full{width:100%;margin-top:8px;text-align:left}
#timer{position:fixed;bottom:80px;left:14px;right:14px;background:var(--a);color:#1b1400;border-radius:14px;padding:12px;text-align:center;font-weight:700;display:none;z-index:4}
#sheet{z-index:10}#reto{position:fixed;inset:0;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:28px;text-align:center;z-index:8}#reto h2{font-size:32px;margin:0}#reto button{width:100%;max-width:320px;font-size:22px;padding:16px}
.tema{display:block;width:100%;text-align:left;margin:6px 0;background:var(--c)}.card .tema{background:#24396b}
body.est,#reto.est{--bg:#17102e;--c:#2a1f4d;--a:#c9a7ff}body.est button:not(.p):not(.g):not(.on),body.est select{background:#3d2e6b}body.est input{background:#1f1640;border-color:#4b3a80}body.est nav{background:#110b24}body.est nav button{background:none!important}body.est header{border-image:linear-gradient(90deg,#c9a7ff,#5b3fd6) 8}body.est .wm{display:none}
.cifra{text-align:center;margin:0}.cifra b{display:block;font-size:32px}.barra{height:6px;background:#0006;border-radius:3px;margin:5px 0;overflow:hidden}.barra i{display:block;height:100%}
#splash{position:fixed;inset:0;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:9;transition:opacity .4s}`;document.head.appendChild(s)}

const ELIGE='<h2>¿Qué toca ahora?</h2><button class="g" data-a="ir" data-x="gym">🏃‍♀️ Gimnasio</button><button class="p" data-a="ir" data-x="est">📚 Estudio</button>';
function entra(z){zona=z;tab=z==='est'?'estudio':'hoy';render();scrollTo(0,0);let R=el('reto');if(!R){R=document.createElement('div');R.id='reto';document.body.appendChild(R)}
 R.className=z==='est'?'est':'';R.innerHTML='<div style="font-size:76px">'+(z==='est'?'📚':'🏋️‍♀️')+'</div><h2>'+(z==='est'?'Hora de estudiar':'A entrenar')+'</h2><div class="m">'+(z==='est'?'Un tema más cerca de la plaza.':'Cada serie te acerca a las físicas.')+'</div>';setTimeout(()=>R.remove(),1500)}
function sheet(h){el('sheet').innerHTML='<div>'+h+'<button class="full" data-a="close">Cerrar</button></div>';el('sheet').style.display='flex'}
const cierra=()=>el('sheet').style.display='none';
function render(){
 document.body.classList.toggle('est',zona==='est');el('titulo').textContent=zona==='est'?'Confío · Estudio':'Confío · Gym';
 el('app').innerHTML=(tab==='ses'?vSesion():{hoy:vHoy,semana:vSemana,estudio:vEstudio,temas:vTemas,eprog:vEProg,progreso:vProgreso,mas:vMas}[tab]());
 el('nav').innerHTML=(zona==='est'?[['estudio','📚 Inicio'],['temas','🗂️ Temas'],['eprog','📈 Progreso'],['mas','⚙️ Más']]:[['hoy','🛡️ Hoy'],['semana','📅 Semana'],['progreso','📈 Progreso'],['mas','⚙️ Más']]).map(x=>`<button data-a="tab" data-x="${x[0]}" class="${tab===x[0]?'on':''}">${x[1]}</button>`).join('');
}
function tarjeta(x){const t=TIPOS[x.t],h=x.l;return `<div class="card"><b>${t[0]}</b> <span class="m">· ${t[1]} · ${DIASL[dow(x.d)]} ${corto(x.d)}</span>
 ${h?`<div class="${h.ok?'':'m'}">${h.ok?'✅ Hecho':'⏭️ Saltado'} <button data-a="undo" data-w="${x.w}" data-t="${x.t}">Deshacer</button></div>`:
 `<div class="row">${x.t[0]==='P'?`<button class="g f" data-a="done" data-w="${x.w}" data-t="${x.t}">Hecho</button>`:`<button class="p f" data-a="open" data-w="${x.w}" data-t="${x.t}">Empezar</button>`}<button data-a="nopuedo" data-w="${x.w}" data-t="${x.t}">Hoy no puedo / no quiero</button></div>`}</div>`}
function vHoy(){
 const all=sesiones(), h=hoy(), f=fase();
 const falta=all.filter(x=>x.t[0]!=='P'&&!x.l&&x.d<h&&x.d>=add(h,-7)).pop(), ahora=all.filter(x=>x.d===h), prox=all.find(x=>!x.l&&x.d>h);
 let o=`<div class="card"><div class="a"><b>🔥 ${racha()} seguidas</b></div><div>${ANIMO[parse(h).getDate()%ANIMO.length]}</div><div class="m">Fase: ${f[1]} · fuerza ${f[2]} x ${f[3]} · ${f[4]}</div></div>`;
 if(falta)o+=`<div class="card" style="border:2px solid var(--no)"><b>Oye, quedó pendiente ${TIPOS[falta.t][0]} del ${DIASL[dow(falta.d)]}. ¿Todo bien?</b><div class="m">Si la mueves, no pierdes la racha.</div><div class="row"><button class="g" data-a="done" data-w="${falta.w}" data-t="${falta.t}">Sí la hice</button><button data-a="mover" data-w="${falta.w}" data-t="${falta.t}">Moverla</button><button data-a="skip" data-w="${falta.w}" data-t="${falta.t}">No pude</button></div></div>`;
 if(!D.weeks[lunes(h)])o+=`<div class="card"><b>Organiza tu semana</b><div class="m">Elige los días según tu trabajo y tu estudio.</div><div class="row"><button class="p f" data-a="tab" data-x="semana">Elegir días</button></div></div>`;
 else o+='<h2>Hoy</h2>'+(ahora.length?ahora.map(tarjeta).join(''):`<div class="card">Hoy no tienes nada puesto. Descansar también entrena.${prox?`<div class="m">Siguiente: ${TIPOS[prox.t][0]}, ${DIASL[dow(prox.d)]} ${corto(prox.d)}</div>`:''}</div>`);
 o+='<h2>Entrenar ahora</h2><div class="row">'+['A','B','R'].map(t=>`<button class="f" data-a="libre" data-t="${t}">${TIPOS[t][0]}</button>`).join('')+'</div>';
 return o;
}
function vSemana(){
 const w=D.weeks[semana]||{};
 let o=`<div class="row"><button data-a="sem" data-x="-7">‹</button><b class="f" style="text-align:center">Semana del ${corto(semana)} al ${corto(add(semana,6))}</b><button data-a="sem" data-x="7">›</button></div>`;
 for(const t in TIPOS){o+=`<div class="card"><b>${TIPOS[t][0]}</b> <span class="m">${TIPOS[t][1]}</span><div class="row" style="gap:4px">${DIAS.map((d,i)=>`<button class="chip ${w[t]===i?'on':''}" data-a="dia" data-t="${t}" data-i="${i}">${d}</button>`).join('')}</div></div>`}
 const aviso=['P1','P2'].some(p=>w.A!=null&&w[p]!=null&&w[p]-w.A===1);
 if(aviso)o+='<div class="card a">Ojo: tienes Gym A (piernas) justo el día antes de pista. Si puedes, cámbialo.</div>';
 o+=`<div class="row"><button class="f" data-a="copiar">Copiar la semana anterior</button></div><p class="m">Toca un día marcado para quitarlo.</p>`;
 return o;
}
function lista(t){return EX[t].concat(D.custom[t]||[]).filter(e=>!D.hidden[e.id])}
function series(e){const f=fase();return e.s==='F'?f[2]+' x '+f[3]:e.s}
function variante(e){if(modo==='casa'&&e.h)return e.h;return e.v[(D.choice[e.id]||0)%e.v.length]}
function vSesion(){
 const t=ses.t, f=fase();
 let o=`<div class="row"><button data-a="tab" data-x="hoy">‹ Volver</button><b class="f">${TIPOS[t][0]} · ${modo==='expres'?'versión exprés':modo==='casa'?'en casa':t==='R'?(rtipo==='F'?'Fartlek':'Suave'):TIPOS[t][1]}</b></div>`;
 if(t==='R')return o+vRodaje();
 o+=`<div class="card m">Calienta 8 minutos: trote o bici suave, movilidad de cadera y tobillo, skipping y 2 aceleraciones.</div>`;
 let l=lista(t); if(modo==='expres')l=l.slice(0,4);
 const hechas=D.sets[ses.key]||{};
 for(const e of l){const v=variante(e), n=modo==='expres'?2:(parseInt(series(e))||3), k=(D.kg[e.id]||[]).slice(-1)[0];
  o+=`<div class="card"><b>${esc(v[0])}</b><div class="a">${modo==='expres'?'2 series':series(e)}${e.s==='F'?' · '+f[4]:''}</div><div class="m">${esc(v[1])}${e.why?' · '+e.why:''}</div>
  <div class="row">${Array.from({length:n},(_,i)=>`<button class="set ${i<(hechas[e.id]||0)?'on':''}" data-a="set" data-id="${e.id}" data-i="${i}" data-r="${e.rest||60}">${i+1}</button>`).join('')}</div>
  ${e.kg?`<div class="row"><input class="f" style="width:auto" id="kg_${e.id}" inputmode="decimal" placeholder="${k?'Última vez: '+k.kg+' kg':'Peso en kg'}"><button data-a="kg" data-id="${e.id}">Apuntar</button></div>`:''}
  <div class="row">${e.v.length>1&&modo!=='casa'?`<button class="f" data-a="otra" data-id="${e.id}">🔁 Está ocupado / dame otra</button>`:''}<button data-a="quitar" data-id="${e.id}">Quitar</button></div></div>`}
 o+=`<div class="row"><button class="f" data-a="nuevo">+ Añadir ejercicio</button><button class="f" data-a="quitados">Recuperar quitados</button></div><div class="row"><button class="g f" data-a="fin">Sesión terminada</button></div>`;
 return o;
}
const rods=()=>Object.keys(D.rod).sort().map(d=>Object.assign({d},typeof D.rod[d]==='object'?D.rod[d]:{min:D.rod[d]}));
const num=v=>String(Math.round(v*100)/100).replace('.',',');
const ritmo=r=>{const s=Math.round(r.min*60/r.km);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' min/km'};
function vRodaje(){
 const min=modo==='expres'?15:hoy()<'2027-01-11'?20:hoy()<'2027-02-01'?25:30, reps=modo==='expres'?5:hoy()<'2027-02-01'?6:8, far=rtipo==='F';
 return `<div class="row"><button class="f ${far?'':'p'}" data-a="rtipo" data-x="S">Suave</button><button class="f ${far?'p':''}" data-a="rtipo" data-x="F">Fartlek</button></div>
 <div class="card">${far?`<b>Fartlek</b><div>5 minutos suaves<br>${reps} veces: 1 minuto alegre + 1 minuto y medio suave<br>5 minutos suaves</div><div class="m">Alegre es ir rápido sin esprintar. Como mucho una semana sí y otra no, y nunca pegado a un día de pista.</div>`:`<b>${min} minutos suaves</b><div>Ritmo en el que puedas hablar. Vale pista, calle o cinta.</div>`}</div>
 <div class="card"><label>Kilómetros<input id="rkm" inputmode="decimal" placeholder="ej. 3,5"></label><label>Minutos<input id="rmin" inputmode="numeric" value="${far?Math.round(10+reps*2.5):min}"></label><label>¿Cómo ha ido?<select id="rsens" style="width:100%"><option>Fácil</option><option selected>Bien</option><option>Duro</option></select></label><div class="row"><button class="g f" data-a="fin">Terminado</button></div></div>`;
}
function valora(r){
 if(!r.km)return 'Minutos apuntados. La próxima vez pon también los kilómetros.';
 const prev=rods().filter(x=>x.d<r.d&&x.km&&x.tipo===r.tipo).pop();
 let t=num(r.km)+' km a '+ritmo(r)+'. ';
 if(prev){const dk=r.km-prev.km;t+=dk>0.05?'Has hecho '+num(dk)+' km más que la última vez. ':dk<-0.05?'Hoy '+num(-dk)+' km menos que la última vez, no pasa nada. ':'Misma distancia que la última vez. ';
  const ds=prev.min*60/prev.km-r.min*60/r.km;if(Math.abs(ds)>=5)t+='Vas '+Math.round(Math.abs(ds))+' s por km '+(ds>0?'más rápida. ':'más lenta. ')}
 else t+='Primera referencia guardada. ';
 return t+(r.sens==='Duro'?(r.tipo==='S'?'Si el suave se hace duro, la próxima ve más despacio.':'Buen esfuerzo. Descansa bien.'):r.sens==='Fácil'?'Te ha sobrado aire, muy buena señal.':'Buen trabajo.');
}
const fmt=(p,v)=>p==='m800'?Math.floor(v/60)+':'+String(Math.round(v%60)).padStart(2,'0'):String(v).replace('.',',')+PRUEBAS[p].u;
function nota(p,v){const q=PRUEBAS[p],n=5+(v-q.cinco)/q.paso;return n<4.995?'aún no llega al 5':'nota '+Math.min(10,n).toFixed(1).replace('.',',')}
function grafica(a,menos){if(a.length<2)return'';const v=a.map(x=>x.v),mi=Math.min(...v),ma=Math.max(...v)||1;const pts=v.map((y,i)=>{let r=ma===mi?.5:(y-mi)/(ma-mi);if(menos)r=1-r;return (8+i*284/(v.length-1))+','+(52-r*44)}).join(' ');return `<svg viewBox="0 0 300 60" width="100%"><polyline points="${pts}" fill="none" stroke="#f2c14e" stroke-width="3"/></svg>`}
function vProgreso(){
 const ok=sesiones().filter(x=>x.l&&x.l.ok).length;
 let o=`<div class="card"><b>${ok}</b> sesiones hechas · <b>${racha()}</b> seguidas</div><h2>Mis marcas</h2>`;
 for(const p in PRUEBAS){const a=D.tests.filter(x=>x.p===p).sort((a,b)=>a.d<b.d?-1:1),u=a[a.length-1],q=PRUEBAS[p];
  o+=`<div class="card"><b>${q.n}</b> ${u?`<span class="a">${fmt(p,u.v)} · ${nota(p,u.v)}</span>`:'<span class="m">sin marca todavía</span>'}<div class="m">El 5: ${fmt(p,q.cinco)} · El 7: ${fmt(p,+(q.cinco+2*q.paso).toFixed(2))}</div>${grafica(a,q.paso<0)}
  <div class="row"><input class="f" style="width:auto" id="t_${p}" placeholder="${p==='m800'?'ej. 3:25':'nueva marca'}"><button data-a="test" data-p="${p}">Guardar</button>${u?`<button data-a="borratest" data-p="${p}">Borrar última</button>`:''}</div></div>`}
 const R=rods(), sem=R.filter(r=>lunes(r.d)===lunes(hoy())).reduce((n,r)=>n+(r.km||0),0);
 o+=`<h2>Mis rodajes</h2><div class="card"><b>${num(sem)} km</b> esta semana · ${num(R.reduce((n,r)=>n+(r.km||0),0))} km en total${grafica(R.filter(r=>r.km).map(r=>({v:r.km})))}${R.slice(-6).reverse().map(r=>`<div class="m">${corto(r.d)} · ${r.tipo==='F'?'Fartlek':'Suave'} · ${r.km?num(r.km)+' km · '+ritmo(r)+' · ':''}${r.min} min</div>`).join('')||'<div class="m">Todavía ninguno.</div>'}</div>`;
 const kgs=Object.keys(D.kg).filter(i=>D.kg[i].length);
 if(kgs.length){o+='<h2>Mis pesos</h2>';for(const id of kgs){const e=EX.A.concat(EX.B,D.custom.A,D.custom.B).find(x=>x.id===id),a=D.kg[id];o+=`<div class="card"><b>${esc(e?(e.v[0][0]):id)}</b> <span class="a">${a[a.length-1].kg} kg</span>${grafica(a.map(x=>({v:x.kg})))}</div>`}}
 return o;
}
function vMas(){return `<div class="card"><b>Mi rutina en PDF</b><div class="m">Siempre con la última versión.</div><div class="row"><button class="p f" data-a="pdf">Descargar PDF</button></div></div>
<div class="card"><b>Actualizaciones</b><div class="m">Versión ${window.CONFIO_V}</div><div class="row"><button class="f" data-a="upd">Buscar actualización</button></div></div>
<div class="card"><b>Copia de seguridad</b><div class="m">Las actualizaciones no borran nada. Guarda una copia por si cambias de móvil.</div><div class="row"><button class="f" data-a="copia">Guardar copia</button><button class="f" data-a="restaurar">Restaurar</button></div></div>`}


/* ---------- estudio ---------- */
const TEMAS=['Constitución (I): estructura y principios','Constitución (II): derechos y garantías','Constitución (III): Corona, Cortes y territorio','Derecho, legalidad y potestad reglamentaria','Comunidad de Madrid y su Estatuto','Administración Local y organización municipal','Reglamento Orgánico del Gobierno municipal','Reglamento de Policía Municipal (1995)','LO 4/2010: régimen disciplinario','Ley 1/2018 de coordinación de Policías Locales','Reglamento Marco (I)','Reglamento Marco (II): formación','Ordenanza del Taxi','Ordenanza de Medio Ambiente Urbano','Ordenanzas de limpieza y salubridad','Ordenanza de Movilidad Sostenible','Ordenanza de contaminación acústica y térmica','Ordenanza de venta ambulante','Espectáculos y actividades recreativas','Tribunales y procedimientos penales','Código Penal (I): garantías e infracción penal','Código Penal (II): penas y extinción','Código Penal (III): homicidio, lesiones, libertad','Código Penal (IV): libertad sexual y patrimonio','Código Penal (V): salud pública','Código Penal (VI): seguridad vial','Código Penal (VII): Administración','Circulación y organismos de tráfico','Señalización y control del tráfico','Denuncias, sanciones e inmovilización','Accidentes de tráfico','Alcoholemia y drogas','Modelo policial y Policías Locales','LO 4/2015 de seguridad ciudadana','LO 4/2000 de extranjería','Ley 5/2002 de drogodependencias','Violencia de género y orden de protección','LO 3/2007 de igualdad','Ley 4/2023: personas trans y LGTBI','Ley 31/1995 de prevención de riesgos'];
const media=a=>a.length?a.reduce((n,q)=>n+notaQ(q),0)/a.length:null;
function notaQ(q){return q.nota!=null?q.nota:Math.max(0,q.ok*10/q.n)}
const dec=v=>v.toFixed(1).replace('.',',');
const horasDe=a=>num(a.reduce((n,x)=>n+x.h,0));
const ultimoEstudio=()=>D.horas.concat(D.qz).map(x=>x.d).sort().pop();
function frase(m){if(m==null)return 'El primer test es el que más cuesta. Venga, que tú puedes conseguirlo.';if(m>=8)return 'Vas lanzada. Mantén el ritmo.';if(m>=6.5)return 'Muy bien. Cada test te acerca más.';if(m>=5)return 'Ya estás en el aprobado. A por más.';return 'Los fallos de hoy son los aciertos del examen. Tú puedes.'}
const delTema=t=>{const h=D.horas.filter(x=>x.t===t),q=D.qz.filter(x=>x.t===t);return {t,h:h.reduce((n,x)=>n+x.h,0),q,m:media(q)}};
const color=m=>m==null?'var(--m)':m>=7?'var(--ok)':m>=5?'var(--a)':'var(--no)';
const barra=(v,max,c)=>`<div class="barra"><i style="width:${Math.min(100,v*100/max)}%;background:${c}"></i></div>`;
function vEstudio(){
 const W=lunes(hoy()), sem=D.horas.filter(x=>lunes(x.d)===W), m=media(D.qz), plan=D.semT[W]||[], ue=ultimoEstudio(), falta=!ue||ue<=add(hoy(),-2);
 return `<div class="card"><h2 style="margin:0">${falta?'Oye, ¿has hecho algún test?':'Buen ritmo, sigue así'}</h2><div class="m">${falta?'¿Qué temas has estudiado y cuántas horas?':frase(m==null?null:media(D.qz.slice(-5)))}</div></div>
 <div class="row"><div class="card f cifra"><b>${horasDe(sem)}</b><span class="m">horas esta semana</span></div><div class="card f cifra"><b style="color:${color(m)}">${m==null?'-':dec(m)}</b><span class="m">media de tests</span></div></div>
 <div class="row"><button class="p f" data-a="qz">📝 Apuntar nota</button><button class="g f" data-a="hor">⏱️ He estudiado</button></div>
 <h2>Temas de esta semana</h2><div class="card">${plan.map(t=>`<button class="tema" data-a="tema" data-t="${t}">${t}. ${TEMAS[t-1]}</button>`).join('')||'<div class="m">Entra en Temas, toca uno y márcalo para esta semana.</div>'}</div>`;
}
function vTemas(){
 return '<h2>Los 40 temas</h2>'+TEMAS.map((n,i)=>{const x=delTema(i+1);return `<button class="tema" data-a="tema" data-t="${x.t}">${x.h||x.q.length?'✅':'⬜'} <b>${x.t}.</b> ${n}<div class="m">${x.h?num(x.h)+' h':'sin horas'}${x.m!=null?` · nota media <b style="color:${color(x.m)}">${dec(x.m)}</b>`:' · sin nota'}</div>${x.m!=null?barra(x.m,10,color(x.m)):''}</button>`}).join('');
}
function vEProg(){
 const T=TEMAS.map((n,i)=>delTema(i+1)), con=T.filter(x=>x.m!=null).sort((a,b)=>b.m-a.m), vistos=T.filter(x=>x.h||x.q.length), maxH=Math.max(1,...T.map(x=>x.h));
 const fila=x=>`<button class="tema" data-a="tema" data-t="${x.t}">${x.t}. ${TEMAS[x.t-1]} <b style="color:${color(x.m)};float:right">${dec(x.m)}</b></button>`;
 const mitad=Math.min(3,Math.ceil(con.length/2)), mejor=con.slice(0,mitad), peor=con.slice(mitad).slice(-3).reverse(), m=media(D.qz);
 let o=`<div class="card"><b>${vistos.length} de 40</b> temas tocados${barra(vistos.length,40,'var(--a)')}<div><b>${horasDe(D.horas)} h</b> en total · <b>${D.qz.length}</b> notas · media <b style="color:${color(m)}">${m==null?'-':dec(m)}</b>${D.qz.length>5?' · últimas 5: '+dec(media(D.qz.slice(-5))):''}</div>${grafica(D.qz.map(q=>({v:notaQ(q)})))}</div>`;
 if(mejor.length)o+='<h2>💪 Van mejor</h2>'+mejor.map(fila).join('');
 if(peor.length)o+='<h2>🔁 A repasar</h2>'+peor.map(fila).join('');
 if(vistos.some(x=>x.h))o+='<h2>Horas por tema</h2><div class="card">'+vistos.filter(x=>x.h).map(x=>`<div class="m">Tema ${x.t} · ${num(x.h)} h${barra(x.h,maxH,'var(--ok)')}</div>`).join('')+'</div>';
 if(D.qz.length)o+=`<h2>Últimas notas</h2><div class="card">${D.qz.slice(-6).reverse().map(q=>`<div class="m">${corto(q.d)} · ${q.t?'tema '+q.t:'varios temas'} · nota ${dec(notaQ(q))}</div>`).join('')}<div class="row"><button data-a="borraqz">Borrar la última</button></div></div>`;
 return o;
}
const opciones=sel=>`<option value="0">Varios temas / simulacro</option>`+TEMAS.map((n,i)=>`<option value="${i+1}" ${sel===i+1?'selected':''}>${i+1}. ${n}</option>`).join('');
function fQz(t){sheet(`<b>Apuntar nota</b><label class="m">Tema<select id="qt" style="width:100%">${opciones(t)}</select></label><label class="m">¿Qué nota has sacado? (de 0 a 10)<input id="qnota" inputmode="decimal" placeholder="ej. 7,5"></label><button class="full p" data-a="guardaqz">Guardar</button>`)}
function fHor(t){sheet(`<b>¿Qué has estudiado?</b><label class="m">Tema<select id="ht" style="width:100%">${opciones(t).replace('Varios temas / simulacro','Repaso general')}</select></label><label class="m">Horas (por ejemplo 1,5)<input id="hh" inputmode="decimal"></label><button class="full p" data-a="guardah">Guardar</button>`)}
function fTema(t){const g=grafica(delTema(t).q.map(q=>({v:notaQ(q)}))),W=lunes(hoy()),on=(D.semT[W]||[]).includes(t),h=D.horas.filter(x=>x.t===t),q=D.qz.filter(x=>x.t===t);
 sheet(`<b>${t}. ${TEMAS[t-1]}</b><div class="m">${horasDe(h)} h estudiadas${q.length?' · '+q.length+' notas · media '+dec(media(q)):''}</div>${g}<button class="full g" data-a="hor" data-t="${t}">⏱️ Apuntar horas</button><button class="full p" data-a="qz" data-t="${t}">📝 Apuntar test</button><button class="full" data-a="semt" data-t="${t}">${on?'Quitar de esta semana':'⭐ Estudiarlo esta semana'}</button>${h.length?`<button class="full" data-a="borrah" data-t="${t}">Borrar las últimas horas</button>`:''}`)}
function estudioAccion(a,t){
 t=+t||0;
 if(a==='tema')fTema(t);else if(a==='qz')fQz(t);else if(a==='hor')fHor(t);
 else if(a==='semt'){const W=lunes(hoy()),l=D.semT[W]||(D.semT[W]=[]),j=l.indexOf(t);j<0?l.push(t):l.splice(j,1);save();cierra();render()}
 else if(a==='borrah'){const j=D.horas.map(x=>x.t).lastIndexOf(t);if(j>=0)D.horas.splice(j,1);save();cierra();render()}
 else if(a==='borraqz'){D.qz.pop();save();render()}
 else if(a==='guardah'){const h=parseFloat(el('hh').value.replace(',','.'));if(!(h>0&&h<=16))return el('hh').focus();D.horas.push({d:hoy(),t:+el('ht').value,h});save();render();sheet('<h2>¡Apuntado!</h2><div class="m">Cada hora cuenta. Venga, que tú puedes conseguirlo.</div>')}
 else if(a==='guardaqz'){const v=el('qnota').value.trim().replace(',','.'),nota=+v;if(!(v!==''&&nota>=0&&nota<=10))return el('qnota').focus();const q={d:hoy(),t:+el('qt').value,nota};D.qz.push(q);save();render();sheet('<h2>Nota '+dec(nota)+'</h2><div>Tu media: '+dec(media(D.qz))+'</div><div class="m">'+frase(nota)+'</div>')}
 else return false;
 return true;
}
/* ---------- archivos ---------- */
async function entrega(nombre,texto,b64){
 const C=window.Capacitor,P=C&&C.Plugins;
 if(C&&C.isNativePlatform&&C.isNativePlatform()){try{const r=await P.Filesystem.writeFile({path:nombre,data:b64||texto,directory:'CACHE',...(b64?{}:{encoding:'utf8'})});await P.Share.share({title:nombre,files:[r.uri]})}catch(e){}return}
 const a=document.createElement('a');a.href=b64?'data:application/pdf;base64,'+b64:'data:application/json,'+encodeURIComponent(texto);a.download=nombre;a.click()
}
function pdf(){
 const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4'});let y=18;
 const p=(t,z,b)=>{doc.setFont('helvetica',b?'bold':'normal');doc.setFontSize(z||11);for(const l of doc.splitTextToSize(t,178)){if(y>282){doc.addPage();y=18}doc.text(l,16,y);y+=(z||11)*.48}};
 p('Confío · Mi rutina',18,1);y+=2;p('2 días de gimnasio, 2 de pista (academia) y 1 de rodaje.');
 for(const t of ['A','B']){y+=4;p(TIPOS[t][0]+': '+TIPOS[t][1],14,1);for(const e of lista(t)){y+=1.5;const v=e.v[(D.choice[e.id]||0)%e.v.length];p(v[0]+' · '+series(e),11,1);p(v[1]);const alt=e.v.filter(x=>x!==v).map(x=>x[0]);if(alt.length)p('Alternativas: '+alt.join('; '),10)}}
 y+=4;p('Rodaje',14,1);p('20 a 30 minutos suaves, a un ritmo en el que puedas hablar.');p('Alternativa, como mucho una semana sí y otra no: fartlek de 6 a 8 veces 1 minuto alegre + 1 minuto y medio suave.');
 y+=4;p('Fases',14,1);p('Hasta el 17/1: base 3 x 10. Del 18/1 al 21/2: fuerza 4 x 6. Del 22/2 al 21/3: potencia 4 x 4. Del 22 al 28/3: descarga 2 x 3 y test.');
 entrega('Confio-rutina.pdf',null,doc.output('datauristring').split(',')[1]);
}
/* ---------- avisos ---------- */
let tAv;function avisos(){clearTimeout(tAv);tAv=setTimeout(async()=>{
 const C=window.Capacitor,N=C&&C.Plugins&&C.Plugins.LocalNotifications;if(!N||!C.isNativePlatform())return;
 try{let p=await N.checkPermissions();if(p.display!=='granted')p=await N.requestPermissions();if(p.display!=='granted')return;
 const q=await N.getPending();if(q.notifications.length)await N.cancel({notifications:q.notifications.map(n=>({id:n.id}))});
 const l=[],now=new Date();let id=1;
 const pon=(d,h,title,body)=>{const at=parse(d);at.setHours(h,0,0,0);if(at>now)l.push({id:id++,title,body,schedule:{at,allowWhileIdle:true}})};
 for(const x of sesiones()){if(x.l||x.t[0]==='P'||x.d>add(hoy(),21))continue;pon(x.d,9,'Hoy toca '+TIPOS[x.t][0],TIPOS[x.t][1]+'. Confío en ti.');pon(add(x.d,1),10,'Oye, ¿todo bien?','Quedó pendiente '+TIPOS[x.t][0]+'. Muévela y no pierdas la racha.')}
 for(let i=0;i<4;i++)pon(add(lunes(hoy()),6+7*i),22,'Organiza tu semana','Elige tus días de gym y rodaje.');
 const ult=ultimoEstudio()||hoy(), msg=['¿Has hecho algún test de 50 preguntas?','¿Qué temas has estudiado y cuántas horas?','Venga, que tú puedes conseguirlo. Un test corto y listo.'];
 for(let i=0;i<9;i++)pon(add(ult,2+i*2),19,'Confío · Estudio',msg[i%3]);
 if((+localStorage.confio_notif||0)<window.CONFIO_V){l.push({id:900,title:'Confío se ha actualizado',body:'Ya tienes las últimas mejoras. Entra a verlas.',schedule:{at:new Date(Date.now()+4000)}});localStorage.confio_notif=window.CONFIO_V}
 if(l.length)await N.schedule({notifications:l})}catch(e){}},600)}

/* ---------- acciones ---------- */
let tInt;function descanso(s){clearInterval(tInt);const fin=Date.now()+s*1000,T=el('timer');T.style.display='block';const f=()=>{const r=Math.ceil((fin-Date.now())/1000);if(r<=0){clearInterval(tInt);T.style.display='none';navigator.vibrate&&navigator.vibrate(400)}else T.textContent='Descanso '+r+' s · toca para saltar'};f();tInt=setInterval(f,500);T.onclick=()=>{clearInterval(tInt);T.style.display='none'}}
function abre(w,t,m){rtipo='S';ses={w,t,key:hoy()+'|'+t};modo=m||'';tab='ses';cierra();render();scrollTo(0,0)}
function marca(w,t,ok){D.log[w+'|'+t]={ok,d:hoy()};save();cierra();render()}
function mover(w,t){
 const dias=[];for(let i=0;i<10;i++){const d=add(hoy(),i);dias.push(d)}
 sheet(`<b>¿Qué día la pasamos?</b>${dias.map(d=>`<button class="full" data-a="mueve" data-w="${w}" data-t="${t}" data-d="${d}">${DIASL[dow(d)]} ${corto(d)}</button>`).join('')}`)
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-a]');if(!b){if(ev.target.id==='sheet')cierra();return}
 const {a,x,w,t,i,id,d,p,r}=b.dataset;
 if(a==='close')return cierra();
 if(a==='ir')return entra(x);
 if(a==='cambia'){if(el('reto'))return;const R=document.createElement('div');R.id='reto';R.innerHTML=escudo(110)+ELIGE;document.body.appendChild(R);return}
 if(estudioAccion(a,t))return;
 if(a==='si'||a==='no'){const R=el('reto');R.innerHTML=escudo(110)+'<h2>'+(a==='si'?'Así se habla. ¡A por ello!':'Hoy dudas, y no pasa nada. Yo confío en ti.')+'</h2>';return setTimeout(()=>{R.innerHTML=escudo(110)+ELIGE},a==='si'?1100:2200)}
 if(a==='tab'){tab=x;render();scrollTo(0,0)}
 else if(a==='sem'){semana=add(semana,+x);render()}
 else if(a==='dia'){const W=D.weeks[semana]||(D.weeks[semana]={});if(W[t]===+i)delete W[t];else W[t]=+i;save();render()}
 else if(a==='copiar'){const prev=D.weeks[add(semana,-7)];if(!prev)return sheet('<b>La semana anterior está vacía.</b>');D.weeks[semana]=Object.assign({},prev);save();render()}
 else if(a==='open')abre(w,t)
 else if(a==='libre'){const s=lunes(hoy());const planned=D.weeks[s]&&D.weeks[s][t]!=null&&!D.log[s+'|'+t];abre(planned?s:null,t)}
 else if(a==='done')marca(w,t,true)
 else if(a==='skip')marca(w,t,false)
 else if(a==='undo'){delete D.log[w+'|'+t];save();render()}
 else if(a==='nopuedo')sheet(`<b>No pasa nada. ¿Qué hacemos?</b><button class="full" data-a="mover" data-w="${w}" data-t="${t}">📅 Pasarla a otro día</button>${t[0]!=='P'?`<button class="full" data-a="modo" data-m="expres" data-w="${w}" data-t="${t}">⚡ Versión corta de 20 minutos</button>${t!=='R'?`<button class="full" data-a="modo" data-m="casa" data-w="${w}" data-t="${t}">🏠 En casa sin máquinas</button>`:''}`:''}<button class="full" data-a="skip" data-w="${w}" data-t="${t}">⏭️ Saltarla (la racha vuelve a cero)</button>`)
 else if(a==='rtipo'){rtipo=x;render()}
 else if(a==='modo')abre(w,t,b.dataset.m)
 else if(a==='mover')mover(w,t)
 else if(a==='mueve'){const nw=lunes(d);if(D.weeks[nw]&&D.weeks[nw][t]!=null&&nw!==w)return sheet(`<b>Esa semana ya tienes ${TIPOS[t][0]}.</b><div class="m">Elige otro día o cámbiala desde Semana.</div>`);if(D.weeks[w])delete D.weeks[w][t];(D.weeks[nw]||(D.weeks[nw]={}))[t]=dow(d);save();cierra();render()}
 else if(a==='set'){const H=D.sets[ses.key]||(D.sets[ses.key]={});H[id]=H[id]===+i+1?+i:+i+1;save();render();if(H[id]===+i+1)descanso(+r)}
 else if(a==='kg'){const v=parseFloat(el('kg_'+id).value.replace(',','.'));if(v>0){(D.kg[id]||(D.kg[id]=[])).push({d:hoy(),kg:v});save();render()}}
 else if(a==='otra'){D.choice[id]=(D.choice[id]||0)+1;save();render()}
 else if(a==='quitar'){D.hidden[id]=1;save();render()}
 else if(a==='quitados'){const h=EX[ses.t].concat(D.custom[ses.t]).filter(e=>D.hidden[e.id]);sheet('<b>Ejercicios quitados</b>'+(h.length?h.map(e=>`<button class="full" data-a="vuelve" data-id="${e.id}">${esc(e.v[0][0])}</button>`).join(''):'<div class="m">No has quitado ninguno.</div>'))}
 else if(a==='vuelve'){delete D.hidden[id];save();cierra();render()}
 else if(a==='nuevo')sheet('<b>Nuevo ejercicio</b><div class="row"><input id="nn" placeholder="Nombre"></div><div class="row"><input id="ns" placeholder="Series, ej. 3 x 10"></div><div class="row"><button class="p f" data-a="crear">Añadir</button></div>')
 else if(a==='crear'){const n=el('nn').value.trim();if(n){D.custom[ses.t].push({id:'c'+Date.now(),s:el('ns').value.trim()||'3 x 10',kg:1,v:[[n,'Ejercicio añadido por ti']]});save();cierra();render()}}
 else if(a==='fin'){let nota_r='';if(ses.t==='R'){const km=parseFloat(el('rkm').value.replace(',','.'))||0,mn=parseFloat(el('rmin').value.replace(',','.'))||0;if(!(mn>0)||km<0||km>30||(km&&(mn/km<3||mn/km>15)))return sheet('<b>Revisa los datos.</b><div class="m">Los kilómetros y los minutos no cuadran.</div>');const r={d:hoy(),min:mn,km,tipo:rtipo,sens:el('rsens').value};D.rod[r.d]={min:mn,km,tipo:rtipo,sens:r.sens};nota_r=valora(r);save()}let W=ses.w;if(!W){W=lunes(hoy());const S=D.weeks[W]||(D.weeks[W]={});if(S[ses.t]!=null&&D.log[W+'|'+ses.t]){tab='hoy';save();render();if(nota_r)sheet('<b>'+nota_r+'</b>');return}S[ses.t]=dow(hoy())}tab='hoy';marca(W,ses.t,true);sheet('<div style="text-align:center">'+escudo(90)+'<h2>¡Hecho! Una menos.</h2><div class="m">'+(nota_r||'Confío en ti.')+'</div></div>')}
 else if(a==='test'){const s=el('t_'+p).value.trim().replace(',','.');let v=p==='m800'?(/^\d:\d\d$/.test(s)?+s[0]*60+ +s.slice(2):NaN):parseFloat(s);if(!(v>0))return sheet(`<b>Revisa la marca.</b><div class="m">${p==='m800'?'Escríbela así: 3:25':'Escribe solo el número, por ejemplo 9,8'}</div>`);D.tests.push({d:hoy(),p,v});save();render()}
 else if(a==='borratest'){const u=D.tests.map((q,j)=>[q,j]).filter(q=>q[0].p===p).pop();if(u){D.tests.splice(u[1],1);save();render()}}
 else if(a==='pdf')pdf()
 else if(a==='upd')window.confioBuscar(true)
 else if(a==='copia')entrega('confio-copia.json',JSON.stringify(D))
 else if(a==='restaurar')sheet('<b>Restaurar copia</b><div class="m">Sustituye lo que hay ahora.</div><input type="file" id="fich" accept=".json,application/json">')
});
document.addEventListener('change',ev=>{if(ev.target.dataset.resta!=null){D.resta=+ev.target.value;save();render();return}if(ev.target.id!=='fich')return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o.weeks||!o.log)throw 0;D=Object.assign({},base,o);save();cierra();render()}catch(e){sheet('<b>Ese archivo no es una copia de Confío.</b>')}};r.readAsText(ev.target.files[0])});

css();document.body.style.background='';
document.body.innerHTML=`<div class="wm">${escudo(300)}</div><header>${escudo(30)}<h1 id="titulo">Confío</h1><button data-a="cambia">🔄 Cambiar</button></header><main id="app"></main><nav id="nav"></nav><div id="timer"></div><div id="sheet"></div><div id="reto">${escudo(110)}<h2>¿Vas a lograrlo?</h2><div class="m" id="retotxt">Di sí o no</div><button class="g" data-a="si">Sí</button><button data-a="no">No</button></div><div id="splash">${escudo(130)}<h1 style="margin-top:14px">Confío</h1><div class="m">en ti</div></div>`;
render();avisos();
setTimeout(()=>{const s=el('splash');if(s){s.style.opacity=0;setTimeout(()=>s.remove(),400)}},1100);
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(tab==='hoy')render();if(el('sheet').style.display!=='flex'&&window.confioBuscar)window.confioBuscar(false)});
window.confioSheet=sheet;
window.confioOK&&window.confioOK();
})();

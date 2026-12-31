// ---------- Fichas ----------
// Los datos están en src/bloques/NN.js. build.mjs los evalúa y los inserta como JSON. Aquí solo se pintan.
const ampliadas={}
function ampliar(id,ficha){if(ampliadas[id])throw Error('Ficha repetida: '+id);ampliadas[id]=ficha}

const faEscapar=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
// Fuentes de la ficha abierta. fichaAmpliada las rellena para que [^3] sepa adónde enlazar.
let faFuentes=[]
const faLlamada=n=>faFuentes[n-1]?`<sup class="llamada"><a href="${faEscapar(faFuentes[n-1][1])}" target="_blank" rel="noopener noreferrer" aria-label="Fuente ${n}: ${faEscapar(faFuentes[n-1][0])}">${n}</a></sup>`:''
// Marcas admitidas en el texto: `código`, **negrita**, x^{2}, a_{i}, [[12.03]] para enlazar otra ficha y [^3] para citar su fuente 3.
function faTexto(s){
  const codigos=[]
  return faEscapar(String(s).replace(/`([^`]+)`/g,(_,c)=>'\u0001'+(codigos.push(c)-1)+'\u0002'))
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g,'$1<em>$2</em>')
    .replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>')
    .replace(/\[\[(\d\d\.\d\d)\]\]/g,(_,id)=>faEnlace(id))
    .replace(/\[\^(\d+)\]/g,(_,n)=>faLlamada(+n))
    .replace(/\u0001(\d+)\u0002/g,(_,i)=>'<code>'+faEscapar(codigos[i])+'</code>')
}
const faEnlace=id=>ids.includes(id)?`<a href="#${id}">${id} ${faEscapar(title(id))}</a>`:`<span class="falta" title="En preparación">${id} ${faEscapar(title(id))}</span>`
function faTabla({cab,filas,pie}){
  return `<div class="ancho"><table><thead><tr>${cab.map(c=>`<th>${faTexto(c)}</th>`).join('')}</tr></thead><tbody>${filas.map(f=>`<tr>${f.map(c=>`<td>${faTexto(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${pie?`<p class="pie">${faTexto(pie)}</p>`:''}`
}
// Barras de partes de un todo. partes: nombres, tres como mucho. filas: [título, valores que suman 100].
// Los porcentajes van escritos debajo: el dibujo no es la única forma de leerlos.
function faBarras({partes,filas,pie}){
  const pct=v=>v.toLocaleString('es-ES',{maximumFractionDigits:0})+' %'
  return `<figure class="barras">${filas.map(([t,valores])=>`<div class="fila"><b>${faTexto(t)}</b><div class="barra" aria-hidden="true">${valores.map((v,i)=>`<i style="flex:${v} 0 0;background:var(--s${i+1})" title="${faEscapar(partes[i])}: ${pct(v)}"></i>`).join('')}</div><div class="leyenda">${valores.map((v,i)=>`<span style="--c:var(--s${i+1})">${faTexto(partes[i])} ${pct(v)}</span>`).join('')}</div></div>`).join('')}${pie?`<figcaption>${faTexto(pie)}</figcaption>`:''}</figure>`
}
// Un bloque de texto es una cadena o un objeto con lista, pasos, tabla, barras, cita, figura o nota.
function faBloques(partes){
  return [].concat(partes||[]).map(p=>{
    if(typeof p==='string')return `<p>${faTexto(p)}</p>`
    if(p.lista)return `<ul>${p.lista.map(x=>`<li>${faTexto(x)}</li>`).join('')}</ul>`
    if(p.pasos)return `<ol class="pasos">${p.pasos.map(([t,x])=>`<li><b>${faTexto(t)}</b>${faTexto(x)}</li>`).join('')}</ol>`
    if(p.tabla)return faTabla(p.tabla)
    if(p.barras)return faBarras(p.barras)
    if(p.cita)return `<blockquote><p>${faTexto(p.cita)}</p>${p.de?`<footer>${faTexto(p.de)}</footer>`:''}</blockquote>`
    if(p.figura)return `<figure>${p.figura}<figcaption>${faTexto(p.pie||'')}</figcaption></figure>`
    if(p.nota)return `<p class="nota">${faTexto(p.nota)}</p>`
    throw Error('Bloque desconocido')
  }).join('')
}

// Ejercicios y retos resueltos. Va aparte del progreso para no tocar los datos que ya existen.
let faHechos={}
try{faHechos=JSON.parse(localStorage.getItem(key+'-ejercicios'))||{}}catch{}
function faHecho(id,cual){
  faHechos[id]={...faHechos[id],[cual]:true}
  try{localStorage.setItem(key+'-ejercicios',JSON.stringify(faHechos))}catch{}
}
function faAcierta(texto,{r,tol=0}){
  texto=texto.trim()
  if(typeof r==='string'){
    const limpio=s=>s.toUpperCase().replace(/[^\p{L}\p{N}]/gu,'')
    return limpio(texto)===limpio(r)
  }
  if(!texto)return false
  if(/^\d{1,3}(\.\d{3})+$/.test(texto)&&Math.abs(r)>=1000)texto=texto.replace(/\./g,'')
  const n=Number(texto.replace(/\s/g,'').replace(',','.'))
  return Number.isFinite(n)&&Math.abs(n-r)<=tol+1e-9
}
const faBarajar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function faTarjetas(host,vocabulario){
  let n=0,vuelta=false
  const orden=faBarajar(vocabulario.map((_,i)=>i))
  function pintar(){
    const [t,d]=vocabulario[orden[n]]
    host.innerHTML=`<button type="button" class="tarjeta" aria-live="polite"><small>${vuelta?'Definición':'Término'} · ${n+1} de ${orden.length}</small><span>${faTexto(vuelta?d:t)}</span></button><div class="actions"><button type="button" class="suave">← Anterior</button><button type="button" class="suave">Siguiente →</button></div>`
    const [c,a,s]=host.querySelectorAll('button')
    c.onclick=()=>{vuelta=!vuelta;pintar();host.querySelector('button').focus()}
    a.onclick=()=>{n=(n+orden.length-1)%orden.length;vuelta=false;pintar()}
    s.onclick=()=>{n=(n+1)%orden.length;vuelta=false;pintar();host.querySelectorAll('button')[2].focus()}
  }
  pintar()
}
const fechaLarga=f=>new Date(f+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})
// ¿Han pasado más de seis meses desde que se comprobó? Es el mismo plazo que usa herramientas/revisar-enlaces.mjs.
const faCaducada=(fecha,hoy=Date.now())=>hoy-Date.parse(fecha)>183*864e5
// Enlace a la fuente número n de la ficha, contando desde 1.
const faCita=(f,n)=>`<a class="cita" href="${faEscapar(f.fuentes[n-1][1])}" target="_blank" rel="noopener noreferrer" aria-label="Fuente ${n}: ${faEscapar(f.fuentes[n-1][0])}">Fuente ${n} ↗</a>`
// Tarjetas de datos. Los vigentes llevan la fecha en que se comprobaron y avisan si es antigua.
function faCifras(f,lista){
  return `<ul class="cifras">${lista.map(c=>`<li class="${c.revisada||c.v.length>12?'ancha':''}"><small>${faTexto(c.n)}</small><b>${faTexto(c.v)}</b>${c.d?faTexto(c.d)+' ':''}${faCita(f,c.f)}${c.revisada?`<small class="sello${faCaducada(c.revisada)?' viejo':''}">${faCaducada(c.revisada)?'Puede haber cambiado. Comprobado el ':'Comprobado el '}${fechaLarga(c.revisada)}</small>`:''}</li>`).join('')}</ul>`
}
const faApartados=lista=>lista.map(s=>`<h3>${faTexto(s.t)}</h3>${faBloques(s.p)}`).join('')
const faVigentes=f=>f.vigentes?.length?`<h3>Récords, campeones y otros datos que cambian</h3>${faCifras(f,f.vigentes)}`:''
// El centro de la ficha depende de su tipo. PLANTILLA.md explica cada campo.
const faCentro={
  deporte:f=>[
    ['Origen',`${faBloques(f.origen)}<ol class="franja hitos">${f.hitos.map(([a,t])=>`<li><b>${a}</b><span>${faTexto(t)}</span></li>`).join('')}</ol>`],
    ['Reglas',faApartados(f.reglas)],
    ['Técnica y táctica',faApartados([...f.tecnica,...f.tactica])],
    ['Competiciones',faTabla({cab:['Competición','Qué es','Cuándo'],filas:f.competiciones.map(c=>['**'+c.n+'**',c.q,c.c])})],
    ['Cifras clave',`<h3>Medidas y límites</h3>${faCifras(f,f.cifras)}${faVigentes(f)}`]],
  tema:f=>[
    ['Desarrollo',faApartados(f.desarrollo)],
    ['Debate',`<h3>Lo que está bien establecido</h3>${faBloques({lista:f.debate.probado})}<h3>Lo que se discute</h3>${f.debate.discutido.map(([t,x])=>`<details><summary><strong>${faTexto(t)}</strong></summary>${faBloques(x)}</details>`).join('')}`],
    ...(f.vigentes?.length?[['Datos actuales',faVigentes(f)]]:[])]
}
function fichaAmpliada(id){
  const f=ampliadas[id],next=ids[ids.indexOf(id)+1],minimo=Math.ceil(f.test.length*.8)
  faFuentes=f.fuentes
  const guardadas=leerSeccion('abiertas'),abierta=guardadas[id]||{t:'',r:[]}
  const hecho=k=>faHechos[id]?.[k]?'<span class="bien">✓ Resuelto.</span>':''
  const partes=[
    ...faCentro[f.tipo](f),
    ['Práctica',`<h3>${faTexto(f.practica.t)}</h3>${faBloques(f.practica.p)}${f.practica.preguntas.map(([p,r],i)=>`<div class="caja"><p><strong>${i+1}.</strong> ${faTexto(p)}</p><details><summary>Ver una respuesta razonada</summary>${faBloques(r)}</details></div>`).join('')}
    ${(f.ejercicios||[]).map((e,i)=>`${i?'':'<h3>Calcula</h3>'}<div class="caja"><p>${faTexto(e.p)}</p><form class="respuesta" data-i="${i}"><input aria-label="Respuesta del ejercicio ${i+1}" autocomplete="off"${typeof e.r==='number'?' inputmode="decimal"':''}>${e.u?`<span>${faTexto(e.u)}</span>`:''}<button class="btn">Comprobar</button></form><p class="veredicto" role="status">${hecho('e'+i)}</p><details><summary>Pista</summary><p>${faTexto(e.pista)}</p></details><details><summary>Solución razonada</summary>${faBloques(e.sol)}</details></div>`).join('')}`],
    ['Evaluación',`<h3>Test</h3><p>Con ${minimo} aciertos de ${f.test.length} la ficha queda completada. Puedes repetirlo las veces que quieras.</p><div class="quiz"></div>
    <h3>Pregunta abierta</h3><p>${faTexto(f.abierta.p)}</p><textarea id="fa-abierta" rows="8" aria-label="Tu respuesta" placeholder="Escribe aquí entre 150 y 250 palabras. Se guarda en este navegador.">${faEscapar(abierta.t)}</textarea><p id="fa-palabras" class="pie" role="status"></p>
    <fieldset class="rubrica"><legend>Puntúate con la rúbrica</legend>${f.abierta.rubrica.map((r,i)=>`<label><input type="checkbox" data-r="${i}" ${abierta.r.includes(i)?'checked':''}> ${faTexto(r)}</label>`).join('')}<p id="fa-nota" role="status"></p></fieldset><details><summary>Ver una respuesta modelo</summary>${faBloques(f.abierta.modelo)}</details>`],
    ['Repaso',`<h3>Resumen</h3>${faBloques({lista:f.resumen})}<h3>Tarjetas</h3><div id="fa-tarjetas"></div><h3>Vocabulario</h3><dl>${f.vocabulario.map(([t,d])=>`<dt>${faTexto(t)}</dt><dd>${faTexto(d)}</dd>`).join('')}</dl>
    <h3>Fuentes</h3><ol class="fuentes">${f.fuentes.map(([t,u])=>`<li><a href="${faEscapar(u)}" target="_blank" rel="noopener noreferrer">${faTexto(t)} ↗</a></li>`).join('')}</ol>`]
  ]
  main.innerHTML=`<article class="fa">${back}<label>Ficha ${id} · ${blocks.find(b=>b.id===id.slice(0,2)).name} · ${f.minutos} min</label>
  <h1>${title(id)}</h1><p class="pregunta">${faTexto(f.pregunta)}</p>
  <aside class="clave"><label>Idea clave</label><p>${faTexto(f.clave)}</p></aside>
  <p class="datos"><strong>Al terminar sabrás</strong></p><ul>${f.objetivos.map(o=>`<li>${faTexto(o)}</li>`).join('')}</ul>
  <p class="datos">${f.requiere.length?`<strong>Conviene saber antes</strong> ${f.requiere.map(faEnlace).join(' · ')}<br>`:''}${f.abre.length?`<strong>Te servirá para</strong> ${f.abre.map(faEnlace).join(' · ')}`:''}</p>
  <div class="indice" role="navigation" aria-label="Índice de la ficha">${partes.map(([t],i)=>`<button data-ir="${i}">${i+1} · ${t}</button>`).join('')}</div>
  <div class="guia"><details><summary></summary><div>${partes.map(([t],i)=>`<button data-ir="${i}">${i+1} · ${t}</button>`).join('')}</div></details></div>
  ${partes.map(([t,html],i)=>`<section id="fa-${i}"><h2 tabindex="-1">${i+1} · ${t}</h2>${html}</section>`).join('')}
  <p class="fa-fin" style="margin-top:40px"><a class="btn" href="#${next||'repaso'}">${next?'Siguiente · '+title(next):'Ir al repaso'} →</a></p></article>`
  cleanup=faGuia(id,partes.map(p=>p[0]))
  main.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{
    const s=$('#fa-'+b.dataset.ir)
    $('.guia details').open=false
    s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
    s.querySelector('h2').focus({preventScroll:true})
  })
  faTest($('.quiz'),id,f.test,minimo)
  faTarjetas($('#fa-tarjetas'),f.vocabulario)
  main.querySelectorAll('form.respuesta').forEach(form=>form.onsubmit=e=>{
    e.preventDefault()
    const i=form.dataset.i,ok=faAcierta(form.querySelector('input').value,f.ejercicios[i])
    if(ok)faHecho(id,'e'+i)
    form.parentElement.querySelector('.veredicto').innerHTML=ok?'<span class="bien">✓ Correcto.</span>':'<span class="mal">Todavía no. Prueba con la pista.</span>'
  })
  const campo=$('#fa-abierta'),marcas=[...main.querySelectorAll('[data-r]')]
  const anotar=()=>{
    const t=campo.value,r=marcas.filter(m=>m.checked).map(m=>+m.dataset.r),todas=leerSeccion('abiertas'),n=t.trim()?t.trim().split(/\s+/).length:0
    if(t.trim()||r.length)todas[id]={t,r};else delete todas[id]
    const guardado=guardarSeccion('abiertas',todas)
    $('#fa-palabras').textContent=(n===1?'1 palabra':n+' palabras')+(guardado?'':'. No se ha podido guardar en este navegador.')
    $('#fa-nota').textContent=`${r.length} de ${marcas.length} criterios`
  }
  campo.oninput=anotar;marcas.forEach(m=>m.onchange=anotar);anotar()
}
// Barra que acompaña al bajar. Recuerda el apartado por el que ibas en cada ficha.
function faGuia(id,nombres){
  const guia=$('.guia'),resumenGuia=guia.querySelector('summary'),botones=[...guia.querySelectorAll('button')]
  const lugares=leerSeccion('lectura').fichas||{},antes=lugares[id]
  let actual=-1,pedido=0
  const mirar=()=>{
    pedido=0
    if(!guia.isConnected)return
    const n=nombres.findLastIndex((_,i)=>$('#fa-'+i).getBoundingClientRect().top<140)
    guia.classList.toggle('visible',n>=0)
    if(n<0){guia.querySelector('details').open=false;return}
    if(n===actual)return
    actual=n
    resumenGuia.textContent=`${id} · ${nombres[n]}`
    botones.forEach((b,i)=>{if(i===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})
    const l=leerSeccion('lectura').fichas||{}
    delete l[id];l[id]=n
    guardarSeccion('lectura',{fichas:l})
  }
  const alMover=()=>{pedido||=requestAnimationFrame(mirar)}
  addEventListener('scroll',alMover,{passive:true})
  if(antes>0){
    $('.indice').insertAdjacentHTML('beforebegin',`<p><button class="suave" data-ir="${antes}">Seguir por «${nombres[antes]}» ↓</button></p>`)
  }
  return ()=>{removeEventListener('scroll',alMover);cancelAnimationFrame(pedido)}
}
function faTest(host,id,test,minimo){
  const orden=test.map(q=>faBarajar(q[1].map((_,i)=>i))),elegidas=test.map(()=>null)
  host.innerHTML=(progress[id]===true?'<p class="bien">✓ Ficha completada.</p>':'')+test.map((q,n)=>`<h3>${n+1}. ${faTexto(q[0])}</h3>${orden[n].map(i=>`<button class="opcion" data-n="${n}" data-i="${i}" aria-pressed="false">${faTexto(q[1][i])}</button>`).join('')}<p class="porque" id="fa-q${n}" hidden></p>`).join('')+
    `<p class="veredicto" role="status"></p><button class="btn" id="fa-corregir">Corregir test</button>`
  const opciones=[...host.querySelectorAll('.opcion')],estado=host.querySelector('[role=status]'),boton=$('#fa-corregir')
  opciones.forEach(b=>b.onclick=()=>{
    elegidas[b.dataset.n]=Number(b.dataset.i)
    opciones.filter(o=>o.dataset.n===b.dataset.n).forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
  })
  boton.onclick=()=>{
    const faltan=elegidas.filter(x=>x===null).length
    if(faltan){estado.textContent=faltan===1?'Te falta una pregunta por responder.':`Te faltan ${faltan} preguntas por responder.`;return}
    const bien=test.filter((q,n)=>elegidas[n]===q[2]).length
    test.forEach((q,n)=>{const p=$('#fa-q'+n);p.hidden=false;p.innerHTML=(elegidas[n]===q[2]?'<span class="bien">✓ Correcto.</span> ':'<span class="mal">Incorrecto.</span> ')+faTexto(q[3])})
    opciones.forEach(b=>{
      b.disabled=true;b.style.opacity=1
      if(Number(b.dataset.i)===test[b.dataset.n][2])b.classList.add('right')
      else if(elegidas[b.dataset.n]===Number(b.dataset.i))b.classList.add('wrong')
    })
    progress[id]=bien>=minimo
    anotarTest(id,bien>=minimo,test.flatMap((q,n)=>elegidas[n]===q[2]?[]:[n]),test.length)
    save()
    estado.textContent=`${bien} de ${test.length} aciertos. ${bien>=minimo?'✓ Ficha completada.':'Repasa las explicaciones y vuelve a intentarlo.'}`
    boton.textContent='Repetir test'
    boton.onclick=()=>{faTest(host,id,test,minimo);$('.quiz').scrollIntoView()}
  }
}

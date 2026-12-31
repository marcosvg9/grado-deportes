// Exámenes: preguntas de los test de varias fichas, corregidas al final, y desarrollo con rúbrica.
const tipos={bloque:{preguntas:20,desarrollo:1,minutos:30},ruta:{preguntas:30,desarrollo:2,minutos:60},grado:{preguntas:50,desarrollo:3,minutos:90}}
const guardado=()=>({hechos:[],...leerSeccion('examenes')})
const poner=cambios=>guardarSeccion('examenes',{...guardado(),...cambios})
// Solo entran fichas publicadas. Si hay menos preguntas que las del examen completo, el examen se acorta.
const conFichas=(t,cual,nombre,fichas)=>fichas.length?{...t,cual,nombre,fichas,bloques:[...new Set(fichas.map(id=>id.slice(0,2)))]}:undefined
// Lee «b13», «r2» o «grado». Sin fichas publicadas no hay examen.
function leerTipo(cual){
  if(cual==='grado')return conFichas(tipos.grado,cual,'Examen del grado',ids)
  const b=/^b\d\d$/.test(cual)&&blocks.find(x=>x.id===cual.slice(1)),i=/^r\d+$/.test(cual)?+cual.slice(1):-1
  if(b)return conFichas(tipos.bloque,cual,b.id+' · '+b.name,b.topics.map(t=>t.id).filter(id=>ids.includes(id)))
  if(routes[i])return routes[i][1].startsWith('Todos')?leerTipo('grado'):conFichas(tipos.ruta,cual,routes[i][0],fichasDeRuta(i))
}
// El examen del grado sortea diez bloques para no descargarlos todos.
const sorteo=t=>{
  if(t.cual!=='grado')return t.fichas
  const elegidos=faBarajar(t.bloques).slice(0,10)
  return t.fichas.filter(id=>elegidos.includes(id.slice(0,2)))
}
// Reparte las preguntas entre bloques y, dentro de cada uno, entre fichas.
function componer(fichas,preguntas,desarrollo){
  const bloques=[...new Set(fichas.map(id=>id.slice(0,2)))]
  const colas=faBarajar(bloques).map(b=>{
    const suyas=faBarajar(fichas.filter(id=>id.startsWith(b))).map(id=>faBarajar(ampliadas[id].test.map((_,n)=>n)).map(n=>[id,n]))
    return Array.from({length:Math.max(...suyas.map(f=>f.length))},(_,v)=>suyas.flatMap(f=>f[v]?[f[v]]:[])).flat()
  })
  const lista=[]
  for(let v=0;lista.length<preguntas&&colas.some(c=>c[v]);v++)for(const c of colas)if(c[v]&&lista.length<preguntas)lista.push(c[v])
  // Una pregunta abierta por bloque mientras haya bloques, y nunca dos de la misma ficha.
  const usadas=[]
  for(let v=0;v<desarrollo;v++)for(const b of faBarajar(bloques)){
    const libre=faBarajar(fichas.filter(id=>id.startsWith(b)&&!usadas.includes(id)))[0]
    if(libre&&usadas.length<desarrollo)usadas.push(libre)
  }
  return {lista:lista.map(([id,n])=>[id,n,faBarajar(ampliadas[id].test[n][1].map((_,i)=>i))]),abiertas:usadas}
}
// Nota sobre diez: el test pesa siete puntos y el desarrollo, tres.
function calificar(aciertos,total,criterios,maximo){return Math.round((aciertos/total*7+(maximo?criterios/maximo:0)*3)*10)/10}
const coma=x=>x.toLocaleString('es-ES',{maximumFractionDigits:1})
const dia=t=>new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})
const mejor=cual=>{const l=guardado().hechos.filter(h=>h.cual===cual);return l.length?Math.max(...l.map(h=>h.nota)):null}
const partesDe=bloques=>[...new Set(bloques)].map(b=>'b'+b)

function inicio(){
  const e=guardado(),fila=(cual,nombre)=>{const m=mejor(cual);return `<a class="row" href="#examenes/${cual}"><div>${nombre}</div><span>${m===null?'Empezar':'Mejor nota: '+coma(m)} →</span></a>`}
  main.innerHTML=`<article class="fa examenes"><h1>Exámenes</h1><p>Aquí no se corrige hasta el final, como en un examen de verdad. Las preguntas salen al azar de los test de las fichas, así que cada intento es distinto. El test vale siete puntos y el desarrollo, tres. El desarrollo lo puntúas tú con una rúbrica.</p>
  ${e.curso?`<div class="caja"><strong>Tienes un examen a medias: ${leerTipo(e.curso.cual).nombre}</strong><p>Llevas ${e.curso.resp.filter(x=>x!==null).length} de ${e.curso.lista.length} preguntas.</p><a class="btn" href="#examenes/curso">Continuar →</a></div>`:''}
  <h2>El grado entero</h2><p>Hasta ${tipos.grado.preguntas} preguntas de diez bloques elegidos al azar y tres de desarrollo.</p>${fila('grado','Examen del grado')}
  <h2>Por ruta</h2><p>Hasta ${tipos.ruta.preguntas} preguntas y dos de desarrollo.</p>${routes.map((r,i)=>['grado',undefined].includes(leerTipo('r'+i)?.cual)?'':fila('r'+i,r[0])).join('')}
  <h2>Por bloque</h2><p>Hasta ${tipos.bloque.preguntas} preguntas y una de desarrollo.</p>${blocks.filter(b=>leerTipo('b'+b.id)).map(b=>fila('b'+b.id,b.id+' · '+b.name)).join('')}
  <p class="pie">Solo aparecen los bloques y las rutas con fichas publicadas. Mientras haya pocas, los exámenes son más cortos.</p>
  ${e.hechos.length?`<h2>Tus últimos exámenes</h2>${faTabla({cab:['Fecha','Examen','Test','Nota'],filas:e.hechos.slice(-10).reverse().map(h=>[dia(h.fecha),leerTipo(h.cual)?.nombre||h.cual,h.bien+' de '+h.total,coma(h.nota)])})}`:''}</article>`
}
function portadilla(t){
  const e=guardado(),m=mejor(t.cual)
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1>
  <ul><li>Hasta ${t.preguntas} preguntas de test y ${t.desarrollo} de desarrollo, sacadas de ${t.fichas.length} ${t.fichas.length===1?'ficha publicada':'fichas publicadas'}.</li><li>Tiempo orientativo del examen completo: ${t.minutos} minutos. No se corta si te pasas.</li><li>Puedes cerrar la web y seguir después. Se guarda lo que lleves.</li><li>Las que falles irán a tu lista de repaso.</li></ul>
  ${m===null?'':`<p>Tu mejor nota: <strong>${coma(m)}</strong></p>`}${e.curso?`<p>Al empezar este se borra el que tienes a medias.</p>`:''}
  <p><button class="btn" id="ex-ya">Empezar el examen</button></p><p id="ex-aviso" role="status"></p></article>`
  $('#ex-ya').onclick=()=>{
    const elegidos=sorteo(t);$('#ex-ya').disabled=true;$('#ex-aviso').textContent='Preparando las preguntas…'
    Promise.all(partesDe(elegidos.map(id=>id.slice(0,2))).map(cargar)).then(()=>{
      const x=componer(elegidos,t.preguntas,t.desarrollo)
      poner({curso:{cual:t.cual,...x,resp:x.lista.map(()=>null),textos:x.abiertas.map(()=>''),desde:Date.now()}})
      location.hash='examenes/curso'
    },()=>{$('#ex-aviso').textContent='No se han podido descargar las preguntas. Comprueba la conexión.';$('#ex-ya').disabled=false})
  }
}
function conPreguntas(c,seguir){
  const faltan=partesDe([...c.lista.map(x=>x[0]),...c.abiertas].map(id=>id.slice(0,2))).filter(falta)
  if(!faltan.length)return seguir()
  main.innerHTML='<p class="cargando" role="status">Cargando…</p>'
  const aqui=location.hash
  Promise.all(faltan.map(cargar)).then(()=>{if(location.hash===aqui)seguir()},()=>{if(location.hash===aqui)sinCarga()})
}
function hacer(){
  const c=guardado().curso
  if(!c||!leerTipo(c.cual)){location.replace('#examenes');return}
  const t=leerTipo(c.cual)
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1><p class="ex-barra" role="status"><span id="ex-van"></span><span id="ex-reloj"></span></p>
  <div class="quiz">${c.lista.map(([id,n,orden],k)=>{const [p,o]=ampliadas[id].test[n];return `<h3>${k+1}. ${faTexto(p)}</h3>${orden.map(i=>`<button class="opcion${c.resp[k]===i?' selected':''}" data-k="${k}" data-i="${i}" aria-pressed="${c.resp[k]===i}">${faTexto(o[i])}</button>`).join('')}`}).join('')}</div>
  <h2>Desarrollo</h2>${c.abiertas.map((id,j)=>`<div class="caja"><label for="ex-t${j}"><strong>${faTexto(ampliadas[id].abierta.p)}</strong></label><textarea id="ex-t${j}" data-j="${j}" rows="8">${faEscapar(c.textos[j])}</textarea></div>`).join('')}
  <p id="ex-aviso" role="status"></p><p class="actions"><button class="btn" id="ex-fin">Entregar</button><button class="suelto" id="ex-no">Abandonar</button></p></article>`
  const van=()=>{$('#ex-van').textContent=`${c.resp.filter(x=>x!==null).length} de ${c.lista.length} contestadas`}
  const reloj=()=>{const r=$('#ex-reloj');if(r)r.textContent=`${Math.floor((Date.now()-c.desde)/60000)} min`}
  van();reloj()
  const cada=setInterval(reloj,20000);cleanup=()=>clearInterval(cada)
  $('.quiz').onclick=e=>{
    const b=e.target.closest('.opcion');if(!b)return
    c.resp[b.dataset.k]=+b.dataset.i
    for(const x of main.querySelectorAll(`.opcion[data-k="${b.dataset.k}"]`)){x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',x===b)}
    van();poner({curso:c})
  }
  main.querySelectorAll('textarea').forEach(x=>x.oninput=()=>{c.textos[x.dataset.j]=x.value;poner({curso:c})})
  let avisado=false
  $('#ex-fin').onclick=()=>{
    const libres=c.resp.filter(x=>x===null).length
    if(libres&&!avisado){avisado=true;$('#ex-aviso').textContent=`Te ${libres===1?'queda 1 pregunta':'quedan '+libres+' preguntas'} sin contestar. Pulsa otra vez para entregar igualmente.`;return}
    corregir(c,t)
  }
  let seguro=false
  $('#ex-no').onclick=()=>{
    if(!seguro){seguro=true;$('#ex-no').textContent='Sí, borrar este examen';return}
    poner({curso:null});location.hash='examenes'
  }
}
function corregir(c,t){
  const ok=c.lista.map(([id,n],k)=>c.resp[k]===ampliadas[id].test[n][2]),bien=ok.filter(Boolean).length,e=leerSeccion('errores'),fecha=Date.now()
  c.lista.forEach(([id,n],k)=>{if(ok[k])delete e[id+':'+n];else e[id+':'+n]=reHoy()})
  guardarSeccion('errores',e)
  const maximo=c.abiertas.reduce((s,id)=>s+ampliadas[id].abierta.rubrica.length,0),nota=calificar(bien,c.lista.length,0,maximo)
  const hechos=[...guardado().hechos,{cual:c.cual,fecha,bien,total:c.lista.length,nota}].slice(-60)
  poner({curso:null,hechos})
  cleanup();cleanup=()=>{}
  const porBloque={}
  c.lista.forEach(([id],k)=>{const b=porBloque[id.slice(0,2)]||=[0,0];b[1]++;if(ok[k])b[0]++})
  const flojas=[...new Set(c.lista.filter((_,k)=>!ok[k]).map(([id])=>id))].sort()
  main.innerHTML=`<article class="fa examenes"><a href="#examenes">← Exámenes</a><h1>${t.nombre}</h1>
  <p class="ex-nota"><strong id="ex-n">${coma(nota)}</strong> sobre 10</p><p>${bien} de ${c.lista.length} en el test. Has tardado ${Math.max(1,Math.round((fecha-c.desde)/60000))} min. Puntúa ahora el desarrollo y la nota se actualiza.</p>
  <h2>Desarrollo</h2>${c.abiertas.map((id,j)=>{const a=ampliadas[id].abierta;return `<div class="caja"><strong>${faTexto(a.p)}</strong><p class="ex-texto">${faEscapar(c.textos[j])||'<em>Sin respuesta.</em>'}</p>${a.rubrica.map(r=>`<label class="ex-criterio"><input type="checkbox"${c.textos[j].trim()?'':' disabled'}> ${faTexto(r)}</label>`).join('')}<details><summary>Ver una respuesta posible</summary><p>${faTexto(a.modelo)}</p></details><p>${faEnlace(id)}</p></div>`}).join('')}
  ${Object.keys(porBloque).length>1?`<h2>Por bloque</h2>${faTabla({cab:['Bloque','Aciertos'],filas:Object.entries(porBloque).sort().map(([b,[x,y]])=>[b+' · '+blocks.find(z=>z.id===b).name,x+' de '+y])})}`:''}
  ${flojas.length?`<h2>Para repasar</h2>${flojas.slice(0,12).map(link).join('')}${flojas.length>12?`<p>Y ${flojas.length-12} más. Las preguntas están en <a href="#errores">tu lista de falladas</a>.</p>`:''}`:'<p class="bien">✓ Test perfecto.</p>'}
  <h2>Respuestas</h2><div class="quiz">${c.lista.map(([id,n],k)=>{const [p,o,b,porque]=ampliadas[id].test[n];return `<h3>${k+1}. ${faTexto(p)}</h3><p>${ok[k]?'<span class="bien">✓ Correcto.</span>':`<span class="mal">${c.resp[k]===null?'En blanco':'Incorrecto'}.</span>${c.resp[k]===null?'':' Dijiste «'+faTexto(o[c.resp[k]])+'».'}`} La buena es <strong>${faTexto(o[b])}</strong>. ${faTexto(porque)} ${faEnlace(id)}</p>`}).join('')}</div>
  <p class="actions"><a class="btn" href="#examenes/${t.cual}">Hacer otro →</a></p></article>`
  const marcas=[...main.querySelectorAll('.ex-criterio input')]
  marcas.forEach(m=>m.onchange=()=>{
    const n=calificar(bien,c.lista.length,marcas.filter(x=>x.checked).length,maximo),h=guardado().hechos
    $('#ex-n').textContent=coma(n)
    const mio=h.find(x=>x.fecha===fecha);if(mio){mio.nota=n;poner({hechos:h})}
  })
  scrollTo(0,0);main.focus({preventScroll:true})
}
seccion('examenes',{menu:'Exámenes',orden:5,tipos,leerTipo,componer,calificar,
  bloque:b=>leerTipo('b'+b.id)&&`<p class="mas"><a href="#examenes/b${b.id}">Examen del bloque →</a></p>`,
  ruta:i=>leerTipo('r'+i)&&`<p class="mas"><a href="#examenes/${leerTipo('r'+i).cual}">${leerTipo('r'+i).cual==='grado'?'Examen del grado':'Examen de la ruta'} →</a></p>`,
  pintar(ruta){
    if(!ruta)return inicio()
    if(ruta==='curso'){const c=guardado().curso;return c?conPreguntas(c,hacer):inicio()}
    const t=leerTipo(ruta);return t?portadilla(t):inicio()
  }})

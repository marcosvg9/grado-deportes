// Comprueba el plan, las fichas, el código y lo que se va a publicar. Uso: node build.mjs && node check.mjs
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {Script} from 'node:vm'

// Carga el código de la página hasta donde empieza a usar el navegador.
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const nombres='buscar,indiceBusqueda,blocks,routes,secciones,datosSecciones,ampliadas,resumen,reSiguiente,pasosDeRuta,temasDePaso,crearCopia,leerCopia,aplicarCopia,faAcierta,faTexto,faBloques,faCaducada'
const corte=script.indexOf('const $=s=>document.querySelector(s)')
assert(corte>0)
const {buscar,indiceBusqueda,blocks,routes,secciones,datosSecciones,ampliadas,resumen,reSiguiente,pasosDeRuta,temasDePaso,crearCopia,leerCopia,aplicarCopia,faAcierta,faTexto,faBloques,faCaducada}=new Function(
  // Las secciones usan estos nombres de app.js, que en las pruebas no se carga.
  script.slice(0,corte)+`\nconst topics=blocks.flatMap(b=>b.topics),ids=Object.keys(resumen.minutos).sort(),title=id=>topics.find(t=>t.id===id).name\nreturn {${nombres}}`)()

// ---------- Plan ----------
const temas=new Map(blocks.flatMap(b=>b.topics.map(t=>[t.id,t]))),ids=new Set(temas.keys()),plan=readFileSync('PLAN.md','utf8')
assert(plan.includes(`${ids.size} temas en ${blocks.length} bloques`),`El plan tiene ${ids.size} temas y su introducción dice otra cosa`)
const publicadas=Object.keys(ampliadas).sort()
assert.deepEqual([...plan.matchAll(/^- \[x\] (\d\d\.\d\d)/gm)].map(m=>m[1]).sort(),publicadas,'Las marcas [x] del plan no coinciden con las fichas que existen')
assert.deepEqual(Object.keys(resumen.minutos).sort(),publicadas)
for(const i of routes.keys()){
  assert(routes[i].every(Boolean),'Ruta incompleta: '+routes[i][0])
  const pasos=pasosDeRuta(i)
  assert(pasos.every(p=>p.includes('.')?ids.has(p):blocks.some(b=>b.id===p)),'Código desconocido en la ruta '+routes[i][0])
  const todos=pasos.flatMap(temasDePaso)
  assert.equal(new Set(todos).size,todos.length,'Tema repetido en la ruta '+routes[i][0])
}

// ---------- Fichas ----------
const palabras=x=>typeof x==='string'?x.split(/\s+/).length:x&&typeof x==='object'?Object.values(x).reduce((s,v)=>s+palabras(v),0):0
const cadenas=x=>typeof x==='string'?[x]:x&&typeof x==='object'?Object.values(x).flatMap(cadenas):[]
const esFecha=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s).toISOString().startsWith(s)
const manana=Date.now()+864e5
const comunes=['minutos','pregunta','clave','objetivos','requiere','abre','practica','abierta','resumen','vocabulario','test','fuentes']
const porTipo={deporte:['origen','hitos','reglas','tecnica','tactica','competiciones','cifras','vigentes'],tema:['desarrollo','debate']}
for(const [id,f] of Object.entries(ampliadas)){
  assert(ids.has(id),id+' no está en el plan')
  assert.equal(f.tipo,temas.get(id).tipo,id+': el tipo no coincide con el del plan')
  for(const k of [...comunes,...porTipo[f.tipo]])assert(f[k],id+' sin '+k)
  const texto=cadenas(f).join('\n') // solo los textos: en el JSON, [[1921, …]] parecería un enlace
  // Enlaces a otras fichas: tienen que existir en el plan y no apuntar a la propia.
  for(const otra of [...f.requiere,...f.abre,...[...texto.matchAll(/\[\[(.*?)\]\]/g)].map(m=>m[1])])assert(ids.has(otra)&&otra!==id,id+' enlaza '+otra)
  assert(f.objetivos.length>=3&&f.practica.preguntas.length>=2&&f.abierta.rubrica.length>=3&&f.abierta.modelo&&f.resumen.length>=3&&f.vocabulario.length>=5,id+': faltan elementos en un apartado común')
  // Fuentes: enlazadas, sin repetir y todas usadas. Los datos con fecha tienen que decir de cuál salen.
  assert(f.fuentes.length>=2,id+' necesita dos fuentes enlazadas')
  for(const [t,u] of f.fuentes)assert(t&&u?.startsWith('https://'),id+': fuente sin enlace: '+t)
  assert.equal(new Set(f.fuentes.map(x=>x[1])).size,f.fuentes.length,id+' repite una fuente')
  const datos=[...(f.cifras||[]),...(f.vigentes||[])],citadas=new Set([...datos.map(d=>d.f),...[...texto.matchAll(/\[\^(\d+)\]/g)].map(m=>+m[1])])
  for(const d of datos)assert(d.n&&typeof d.v==='string',id+': dato incompleto '+d.n)
  for(const n of citadas)assert(f.fuentes[n-1],`${id} cita la fuente ${n}, que no existe`)
  f.fuentes.forEach((x,i)=>{assert(citadas.has(i+1),`${id} no usa la fuente ${i+1}: ${x[0]}`)})
  for(const d of f.vigentes||[])assert(esFecha(d.revisada||'')&&Date.parse(d.revisada)<manana,`${id}: «${d.n}» necesita revisada:'AAAA-MM-DD', y no puede ser futura`)
  for(const d of f.cifras||[])assert(!d.revisada,`${id}: «${d.n}» lleva fecha, así que va en vigentes`)
  if(f.tipo==='deporte'){
    assert(f.hitos.length>=4&&f.hitos.every(([a,t],i,l)=>Number.isInteger(a)&&t&&(!i||a>=l[i-1][0])),id+': hitos desordenados o escasos')
    assert(f.origen.length>=2&&f.reglas.length>=3&&f.tecnica.length>=2&&f.tactica.length>=1&&f.cifras.length>=4,id+': falta contenido de deporte')
    assert(f.competiciones.length>=3&&f.competiciones.every(c=>c.n&&c.q&&c.c),id+': competiciones')
  }else assert(f.desarrollo.length>=3&&f.debate.probado.length>=2&&f.debate.discutido.length>=1,id+': falta contenido de tema')
  assert(f.test.length>=6,id+' necesita seis preguntas')
  for(const [pregunta,opciones,buena,porque] of f.test){
    assert(pregunta&&porque&&opciones[buena]&&opciones.length>=3,id+': '+pregunta)
    assert.equal(new Set(opciones).size,opciones.length,id+' repite una opción')
  }
  for(const e of f.ejercicios||[])assert(faAcierta(String(e.r).replace('.',','),e)&&e.pista&&e.sol,id+' ejercicio')
  // Formato: ninguna marca sin cerrar, ninguna raya larga y tablas y barras completas.
  assert(!/[—–]/.test(texto),id+' tiene una raya larga')
  for(const s of cadenas(f)){
    const pintado=faTexto(s).replace(/<[^>]*>/g,'')
    assert(!/\*|\[\[|undefined/.test(pintado),`${id}: marca sin cerrar en «${s.slice(0,60)}»`)
  }
  const revisar=x=>{
    if(!x||typeof x!=='object')return
    if(x.tabla)x.tabla.filas.forEach((r,i)=>assert.equal(r.length,x.tabla.cab.length,`${id}: fila ${i+1} de una tabla`))
    if(x.barras)for(const [t,v] of x.barras.filas)assert(v.length===x.barras.partes.length&&v.length<=3&&Math.abs(v.reduce((a,b)=>a+b,0)-100)<.5,`${id}: las barras de «${t}» no suman 100`)
    Object.values(x).forEach(revisar)
  }
  revisar(f)
  for(const s of [...(f.reglas||[]),...(f.tecnica||[]),...(f.tactica||[]),...(f.desarrollo||[])])assert(s.t&&faBloques(s.p),id)
  assert(palabras(f)>1100,`${id} es demasiado corta: ${palabras(f)} palabras`)
}
// La respuesta buena no puede delatarse por ser siempre la más larga. Con pocas preguntas el porcentaje no dice nada.
const tests=Object.values(ampliadas).flatMap(f=>f.test)
if(tests.length){
  const larga=tests.filter(([,o,b])=>o.every((x,i)=>i===b||x.length<o[b].length)).length/tests.length
  console.log(`La opción buena es la más larga en el ${Math.round(larga*100)} % de ${tests.length} preguntas.`)
  assert(larga<.55,'La opción buena es demasiado a menudo la más larga: '+larga)
}
// Ninguna ficha puede pedirse a sí misma a través de sus temas previos.
const visto={}
const seguir=(id,camino)=>{
  assert(visto[id]!==1,'Temas previos en círculo: '+[...camino,id].join(' → '))
  if(visto[id])return
  visto[id]=1
  ampliadas[id]?.requiere.forEach(otra=>seguir(otra,[...camino,id]))
  visto[id]=2
}
publicadas.forEach(id=>seguir(id,[]))

// ---------- Secciones ----------
for(const name of readdirSync('src/secciones',{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name)){
  assert(secciones[name]?.pintar,'La sección '+name+' no se ha registrado')
  const file=new URL('src/secciones/'+name+'/comprobar.mjs',import.meta.url)
  if(existsSync(file))await (await import(file)).default({ids,ampliadas,blocks,routes,secciones,datosSecciones,assert})
  console.log('Sección',name,'verificada.')
}

// ---------- Buscador, repaso y fechas ----------
const busca=q=>buscar(indiceBusqueda,q).map(r=>r.href)
if(ampliadas['07.13'])for(const q of ['triatlon','Triatlón','neopreno','gomez noya','drafting','07.13'])assert(busca(q).includes('07.13'),'El buscador no encuentra '+q)
assert(!busca('zzzz').length)
// Un repaso sube de nivel solo si ya tocaba, y un fallo vuelve al principio.
assert.deepEqual(reSiguiente(undefined,true,100),[0,100])
assert.deepEqual(reSiguiente([0,100],true,102),[0,100])
assert.deepEqual(reSiguiente([0,100],true,103),[1,103])
assert.deepEqual(reSiguiente([2,100],false,101),[0,101])
assert(!faCaducada('2026-01-01',Date.parse('2026-06-30'))&&faCaducada('2026-01-01',Date.parse('2026-08-01')))

// ---------- Copia de seguridad ----------
// Ida y vuelta, sin tocar otras webs del mismo dominio y sin perder nada si no cabe.
class Almacen{
  constructor(datos,limite=Infinity){this.m=new Map(Object.entries(datos));this.limite=limite}
  get length(){return this.m.size}
  key(i){return [...this.m.keys()][i]??null}
  getItem(k){return this.m.get(k)??null}
  removeItem(k){this.m.delete(k)}
  setItem(k,v){if(v.length>this.limite)throw Error('lleno');this.m.set(k,v)}
}
const K='grado-deportes-v1'
const copia=leerCopia(JSON.stringify(crearCopia(new Almacen({[K]:'{"01.01":true}',[K+'-abiertas']:'{"01.01":{"t":"Hola","r":[0]}}','grado-informatica-v1':'{}'}))))
assert.equal(Object.keys(copia.datos).length,2)
const destino=new Almacen({[K]:'{"02.02":true}','otra-web':'2'})
aplicarCopia(destino,copia)
assert.equal(destino.getItem(K),'{"01.01":true}');assert.equal(destino.getItem('otra-web'),'2')
const lleno=new Almacen({[K]:'{}'},5)
assert.throws(()=>aplicarCopia(lleno,copia));assert.equal(lleno.getItem(K),'{}')
for(const malo of ['x','{}','{"web":"grado-informatica","version":1,"datos":{}}','{"web":"grado-deportes","version":1,"datos":{"otra-web":"1"}}'])assert.throws(()=>leerCopia(malo))

// ---------- Lo que se publica ----------
const ligera=readFileSync('dist/index.html','utf8')
assert(ligera.length<400000,'La página inicial pesa demasiado: '+ligera.length)
new Script(ligera.split('<script>')[1].split('</script>')[0])
const partes=JSON.parse(ligera.match(/^const partes=(.+)$/m)[1])
assert.deepEqual(readdirSync('dist/partes').map(f=>'partes/'+f).sort(),Object.values(partes).map(p=>p.url).sort())
for(const {url} of Object.values(partes))new Script(readFileSync('dist/'+url,'utf8'))
for(const id of publicadas)assert(partes['b'+id.slice(0,2)])
for(const s of Object.values(resumen.secciones))assert([s.parte,...s.necesita].every(p=>partes[p]))
new Script(readFileSync('dist/sw.js','utf8'))
for(const f of ['icono.svg','icono-192.png','icono-512.png'])assert(existsSync('dist/iconos/'+f),'Falta '+f)
console.log(`${publicadas.length} de ${ids.size} fichas y ${Object.keys(partes).length} partes verificadas.`)

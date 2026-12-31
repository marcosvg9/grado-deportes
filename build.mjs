// Genera index.html (la web entera en un archivo) y dist/ (lo que se publica). Uso: node build.mjs
import {readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync, cpSync} from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
const read=file=>readFileSync(file,'utf8')
const NOMBRE='Deportes · Grado autodidacta'

// ---------- 1. El plan ----------
// Los títulos y las listas de PLAN.md son la única lista de temas. «(deporte)» al final marca la plantilla que usa.
const plan=read('PLAN.md'),blocks=[]
let area
for(const line of plan.split('\n')){
  if(/^## [IVX]+\. /.test(line))area=line.slice(3)
  const block=line.match(/^### (\d\d)\. (.+)$/)
  if(block)blocks.push({id:block[1],name:block[2],area,topics:[]})
  const topic=line.match(/^- \[.\] (\d\d\.\d\d) (.+?)( \(deporte\))?$/)
  if(topic)blocks.at(-1).topics.push({id:topic[1],name:topic[2],tipo:topic[3]?'deporte':'tema'})
}
const routes=plan.split('## Rutas de aprendizaje')[1].split('## Fases')[0].split('\n').filter(l=>l.startsWith('| ')).slice(1).map(l=>l.split('|').slice(1,4).map(x=>x.trim()))
// Los códigos tienen que ir seguidos: así un hueco o un número repetido no pasa desapercibido.
if(blocks.length!==17||blocks.some((b,i)=>+b.id!==i+1||b.topics.length<10||b.topics.some((t,n)=>t.id!==`${b.id}.${String(n+1).padStart(2,'0')}`))||!routes.length)throw Error('Revisa el formato del plan')
const topics=blocks.flatMap(b=>b.topics)

// ---------- 2. Fichas ----------
// Los archivos de src/bloques llaman a ampliar(). Se ejecutan aquí y a la web solo llegan los datos.
const context=vm.createContext({blocks,topics,ids:[]})
vm.runInContext(read('src/ampliadas.js'),context,{filename:'src/ampliadas.js'})
for(const file of readdirSync('src/bloques').filter(f=>/^\d\d\.js$/.test(f)).sort())
  vm.runInContext(read('src/bloques/'+file),context,{filename:'src/bloques/'+file})
// Evita que un texto con </script> o un salto de línea raro rompa la página.
const embed=json=>json.replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029')
const fichas=JSON.parse(vm.runInContext('JSON.stringify(ampliadas)',context))
const publicadas=Object.keys(fichas).sort()

// ---------- 3. Secciones ----------
// Una carpeta en src/secciones por cada una. Ver src/secciones/LEEME.md.
const sections=readdirSync('src/secciones',{withFileTypes:true}).filter(d=>d.isDirectory()).map(({name})=>{
  const dir='src/secciones/'+name+'/',data={}
  context.dato=(id,value)=>{
    if(Object.hasOwn(data,id))throw Error('Dato repetido en '+name+': '+id)
    data[id]=value
  }
  if(existsSync(dir+'datos'))for(const file of readdirSync(dir+'datos').filter(f=>f.endsWith('.js')).sort())
    vm.runInContext('{'+read(dir+'datos/'+file)+'\n}',context,{filename:dir+'datos/'+file})
  return {name,data,css:existsSync(dir+'estilo.css')?read(dir+'estilo.css'):'',js:`datosSecciones[${JSON.stringify(name)}]=${embed(JSON.stringify(data))}\n;(datos=>{\n${read(dir+'seccion.js')}\n})(datosSecciones[${JSON.stringify(name)}])`}
})

// ---------- 4. Buscador ----------
// Reúne todo el texto de un dato, menos lo que nadie buscaría. Quita también las llamadas a fuentes.
const lista=x=>typeof x==='string'?[x.replace(/\[\^\d+\]/g,'')]:Array.isArray(x)?x.flatMap(lista):x&&typeof x==='object'?Object.entries(x).flatMap(([k,v])=>['figura','fuentes','revisada','tipo'].includes(k)?[]:lista(v)):[]
const documentos=publicadas.map(id=>{
  const f=fichas[id],apartados=f.tipo==='deporte'?[...f.reglas,...f.tecnica,...f.tactica].map(s=>s.t):[...f.desarrollo.map(s=>s.t),...f.debate.discutido.map(x=>x[0])]
  return {href:id,titulo:topics.find(t=>t.id===id)?.name||id,apartados:[...apartados,f.practica.t],texto:lista(f).join(' ')}
})
for(const s of sections)for(const [id,x] of Object.entries(s.data))
  if(typeof x?.titulo==='string')documentos.push({href:s.name+'/'+id,titulo:x.titulo,apartados:(x.pasos||[]).map(p=>p.t).filter(Boolean),texto:lista(x).join(' ')})
vm.runInContext(read('src/buscador.js'),context,{filename:'src/buscador.js'})
context.documentos=documentos
const indice=embed(vm.runInContext('JSON.stringify(construirIndice(documentos))',context))

// ---------- 5. Código común y resumen ----------
const nucleo=['base','buscador','partes','secciones','progreso','repaso','ampliadas'].map(f=>read(`src/${f}.js`)).join('\n')
const datosBase=`const {blocks,routes}=${embed(JSON.stringify({blocks,routes}))}`
// Qué añade cada sección y dónde. Se calcula aquí para no tener que descargar las secciones al abrir la web.
const resumen=new Function(`${datosBase}
const partes={},resumen={secciones:{}}
${nucleo}
const topics=blocks.flatMap(b=>b.topics),ids=${JSON.stringify(publicadas)},title=id=>topics.find(t=>t.id===id).name,progress={},query='',pendingOnly=false,link=id=>id
const datosSecciones={},salida={}
let antes=[]
${sections.map(s=>s.js+`\nfor(const id of Object.keys(secciones).filter(id=>!antes.includes(id)))salida[id]='s-${s.name}'\nantes=Object.keys(secciones)`).join('\n')}
return Object.fromEntries(Object.entries(secciones).map(([id,s])=>[id,{menu:s.menu,orden:s.orden,parte:salida[id],necesita:s.necesita||[],
  bloque:s.bloque?Object.fromEntries(blocks.map(b=>[b.id,s.bloque(b)]).filter(x=>x[1])):{},
  ruta:s.ruta?Object.fromEntries(routes.map((r,i)=>[i,s.ruta(i,r[0])]).filter(x=>x[1])):{},
  fichas:s.ficha?ids.filter(id=>s.ficha(id)):[]}]))`)()
const datosResumen=`const resumen=${embed(JSON.stringify({secciones:resumen,minutos:Object.fromEntries(publicadas.map(id=>[id,fichas[id].minutos]))}))}`

// ---------- 6. Las dos versiones de la página ----------
// El tema se pone antes de pintar nada para que no haya un destello.
const temaInicial="try{var t=(JSON.parse(localStorage.getItem('grado-deportes-v1-tema'))||{}).tema}catch(e){}if(t==='oscuro'||t!=='claro'&&matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.dataset.tema='oscuro'"
const pagina=(cabecera,guion)=>`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${NOMBRE}</title>
<meta name="description" content="Grado autodidacta de Deportes: reglas, técnica, táctica, historia y datos de cada deporte, con test, repaso y exámenes.">
${cabecera}<style>${['style','estudio','ampliadas'].map(f=>read(`src/${f}.css`)).join('\n')}
${sections.map(s=>s.css).join('\n')}</style><body><script id="tema">${temaInicial}</script><a class="saltar" href="#contenido">Saltar al contenido</a><header></header><main id="contenido" tabindex="-1"></main><footer>${NOMBRE} · <a href="#acerca">Fuentes y método</a></footer>
<script>${guion}</script></body></html>`

// index.html lo lleva todo dentro. Se abre sin servidor y lo leen las pruebas. En la web se publica como completa.html.
const completa=pagina('',`${datosBase}
const partes={}
${datosResumen}
const indiceBusqueda=${indice}
${nucleo}
Object.assign(ampliadas,${embed(JSON.stringify(fichas))})
const datosSecciones={}
${sections.map(s=>s.js).join('\n')}
${read('src/app.js')}`)
writeFileSync('index.html',completa)

// dist es una página ligera y el contenido en partes. Cada parte lleva en el nombre la huella de su contenido.
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/partes',{recursive:true})
const partes={}
function parte(nombre,js){
  const url=`partes/${nombre}.${createHash('sha256').update(js).digest('hex').slice(0,10)}.js`
  writeFileSync('dist/'+url,js)
  partes[nombre]={url,bytes:Buffer.byteLength(js)}
}
for(const b of blocks){
  const suyas=publicadas.filter(id=>id.startsWith(b.id+'.'))
  if(suyas.length)parte('b'+b.id,`Object.assign(ampliadas,${embed(JSON.stringify(Object.fromEntries(suyas.map(id=>[id,fichas[id]]))))})`)
}
for(const s of sections)parte('s-'+s.name,s.js)
parte('buscar','indiceBusqueda='+indice)
const ligera=pagina(`<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="iconos/icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="iconos/icono-192.png"><meta name="theme-color" content="#14204a">
`,`${datosBase}
const partes=${JSON.stringify(partes)}
${datosResumen}
let indiceBusqueda
${nucleo}
const datosSecciones={}
${read('src/app.js')}`)
writeFileSync('dist/index.html',ligera)
writeFileSync('dist/completa.html',completa)
cpSync('src/iconos','dist/iconos',{recursive:true})
writeFileSync('dist/manifest.webmanifest',JSON.stringify({name:NOMBRE,short_name:'Deportes',lang:'es',start_url:'./',scope:'./',display:'standalone',background_color:'#f0f2f8',theme_color:'#14204a',
  icons:[{src:'iconos/icono-192.png',sizes:'192x192',type:'image/png'},{src:'iconos/icono-512.png',sizes:'512x512',type:'image/png'},{src:'iconos/icono-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}))
writeFileSync('dist/sw.js',read('src/sw.js').replace('/*PARTES*/',Object.values(partes).map(p=>JSON.stringify(p.url)).join(','))
  .replace('/*VERSION*/',createHash('sha256').update(ligera).digest('hex').slice(0,10)))
console.log(`${publicadas.length} de ${topics.length} fichas. Página inicial de ${Math.round(Buffer.byteLength(ligera)/1024)} KB y ${Object.keys(partes).length} partes.`)

// Pruebas del reparto de preguntas y de la nota. Las ejecuta check.mjs.
export default ({ids,secciones,assert,ampliadas,blocks,routes})=>{
  const {leerTipo,componer,calificar}=secciones.examenes
  const codigos=['grado',...blocks.map(b=>'b'+b.id),...routes.map((_,i)=>'r'+i)]
  for(const cual of codigos){
    const t=leerTipo(cual)
    if(!t)continue // sin fichas publicadas no hay examen
    const x=componer(t.fichas,t.preguntas,t.desarrollo),total=t.fichas.reduce((s,id)=>s+ampliadas[id].test.length,0)
    assert.equal(x.lista.length,Math.min(t.preguntas,total),cual)
    assert.equal(x.abiertas.length,Math.min(t.desarrollo,t.fichas.length),cual)
    assert.equal(new Set(x.lista.map(([id,n])=>id+':'+n)).size,x.lista.length,'Preguntas repetidas en '+cual)
    assert.equal(new Set(x.abiertas).size,x.abiertas.length,'Desarrollo repetido en '+cual)
    assert(x.lista.every(([id,n,o])=>ids.has(id)&&t.fichas.includes(id)&&o.length===ampliadas[id].test[n][1].length))
  }
  assert.equal(leerTipo('b99'),undefined)
  assert.deepEqual([calificar(20,20,4,4),calificar(10,20,0,4),calificar(0,20,2,4)],[10,3.5,1.5])
}

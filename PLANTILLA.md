# Plantilla de ficha

Cada bloque es un archivo `src/bloques/NN.js` con sus fichas, una llamada a `ampliar` por ficha. Hay dos plantillas. Las dos comparten la cabecera y el final. Solo cambia el centro.

`check.mjs` rechaza una ficha a la que le falte algún apartado obligatorio.

## Partes comunes

| Campo | Qué lleva | Mínimo |
|---|---|---|
| `tipo` | `'deporte'` o `'tema'`. Tiene que coincidir con el plan | |
| `minutos` | Tiempo de estudio | |
| `pregunta` | Una pregunta que despierte curiosidad | |
| `clave` | La idea que hay que recordar | |
| `objetivos` | Qué sabrás hacer al terminar | 3 |
| `requiere`, `abre` | Códigos de fichas previas y siguientes | |
| `practica` | Un caso para resolver, con respuestas razonadas | 2 preguntas |
| `ejercicios` | Cálculos que la web corrige (opcional) | |
| `abierta` | Pregunta larga con rúbrica y respuesta modelo | 3 criterios |
| `resumen` | Frases para repasar | 3 |
| `vocabulario` | Término y definición. Salen como tarjetas | 5 |
| `test` | Pregunta, opciones, posición de la buena y explicación | 6 |
| `fuentes` | Título y dirección `https://` | 2 enlazadas |

## Centro de una ficha de deporte

| Campo | Qué lleva | Mínimo |
|---|---|---|
| `origen` | Cómo nació y cómo cambió | |
| `hitos` | Años y hechos, en orden | 4 |
| `reglas` | Objetivo, espacio, duración, puntuación y faltas | |
| `tecnica` | Gestos básicos | |
| `tactica` | Decisiones durante la competición | |
| `competiciones` | Nombre, qué es y cada cuánto | 3 |
| `cifras` | Datos que **no** caducan pronto: medidas, distancias, límites | 4 |
| `vigentes` | Récords y campeones. Cada uno con su `revisada:'AAAA-MM-DD'` | |

## Centro de una ficha de tema

| Campo | Qué lleva | Mínimo |
|---|---|---|
| `desarrollo` | Apartados con título | 3 |
| `debate` | Qué está probado y qué se discute | 2 y 1 |
| `vigentes` | Igual que arriba, si hay datos que cambian | |

## Reglas para los datos

1. Cada elemento de `cifras` y `vigentes` lleva `f`, el número de la fuente que lo respalda, contando desde 1. Un número sin fuente no entra. En el texto, los datos se citan con `[^n]`, y toda fuente de la lista tiene que estar citada al menos una vez.
2. Lo que puede cambiar en una temporada va en `vigentes`, nunca suelto en el texto.
3. `revisada` es el día en que alguien abrió la fuente y comprobó el dato. No se cambia sin hacerlo.
4. A los seis meses la web avisa al lector y el flujo «Revisar enlaces» lo apunta en su informe.
5. Si dos fuentes no coinciden, se explica. Si no se ha podido comprobar, se omite.

## Ejemplo abreviado

```js
ampliar('NN.NN',{
tipo:'deporte',minutos:40,
pregunta:'¿…?',
clave:'La idea en dos frases, con **negrita** en lo importante.',
objetivos:['…','…','…'],
requiere:['07.01'],abre:['07.14'],
origen:['Un párrafo.','Otro párrafo.'],
hitos:[[1974,'Qué pasó.'],[2000,'Qué pasó después.']],
reglas:[{t:'Objetivo',p:['…']},{t:'Faltas y sanciones',p:[{lista:['…','…']}]}],
tecnica:[{t:'Un gesto',p:['…']}],
tactica:[{t:'Una decisión',p:['…']}],
competiciones:[{n:'Nombre',q:'Qué es y quién la organiza.',c:'Cada año'}],
cifras:[{n:'Longitud',v:'1.500 m',d:'Aclaración breve.',f:1}],
vigentes:[{n:'Campeona del mundo',v:'Nombre',d:'Año y lugar.',f:2,revisada:'AAAA-MM-DD'}],
practica:{t:'Título',p:['El caso.'],preguntas:[['Pregunta','Respuesta razonada']]},
ejercicios:[{p:'Enunciado',r:30,u:'km/h',tol:.1,pista:'…',sol:'…'}],
abierta:{p:'…',rubrica:['…','…','…'],modelo:'…'},
resumen:['…','…','…'],
vocabulario:[['Término','Definición']],
test:[['Pregunta',['Opción A','Opción B','Opción C'],1,'Por qué es la B.']],
fuentes:[['Reglamento de la federación','https://…'],['Otra fuente','https://…']]})
```

En el texto se admite `**negrita**`, `*cursiva*`, `x^{2}`, `[[07.13]]` para enlazar otra ficha, `[^3]` para citar la fuente 3 de la lista, y bloques `{lista:[…]}`, `{pasos:[[título, texto]]}`, `{tabla:{cab, filas, pie}}`, `{barras:{partes, filas, pie}}` para repartir un 100 % en tres partes como mucho y `{nota:'…'}`.

// Bloque 09 · Deportes de invierno
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('09.01',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se gana por cuatro centésimas después de dos kilómetros?',
clave:'Bajando por **la línea más corta que aún permita girar sin frenar**. El esquí alpino se corre contra el reloj, de uno en uno, entre puertas. Las diferencias son ridículas: en los Juegos de 2026 el descenso femenino se decidió por **cuatro centésimas**.',
objetivos:['Conocer las disciplinas.','Entender cómo funciona la Copa del Mundo.','Explicar un giro conducido.','Esquiar como aficionado con seguridad.'],
requiere:[],abre:['09.02','09.13'],
origen:[
'Esquiar es una forma muy antigua de moverse por la nieve. Como deporte, una prueba parecida al eslalon se corrió en **Oslo en 1886**.[^1] El esquí alpino nació cuando en los Alpes se adaptó la técnica nórdica a pendientes fuertes, con el **talón fijo**. El británico **Arnold Lunn** puso reglas a las carreras en los años veinte.',
'Es olímpico desde **1936**.[^1] España tuvo su gran día en Sapporo 1972: **Paquito Fernández Ochoa** ganó el eslalon. Su hermana **Blanca** logró el bronce en Albertville 1992, la primera medalla de invierno de una española. **María José Rienda** ganó seis pruebas de la Copa del Mundo.'],
hitos:[[1886,'Carrera parecida al eslalon en Oslo.'],[1936,'Entra en los Juegos.'],[1967,'Primera Copa del Mundo.'],[1972,'Oro de Paquito Fernández Ochoa.'],[1992,'Bronce de Blanca Fernández Ochoa.'],[2026,'Juegos de Milán-Cortina: primera medalla de invierno de Brasil.']],
reglas:[
{t:'Pasar las puertas',p:['Los dos esquís y los dos pies deben cruzar la línea entre los palos. Si te saltas una, **fuera**. Se puede rozar y tirar el palo, que lleva una articulación. El orden de salida importa, porque la pista se estropea.']},
{t:'Dos familias',p:['**Velocidad:** descenso y supergigante, a una sola manga. **Técnica:** gigante y eslalon, a dos mangas el mismo día. En la segunda, los treinta primeros salen **en orden inverso**, y el mejor baja el último. El detalle está en [[09.02]].']},
{t:'Copa del Mundo',p:['Unas cuarenta carreras por temporada. Ganar da **100 puntos**, el segundo 80, el tercero 60. Hay un globo de cristal **por disciplina** y otro general.']}],
tecnica:[
{t:'El canto hace el giro',p:['Un esquí moderno es más estrecho en el centro. Al inclinarlo sobre el **canto** se dobla y dibuja una curva solo. En un giro **conducido** deja dos rayas finas. En uno derrapado, una mancha de nieve, y eso frena.']},
{t:'El esquí de fuera',p:['Casi todo el peso va sobre el esquí **exterior** de la curva. Quien se echa hacia dentro por miedo pierde agarre. Las manos, delante y a la vista.']}],
tactica:[
{t:'Línea directa o redonda',p:['Ir recto hacia la puerta es más corto, pero obliga a un giro brusco. Empezar el giro **antes** de la puerta alarga un poco y conserva velocidad. Antes de correr, los atletas inspeccionan la pista despacio y la memorizan.']},
{t:'Arriesgar según el puesto',p:['En la segunda manga, quien va decimoquinto se juega poco y ataca. Quien va primero ve subir la presión durante una hora.']}],
competiciones:[
{n:'Juegos Olímpicos de Invierno',q:'Diez pruebas en 2026, con combinada por parejas.[^2]',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'En años impares.',c:'Cada dos años'},
{n:'Copa del Mundo',q:'Kitzbühel, Wengen y Adelboden son sus clásicas.',c:'De octubre a marzo'}],
cifras:[
{n:'Pruebas olímpicas en 2026',v:'10',d:'Cinco masculinas y cinco femeninas.',f:2},
{n:'Diferencia en el descenso femenino',v:'0,04 segundos',d:'Johnson sobre Aicher.',f:2},
{n:'Olímpico desde',v:'1936',d:'Con una combinada.',f:1},
{n:'Medallas suizas en 2026',v:'9',d:'De 30 entregadas.',f:2}],
vigentes:[
{n:'Campeón de la Copa del Mundo',v:'Marco Odermatt',d:'Temporada 2025-26. Quinto globo general.',f:3,revisada:'2026-12-31'},
{n:'Campeona de la Copa del Mundo',v:'Mikaela Shiffrin',d:'Temporada 2025-26. Sexto globo general.',f:3,revisada:'2026-12-31'},
{n:'Campeones olímpicos de eslalon',v:'Loïc Meillard y Mikaela Shiffrin',d:'2026.',f:2,revisada:'2026-12-31'}],
practica:{t:'El primer fin de semana',p:['Cuatro amigas van a esquiar por primera vez. Una propone «aprender bajando» por una pista azul.',{nota:'Casco, gafas, crema y guantes. Las fijaciones las regula un técnico según peso y nivel. Respeta las normas: quien va delante tiene prioridad. Si ves un accidente, clava los esquís cruzados más arriba y llama al 112. Para cuando estés cansada, no «una más».'}],preguntas:[
['¿Qué les aconsejas?',['**Dos horas de clase** en la zona de principiantes. Primero cuña, parar y levantarse. La azul, al día siguiente.']],
['¿Cuándo se hacen daño los principiantes?',['A última hora, con las piernas cansadas y la nieve removida. También cuando el esquí **no salta** porque la fijación va demasiado dura.']]]},
ejercicios:[
{p:'Un descenso dura 1 minuto y 51,61 segundos y mide unos 3.300 metros. ¿Qué velocidad media es en km/h?',r:106.4,u:'km/h',tol:.2,pista:'3.300 / 111,61 por 3,6.',sol:'29,57 × 3,6 = **106,4 km/h**. La longitud es un dato de ejemplo.'},
{p:'A 120 km/h, ¿cuántos metros son cuatro centésimas?',r:1.33,u:'m',tol:.01,pista:'33,3 × 0,04.',sol:'**1,33 metros**: menos que un esquí.'},
{p:'Una esquiadora gana tres carreras y es segunda en otra. ¿Cuántos puntos suma?',r:380,u:'puntos',tol:0,pista:'300 + 80.',sol:'**380 puntos**.'}],
abierta:{p:'Una estación inventada, a 1.500 metros, tiene cada año menos nieve. ¿Qué le aconsejarías?',
rubrica:['Parto de un dato del problema.','Comparo nieve artificial y otras opciones.','Pienso en los trabajadores.','Propongo plazos.'],
modelo:'La estación se llama Valdefrío y este ejemplo es inventado. Abría cien días al año y ahora abre sesenta, y la mitad con nieve fabricada. Mi consejo sería dejar de preguntarse cómo volver a los cien. La nieve artificial sirve para cubrir huecos, pero necesita frío, agua y electricidad, y las tres cosas empeoran cuando más falta hacen. Comprar más cañones es pagar por un problema que crece. Los usaría solo en la zona de principiantes y en el telesilla principal, los diez años que quedan de préstamo. Mientras tanto movería el negocio. El telesilla puede abrir en verano para andar y para bicicletas, los hoteles pueden vender otoño, que allí es precioso, y el club puede entrenar en pista seca. Lo más delicado son las personas. Hay monitores que llevan treinta inviernos. Les ofrecería formarse como guías de montaña, pagando la formación ahora, no cuando cerremos. Pondría una fecha para decidir: si en cinco años hay tres inviernos con menos de cincuenta días, se desmontan los remontes de abajo. Dolerá. Duele más enterarse en diciembre de que no hay temporada.'},
resumen:['Se corre de uno en uno contra el reloj.','Hay pruebas de velocidad y técnicas.','Un giro conducido no derrapa.','El peso va en el esquí exterior.','Odermatt y Shiffrin ganaron la Copa del Mundo 2025-26.','Las caídas llegan con el cansancio.'],
vocabulario:[['Canto','Borde metálico del esquí.'],['Manga','Cada una de las bajadas.'],['Puerta','Par de palos entre los que se pasa.'],['Globo de cristal','Trofeo de la Copa del Mundo.'],['Fijación','Pieza que une bota y esquí.'],['Inspección','Recorrido lento para memorizar la pista.']],
test:[
['¿Qué ocurre si te saltas una puerta?',['Sumas un segundo','Quedas eliminado','Nada'],1,'Hay que pasar todas.'],
['¿Sobre qué esquí va el peso en una curva?',['El exterior','El interior','Los dos por igual siempre'],0,'Da agarre.'],
['¿Cuántos puntos da ganar en la Copa del Mundo?',['25','80','100'],2,'El segundo suma 80.'],
['¿Quién ganó el oro olímpico español de 1972?',['Blanca Fernández Ochoa','Paquito Fernández Ochoa','María José Rienda'],1,'En eslalon.'],
['¿Qué pruebas se hacen a dos mangas?',['Gigante y eslalon','Descenso y supergigante','Todas'],0,'Las de velocidad, a una.'],
['¿Quién baja el último en la segunda manga?',['El más lento','Se sortea','El mejor de la primera'],2,'Se invierte el orden de los treinta.']],
fuentes:[
['Wikipedia. Esquí alpino','https://en.wikipedia.org/wiki/Alpine_skiing'],
['Wikipedia. Esquí alpino en los Juegos de 2026','https://en.wikipedia.org/wiki/Alpine_skiing_at_the_2026_Winter_Olympics'],
['Wikipedia. Copa del Mundo de esquí alpino 2025-26','https://en.wikipedia.org/wiki/2025%E2%80%9326_FIS_Alpine_Ski_World_Cup']]})

ampliar('09.02',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué casi nadie gana en descenso y en eslalon a la vez?',
clave:'Porque son oficios distintos. El **descenso** es valor, aire y kilos a más de 120 por hora. El **eslalon** son sesenta giros en menos de un minuto. El **gigante** está en medio y por eso se dice que es la base de todo.',
objetivos:['Comparar las cuatro disciplinas.','Explicar la posición aerodinámica.','Entender los esquís de cada una.','Conocer las lesiones más comunes.'],
requiere:['09.01'],abre:[],
desarrollo:[
{t:'Las cuatro, lado a lado',p:[{tabla:{cab:['Prueba','Idea','Mangas'],filas:[['Descenso','La más larga y rápida','1'],['Supergigante','Rápida, pero con giros amplios','1'],['Gigante','Giros grandes y seguidos','2'],['Eslalon','Giros cortos y palos sueltos','2']],pie:'En 2026 hubo además una combinada por parejas: una persona hacía el descenso y otra el eslalon.'}}]},
{t:'Descenso: el aire manda',p:['Son normales los **130 km/h**, y en pistas como Wengen se llega a **150**. El francés **Johan Clarey** pasó de **161** en 2013.[^1] A esa velocidad, levantar el cuerpo un palmo cuesta décimas. Se baja en **huevo**: espalda plana, manos delante y codos por dentro de las rodillas.','Es la única prueba con **entrenamientos oficiales** obligatorios. No se puede bajar a ciegas.']},
{t:'Los saltos también se entrenan',p:['En el aire no se acelera tanto como en el suelo. El truco es **adelantarse**: recoger las piernas antes del cambio de rasante para volar menos. Caer atrás, sobre las colas, es una de las causas típicas de rotura de rodilla.']},
{t:'Eslalon: pegar al palo',p:['Las puertas son un solo palo por lado y están tan juntas que se pasa **con los pies por dentro y el cuerpo por encima**. Por eso se golpean con las manos y las espinilleras. Los esquís son cortos, de alrededor de **165 centímetros** en hombres, para girar deprisa.']},
{t:'Gigante: la escuela',p:['Exige conducir el giro entero. Quien esquía bien en gigante se adapta mejor a lo demás. En los Juegos de 2026 lo ganaron **Lucas Pinheiro Braathen**, con la primera medalla de invierno de **Brasil**, y **Federica Brignone**, que volvía de una lesión grave.[^2]']},
{t:'Esquís y normas',p:['El reglamento fija largo mínimo, **radio** y altura de la bota sobre el esquí. Un radio grande obliga a girar más despacio. Se endureció para proteger rodillas, aunque después se suavizó en el gigante porque a los corredores les dolía la espalda.']},
{t:'Rodillas y redes',p:['La lesión más frecuente es la del **ligamento cruzado anterior**. Ayudan las redes, las escapatorias y los **airbags** que se hinchan en la caída. El reglamento cambia despacio, a menudo después de un accidente. El de **Lindsey Vonn** en el descenso de 2026 volvió a abrir el debate sobre cuándo se debe competir lesionada: corrió con el cruzado roto y acabó en el hospital.']}],
debate:{probado:['En descenso la resistencia del aire es decisiva.','Las pruebas técnicas se hacen a dos mangas.','La rodilla es la zona que más se lesiona de gravedad.'],
discutido:[['¿Hay que frenar el descenso?',['Trazar más curvas reduce la velocidad. Muchos corredores prefieren buena nieve y visibilidad: dicen que una pista más lenta pero revirada también rompe rodillas.']],['¿Sigue teniendo sentido el globo general?',['Obliga a correr de todo y premia la versatilidad. Como hay tantas carreras, casi nadie lo intenta ya, y acaba ganando quien domina dos o tres pruebas.']]]},
practica:{t:'Elegir esquís',p:['Un esquiador medio de 1,75 quiere comprar unos de competición de eslalon porque «son cortos y giran fácil».'],preguntas:[
['¿Se los recomiendas?',['No. Son **muy rígidos** y castigan cada error. Cansarán y no le dejarán ir tranquilo.']],
['¿Qué debería buscar?',['Unos de pista polivalentes, algo por debajo de su estatura y con **radio medio**, de unos 14 a 16 metros.','Y alquilar antes dos modelos un mismo día.']]]},
ejercicios:[
{p:'La resistencia del aire crece con el cuadrado de la velocidad. ¿Cuántas veces mayor es a 150 que a 100 km/h?',r:2.25,u:'veces',tol:0,pista:'1,5 al cuadrado.',sol:'**2,25 veces**.'},
{p:'Un eslalon tiene 60 puertas y dura 50 segundos. ¿Cuántos giros por segundo son?',r:1.2,u:'giros/s',tol:0,pista:'Divide.',sol:'**1,2 giros por segundo**.'},
{p:'Un giro con radio de 20 metros a 72 km/h, ¿cuántas veces la gravedad hace sentir? Usa v² / (r × 9,8).',r:2.04,u:'g',tol:.02,pista:'20 m/s al cuadrado.',sol:'400 / 196 = **2,04 veces la gravedad**, sin contar la pendiente.'}],
abierta:{p:'Una esquiadora inventada, con el cruzado roto, quiere correr la final dentro de diez días. Aconséjala.',
rubrica:['Escucho lo que significa la carrera para ella.','Explico los riesgos sin asustar.','Separo su decisión y la del equipo.','Propongo condiciones claras.'],
modelo:'Marta, sé lo que has esperado este día y no voy a decirte que es solo una carrera. Te cuento lo que yo miraría. Sin ese ligamento puedes andar y hasta esquiar suave, pero la rodilla puede girar sola cuando aterrices. Si eso pasa a cien por hora, ya no hablamos del ligamento. Hablamos del menisco y del cartílago, que son los que te dejarán o no subir escaleras a los cincuenta. También hay gente que ha corrido así y ha terminado de pie. Las dos cosas son verdad. La decisión es tuya en lo que toca a tu cuerpo. La del equipo es otra: la médica puede decir que no te da el alta y eso no se negocia, aunque llores. Te propongo un trato. El martes, saltos en el gimnasio y comparar las dos piernas. Si la mala llega al noventa por ciento, el jueves entrenas en pista. Si en el entrenamiento te guardas en un solo giro, no corres, porque correr con miedo es lo más peligroso. Y que lo decidamos antes, con la cabeza fría. No te lo preguntes en la caseta de salida: allí siempre dirás que sí.'},
resumen:['El descenso depende del aire y el valor.','El eslalon exige rapidez de pies.','El gigante es la base técnica.','Los saltos se absorben, no se buscan.','La rodilla es la gran preocupación.','Los esquís de competición no son para todo el mundo.'],
vocabulario:[['Huevo','Postura agachada contra el aire.'],['Radio','Medida de la curva que dibuja un esquí.'],['Combinada','Suma de descenso y eslalon.'],['Cola','Parte trasera del esquí.'],['Absorber','Doblar las piernas para no volar.']],
test:[
['¿Qué prueba tiene entrenamientos oficiales obligatorios?',['El eslalon','El descenso','El gigante'],1,'Por seguridad.'],
['¿Cómo se pasa el palo en eslalon?',['Pies por dentro y cuerpo por encima','Rodeándolo con todo el cuerpo','Saltándolo'],0,'Por eso se golpea.'],
['¿Qué país ganó en 2026 su primera medalla de invierno?',['España','Italia','Brasil'],2,'Con Pinheiro Braathen en gigante.'],
['¿Qué conviene al llegar a un salto en descenso?',['Impulsarse','Absorberlo','Levantarse'],1,'Cuanto menos vuelo, mejor.'],
['¿Cuál es la lesión grave más típica?',['El ligamento cruzado','La clavícula','El codo'],0,'En la rodilla.'],
['¿Qué velocidad superó Johan Clarey en 2013?',['100 km/h','130 km/h','161 km/h'],2,'En Wengen.']],
fuentes:[
['Wikipedia. Descenso','https://en.wikipedia.org/wiki/Downhill_(ski_competition)'],
['Wikipedia. Esquí alpino en los Juegos de 2026','https://en.wikipedia.org/wiki/Alpine_skiing_at_the_2026_Winter_Olympics']]})

ampliar('09.03',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se sube una cuesta con unos esquís que resbalan?',
clave:'Con dos soluciones. En **clásico**, el centro del esquí agarra al pisarlo fuerte, gracias a la cera o a una piel. En **libre**, se empuja de lado, como patinando. El esquí de fondo usa brazos, piernas y tronco a la vez y exige tanta resistencia como cualquier deporte conocido.',
objetivos:['Distinguir clásico y libre.','Conocer los formatos.','Entender qué hace la cera.','Empezar sin agotarse.'],
requiere:[],abre:['09.04','09.08','09.13'],
origen:[
'En Escandinavia se esquía desde hace miles de años para cazar y viajar. Las primeras carreras conocidas son militares, del siglo XVIII. Estuvo en los primeros Juegos de Invierno, en **Chamonix 1924**. La gran popular es la **Vasaloppet** sueca, de noventa kilómetros.',
'Hasta los años ochenta todo era paso clásico. Entonces algunos empezaron a empujar de lado, como había hecho ya el finlandés **Pauli Siitonen** en carreras largas.[^1] Era más rápido. En lugar de prohibirlo, se crearon **dos estilos**. En 2026, el noruego **Johannes Høsflot Klæbo** ganó **las seis pruebas masculinas** de los Juegos.[^2]'],
hitos:[[1922,'Primera Vasaloppet.'],[1924,'En los primeros Juegos de Invierno.'],[1952,'Primera prueba olímpica femenina.'],[1985,'Se separan clásico y libre.'],[2002,'Esprint olímpico.'],[2026,'Seis oros de Klæbo y mismas distancias para mujeres y hombres.']],
reglas:[
{t:'Dos estilos',p:['En **clásico** los esquís van paralelos por dos huellas marcadas; no se puede patinar. En **libre** vale todo, y todo el mundo patina. Cada prueba tiene su estilo asignado y hay jueces que lo vigilan.']},
{t:'Los formatos',p:[{tabla:{cab:['Prueba','Cómo es'],filas:[['10 km','Salidas separadas, contra el reloj'],['Skiatlón, 20 km','Mitad clásico y mitad libre, con cambio de esquís'],['50 km','Salida en grupo'],['Esprint','Clasificación y series de seis'],['Relevos 4 x 7,5','Dos clásicos y dos libres']],pie:'Programa olímpico de 2026, [^2].'}},'En 2026, por primera vez, **mujeres y hombres** corrieron las mismas distancias.']},
{t:'Material',p:['Los bastones no pueden superar cierta proporción de la altura. Las ceras con **flúor** están prohibidas en competición y se analizan los esquís en la salida.']}],
tecnica:[
{t:'El paso alterno',p:['Se empuja hacia abajo y atrás con una pierna mientras el brazo contrario tira del bastón. El momento clave es **deslizar sobre un solo esquí** sin perder el equilibrio.']},
{t:'El doble bastón',p:['Los dos brazos a la vez y el tronco que cae encima. En recorridos llanos hay quien compite en clásico **sin cera de agarre**, solo con brazos. Por eso se han marcado zonas donde está prohibido.']},
{t:'Patinar',p:['Un esquí empuja en V mientras el otro desliza. Cuanto más llano, menos se abre la V. En subida se abre y se aumenta la frecuencia.']}],
tactica:[
{t:'Ir detrás y esperar',p:['A 25 por hora se ahorra bastante a rueda. Los grupos se deciden en la última subida. Klæbo se hizo famoso por **correr cuesta arriba** sobre los esquís.']},
{t:'La apuesta de la cera',p:['Si nieva o sube la temperatura a mitad de carrera, lo que iba bien deja de ir. Se puede **cambiar de esquís** en los 50 kilómetros: se pierden unos segundos y quizá se gana un minuto.']}],
competiciones:[
{n:'Juegos Olímpicos de Invierno',q:'Doce pruebas.',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'Junto a saltos y combinada.',c:'Años impares'},
{n:'Copa del Mundo',q:'Con el Tour de Ski en Navidad.',c:'De noviembre a marzo'},
{n:'Marxa Beret',q:'La gran popular española, en el valle de Arán.',c:'Cada invierno'}],
cifras:[
{n:'Oros de Klæbo en 2026',v:'6 de 6',d:'Todas las pruebas masculinas.',f:2},
{n:'50 km clásico masculino',v:'2.06.44,8',d:'Tiempo del ganador.',f:2},
{n:'50 km clásico femenino',v:'2.16.28,2',d:'Ebba Andersson.',f:2},
{n:'Pruebas en 2026',v:'12',d:'Seis por categoría.',f:2}],
vigentes:[
{n:'Campeón olímpico de 50 km',v:'Johannes Høsflot Klæbo',d:'2026.',f:2,revisada:'2026-12-31'},
{n:'Campeona olímpica de 50 km',v:'Ebba Andersson',d:'2026, con Suecia.',f:2,revisada:'2026-12-31'},
{n:'Campeona olímpica de 10 km y skiatlón',v:'Frida Karlsson',d:'2026, con Suecia.',f:2,revisada:'2026-12-31'}],
practica:{t:'De correr a esquiar',p:['Una corredora popular quiere probar el fondo. Cree que aguantará veinte kilómetros el primer día.',{nota:'Ropa por capas y sin algodón. Agua, aunque haga frío. El aire muy frío y seco puede dar tos o broncoespasmo: si tienes asma, consulta y calienta despacio.'}],preguntas:[
['¿Qué le dices?',['Que **cinco** ya son muchos. Tiene pulmones, pero no equilibrio, y gastará el doble.']],
['¿Por qué estilo empieza?',['Por **clásico**, en la huella. Se parece a andar y da confianza. Una hora de clase vale por una semana de caídas.']]]},
ejercicios:[
{p:'Klæbo hizo 50 kilómetros en 2 horas, 6 minutos y 45 segundos. ¿Qué velocidad media es?',r:23.7,u:'km/h',tol:.05,pista:'2,1125 horas.',sol:'50 / 2,1125 = **23,7 km/h**.'},
{p:'Andersson tardó 2.16.28 y la segunda 2.18.44. ¿Cuántos segundos de diferencia hubo?',r:136,u:'s',tol:1,pista:'2 minutos y 16 segundos.',sol:'**136 segundos**.'},
{p:'Cambiar de esquís cuesta 25 segundos y mejora 2 segundos por kilómetro. ¿Cuántos kilómetros hacen falta para recuperarlo?',r:12.5,u:'km',tol:0,pista:'Divide.',sol:'**12,5 kilómetros**.'}],
abierta:{p:'Explica a un grupo de corredores por qué el fondo puede ser un buen complemento de invierno.',
rubrica:['Comparo el impacto.','Señalo una diferencia que les costará.','Propongo una semana realista.','Evito prometer marcas.'],
modelo:'Os propongo cambiar un rodaje por semana durante enero y febrero. La primera razón es que no hay golpe. El pie desliza, así que las rodillas y las tibias descansan mientras el corazón trabaja igual o más. La segunda es que usaréis los brazos y la espalda, que en carrera van de paseo. Ahora, lo que os va a costar. Vuestro ego. El primer día os adelantará un señor de setenta años hablando por teléfono, porque sabe deslizar y vosotros no. No intentéis ganarle: miradle los pies. Una semana razonable sería martes de series corriendo, jueves de rodaje suave, y sábado o domingo hora y media de esquí tranquilo, con la primera media hora solo de técnica. Quien tenga prueba en marzo que no quite las series, porque el esquí no enseña a las piernas a aguantar el asfalto. No os prometo que vayáis a mejorar la marca. Os prometo llegar a primavera con menos dolores y con ganas de correr, que a estas alturas del año me parece bastante. Y el bocadillo de después sabe mejor que en el parque. Eso está comprobado.'},
resumen:['Hay dos estilos: clásico y libre.','En clásico el esquí agarra en el centro.','Las ceras con flúor están prohibidas.','En 2026 se igualaron las distancias.','Klæbo ganó las seis pruebas.','Se empieza por clásico y con poca distancia.'],
vocabulario:[['Huella','Carril marcado en la nieve.'],['Skiatlón','Carrera con los dos estilos.'],['Doble bastón','Empuje con los dos brazos a la vez.'],['Cera de agarre','La que permite impulsarse en clásico.'],['Paso alterno','Brazo y pierna contrarios, como al andar.']],
test:[
['¿En qué estilo se patina?',['En clásico','En libre','En ninguno'],1,'En clásico está prohibido.'],
['¿Cuántos oros ganó Klæbo en 2026?',['Seis','Tres','Cinco'],0,'Todas las pruebas masculinas.'],
['¿Qué cera está prohibida?',['La de agarre','La de parafina','La que lleva flúor'],2,'Se controla en la salida.'],
['¿Qué es un skiatlón?',['Esquí y natación','Una carrera con los dos estilos','Un relevo mixto'],1,'Se cambia de esquís a la mitad.'],
['¿Por qué estilo conviene empezar?',['Por clásico','Por esprint','Por libre en cuesta'],0,'Se parece a andar.'],
['¿Cómo es la salida de los 10 km olímpicos?',['En grupo','Por parejas','Separada, contra el reloj'],2,'De uno en uno.']],
fuentes:[
['Wikipedia. Esquí de fondo','https://en.wikipedia.org/wiki/Cross-country_skiing_(sport)'],
['Wikipedia. Esquí de fondo en los Juegos de 2026','https://en.wikipedia.org/wiki/Cross-country_skiing_at_the_2026_Winter_Olympics']]})

ampliar('09.04',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué vuelan más lejos con los esquís en V?',
clave:'Porque así el cuerpo y los esquís forman **un ala más ancha**. En los saltos se baja una rampa, se empuja en un instante y se **planea**. Gana la suma de distancia y estilo. En la **combinada nórdica**, ese salto decide con qué ventaja sales a esquiar diez kilómetros.',
objetivos:['Explicar las fases del salto.','Calcular puntos por distancia.','Entender la compensación por viento.','Conocer el sistema Gundersen.'],
requiere:['09.03'],abre:[],
origen:[
'Los saltos nacieron en **Noruega** en el siglo XIX. Son olímpicos desde **1924**, igual que la combinada.[^1] Las mujeres tuvieron que esperar a **2014** para saltar en los Juegos.',
'En 1985 el sueco **Jan Boklöv** empezó a abrir los esquís en **V**. Los jueces le quitaban puntos por feo, pero volaba más, y todos acabaron copiándole. En España quedan pocos saltadores y trampolines. El de la Tuca, en Vielha, está abandonado.'],
hitos:[[1924,'Saltos y combinada en los primeros Juegos de Invierno.'],[1985,'Boklöv prueba el estilo en V.'],[2009,'Se empieza a compensar el viento y la salida.'],[2014,'Primera prueba olímpica femenina de saltos.'],[2021,'Primer Mundial femenino de combinada.'],[2026,'Las mujeres saltan también en trampolín grande en los Juegos.']],
reglas:[
{t:'El punto K',p:['Es la distancia de referencia. En un trampolín normal está hacia los **90 metros** y en uno grande, hacia los **120**. Caer justo ahí da **60 puntos**. Cada metro de más o de menos vale **2 puntos** en el normal y **1,8** en el grande.[^1]']},
{t:'El estilo',p:['Cinco jueces dan hasta **20 puntos**. Se quitan la nota más alta y la más baja.[^1] Se valora volar quieto y aterrizar en **telemark**: un pie delante del otro, rodilla doblada y brazos abiertos.']},
{t:'Viento y puerta',p:['El viento **de cara** sostiene y da más metros, así que **resta** puntos. El de cola, suma. También se compensa si la salida se baja o se sube de altura. Ese sistema es de **2009**.[^1]']},
{t:'La combinada',p:['Primero se salta y después se corren **diez kilómetros** de fondo. Los puntos se convierten en segundos: el mejor saltador sale primero y los demás detrás. Es el sistema **Gundersen**.[^2] Quien cruza la meta en primer lugar, gana.']}],
tecnica:[
{t:'La rampa y el empuje',p:['Se baja agachado a unos **90 km/h**. El empuje dura **tres décimas** y debe acabar justo en el borde. Adelantarse o retrasarse unas centésimas cuesta diez metros.']},
{t:'El vuelo',p:['El cuerpo se echa hacia delante, casi tocando los esquís, y luego **no se hace nada**. Las manos corrigen. Cualquier movimiento brusco rompe el equilibrio.']}],
tactica:[{t:'Esperar el semáforo',p:['El entrenador baja una bandera cuando el viento conviene, dentro del tiempo permitido. En combinada hay dos perfiles: el que salta mucho y **huye** y el que corre mucho y **caza**.']}],
competiciones:[
{n:'Cuatro Trampolines',q:'Cuatro pruebas entre Alemania y Austria.',c:'De Navidad a Reyes'},
{n:'Juegos Olímpicos',q:'Trampolín normal, grande y equipos.',c:'Cada cuatro años'},
{n:'Vuelos de esquí',q:'Trampolines gigantes, con saltos de más de 200 metros.',c:'Cada temporada'},
{n:'Mundial de Esquí Nórdico',q:'Saltos, combinada y fondo.',c:'Años impares'}],
cifras:[
{n:'Puntos por caer en el punto K',v:'60',d:'En trampolín normal y grande.',f:1},
{n:'Nota máxima de cada juez',v:'20',d:'Cuentan tres de cinco.',f:1},
{n:'Ventaja del oro femenino en trampolín normal',v:'1,1 puntos',d:'Strøm sobre Prevc en 2026.',f:3},
{n:'Oros de Oftebro en 2026',v:'3',d:'Las tres pruebas de combinada.',f:4}],
vigentes:[
{n:'Campeón olímpico en trampolín grande',v:'Domen Prevc',d:'2026, con Eslovenia.',f:3,revisada:'2026-12-31'},
{n:'Campeona olímpica en los dos trampolines',v:'Anna Odine Strøm',d:'2026, con Noruega.',f:3,revisada:'2026-12-31'},
{n:'Campeón olímpico de combinada nórdica',v:'Jens Lurås Oftebro',d:'2026, en los dos formatos.',f:4,revisada:'2026-12-31'}],
practica:{t:'Un deporte sin mujeres en los Juegos',p:['En 2026, la combinada nórdica fue el único deporte olímpico de invierno sin prueba femenina. El comité alegó que compiten pocos países.'],preguntas:[
['¿Qué problema tiene ese argumento?',['Es un **círculo**: sin Juegos no hay dinero, y sin dinero los países no forman equipos.']],
['¿Qué solución verías?',['Dar plazo y apoyo: una prueba con pocas plazas y **cuotas repartidas** entre hombres y mujeres, con revisión a los ocho años.','También cabe quitar la masculina, y por eso el deporte está en peligro.']]]},
ejercicios:[
{p:'En un trampolín con K 120, alguien cae a 132 metros. ¿Cuántos puntos de distancia logra?',r:81.6,u:'puntos',tol:0,pista:'60 + 12 × 1,8.',sol:'60 + 21,6 = **81,6 puntos**.'},
{p:'Los jueces dan 18,5; 19; 18; 19,5 y 18,5. ¿Cuántos puntos de estilo son?',r:56,u:'puntos',tol:0,pista:'Quita 18 y 19,5.',sol:'18,5 + 19 + 18,5 = **56 puntos**.'},
{p:'En combinada, 15 puntos equivalen a un minuto. Si pierdes 24 puntos, ¿cuántos segundos después sales?',r:96,u:'s',tol:0,pista:'4 segundos por punto.',sol:'24 × 4 = **96 segundos**.'}],
abierta:{p:'Describe un salto como si fueras quien salta, sin usar la palabra «miedo».',
rubrica:['Sigo el orden de las fases.','Uso detalles físicos.','El tiempo se nota en la escritura.','Cumplo la restricción.'],
modelo:'Arriba hay una barra fría y estoy sentada en ella. Debajo, la rampa. Debajo de la rampa, una ciudad pequeña con las luces encendidas. Mi entrenador tiene la bandera en alto. Me ajusto el guante izquierdo, que ya estaba ajustado. La bandera baja. Me suelto. Los primeros metros son lentos y luego las huellas de hielo empiezan a sonar, un zumbido que sube de tono. Voy agachada, con el pecho en los muslos y los brazos atrás. No pienso en volar. Pienso en los pies, enteros en el suelo. El borde llega. Empujo. Y se acaba el ruido. Esto es lo que nadie me creyó cuando lo conté: arriba hay silencio. El aire se pone duro, se puede una apoyar en él. Tengo la cara cerca de las puntas de los esquís y no hago nada, que es lo más difícil que sé hacer. Cuento dos, tres, cuatro. La línea roja pasa por debajo. Ahora sí, el suelo sube rápido. Un pie delante, el otro detrás, abro los brazos. El golpe me recorre la espalda. Vuelve el ruido, todo a la vez. Ciento veintiséis, dice alguien. Respiro.'},
resumen:['Cuentan la distancia y el estilo.','El punto K da 60 puntos.','El viento de cara ayuda y por eso resta.','La V se puntuaba mal al principio y acabó imponiéndose.','En combinada, el salto decide la salida.','La combinada no tuvo prueba olímpica femenina en 2026.'],
vocabulario:[['Punto K','Distancia de referencia del trampolín.'],['Telemark','Aterrizaje con un pie delante.'],['Puerta','Altura desde la que se sale.'],['Gundersen','Salida según el resultado del salto.'],['Vuelos','Saltos en trampolines gigantes.']],
test:[
['¿Por qué se abren los esquís en V?',['Por estética','Para tener más superficie que sostiene','Para frenar'],1,'Hacen de ala.'],
['¿Qué viento resta puntos?',['El de cara','El de cola','El lateral siempre'],0,'Porque ayuda a volar.'],
['¿Cuántos puntos da caer en el punto K de un trampolín grande?',['100','20','60'],2,'Después se suma o resta por metro.'],
['¿Quién sale primero en la parte de fondo de la combinada?',['El mejor esquiador','El mejor saltador','Se sortea'],1,'Es el sistema Gundersen.'],
['¿Cómo se aterriza bien?',['En telemark','En cuclillas','Con los pies juntos'],0,'Da más nota.'],
['¿Cuándo saltaron las mujeres en los Juegos por primera vez?',['En 1924','En 2026','En 2014'],2,'En Sochi.']],
fuentes:[
['Wikipedia. Saltos de esquí','https://en.wikipedia.org/wiki/Ski_jumping'],
['Wikipedia. Combinada nórdica','https://en.wikipedia.org/wiki/Nordic_combined'],
['Wikipedia. Saltos en los Juegos de 2026','https://en.wikipedia.org/wiki/Ski_jumping_at_the_2026_Winter_Olympics'],
['Wikipedia. Combinada en los Juegos de 2026','https://en.wikipedia.org/wiki/Nordic_combined_at_the_2026_Winter_Olympics']]})

ampliar('09.05',{
tipo:'deporte',minutos:40,
pregunta:'¿Qué hace un deporte con seis deportes dentro?',
clave:'Compartir los esquís y poco más. En el **esquí acrobático** hay pruebas que puntúan jueces, como los saltos o el *slopestyle*, y una carrera de cuatro a la vez, el **esquí cross**. Nació como rebeldía contra las normas del alpino y acabó teniendo su propio reglamento.',
objetivos:['Distinguir las modalidades.','Saber cómo se puntúan.','Entender qué es un giro de 1.080.','Valorar el riesgo.'],
requiere:['09.01'],abre:['09.07'],
origen:[
'En los años sesenta y setenta, esquiadores de Estados Unidos hacían piruetas en la nieve como parte de un espectáculo. Lo llamaban *hot dog*. Había incluso una modalidad de **baile** con música, que no sobrevivió.',
'Los **baches** fueron olímpicos en **1992** y los **saltos**, en **1994**. En **2014** entraron el *halfpipe* y el *slopestyle*.[^1] En 2026 se añadieron los **baches en paralelo**. España tiene a **Javier Lliso**, bronce mundial en *big air* en 2021, y a **Thibault Magnin**.'],
hitos:[[1988,'Deporte de exhibición en Calgary.'],[1992,'Baches, prueba olímpica.'],[1994,'Saltos, prueba olímpica.'],[2010,'Esquí cross en los Juegos.'],[2014,'Halfpipe y slopestyle.'],[2022,'Big air y saltos por equipos.'],[2026,'Baches en paralelo.']],
reglas:[
{t:'Las modalidades',p:[{tabla:{cab:['Prueba','En qué consiste'],filas:[['Baches','Bajar entre montículos con dos saltos'],['Saltos','Una rampa y piruetas'],['Slopestyle','Barandillas y varios saltos'],['Halfpipe','Medio tubo de nieve'],['Big air','Un solo salto enorme'],['Cross','Carrera de cuatro con curvas y saltos']],pie:'Modalidades olímpicas, [^1].'}}]},
{t:'Cómo se puntúa',p:['En **baches** cuentan los giros, los saltos y el **tiempo**. En **saltos**, la nota se multiplica por la **dificultad**. En las demás, los jueces dan una **impresión general** de 0 a 100: altura, dificultad, ejecución y variedad.']},
{t:'El cross',p:['Cuatro salen a la vez y pasan **los dos primeros**. El contacto ligero se tolera; empujar o cerrar el paso, no. No hay notas: gana quien llega antes.']}],
tecnica:[
{t:'Contar los grados',p:['Un giro completo son 360 grados. Un **1.080** son tres vueltas. Si además el eje se inclina, hay volteretas mezcladas: *cork*, *bio*. Salir o caer **de espaldas** se llama *switch* y sube la dificultad.']},
{t:'Baches: las rodillas como muelles',p:['El pecho va quieto y mirando abajo. Las rodillas suben y bajan para **tragarse** cada montículo. Los esquís, siempre juntos.']}],
tactica:[
{t:'Primera segura, segunda valiente',p:['Cuenta la **mejor bajada** de dos o tres. Lo habitual es asegurar una nota decente y luego arriesgar. En *big air* se suman dos saltos **distintos**, así que no basta con uno bueno.']},
{t:'En cross, salir bien',p:['El primero elige la línea. El segundo aprovecha el rebufo y espera un error. El último, entre tanto, esquiva caídas ajenas.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Quince pruebas en 2026.[^2]',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'Con el snowboard.',c:'Años impares'},
{n:'X Games',q:'El escaparate comercial.',c:'Cada invierno'},
{n:'Copa del Mundo',q:'Por modalidades.',c:'Cada temporada'}],
cifras:[
{n:'Pruebas olímpicas en 2026',v:'15',d:'Siete masculinas, siete femeninas y una mixta.',f:2},
{n:'Medallas de China en 2026',v:'9',d:'La que más, aunque Estados Unidos igualó en oros.',f:2},
{n:'Desempate en baches masculinos',v:'83,71 y 83,71',d:'Woods-Topalovic y Kingsbury empataron a puntos.',f:2},
{n:'Colina de aterrizaje en saltos',v:'de 34 a 39 grados',d:'Más inclinada que una pista negra.',f:1}],
vigentes:[
{n:'Campeón olímpico de slopestyle',v:'Birk Ruud',d:'2026, con Noruega.',f:2,revisada:'2026-12-31'},
{n:'Campeón olímpico de halfpipe',v:'Alex Ferreira',d:'2026, con Estados Unidos.',f:2,revisada:'2026-12-31'},
{n:'Campeones olímpicos de saltos',v:'Wang Xindi y Xu Mengtao',d:'2026, con China.',f:2,revisada:'2026-12-31'}],
practica:{t:'El primer módulo',p:['Tu hermano de dieciséis años quiere saltar en el *snowpark*. Ha visto vídeos y quiere probar un 360.',{nota:'Casco siempre. Primero se mira el módulo entero y se avisa antes de entrar. Nunca te pares en una recepción. Un golpe en la cabeza acaba el día, aunque se encuentre bien.'}],preguntas:[
['¿Qué orden le propones?',['Salto recto **pequeño**, diez veces. Después 180 y caer de espaldas. El 360, en una **cama elástica** o un *airbag* antes que en nieve.']],
['¿Cómo sabe si va a la velocidad correcta?',['Mirando a otros del mismo peso y haciendo una **pasada sin saltar**. Quedarse corto es lo que más lesiona.']]]},
ejercicios:[
{p:'¿Cuántas vueltas completas son 1.620 grados?',r:4.5,u:'vueltas',tol:0,pista:'Entre 360.',sol:'**4,5 vueltas**: se cae al revés de como se salió.'},
{p:'Un salto de saltos tiene 27,0 puntos de jueces y un coeficiente de 4,425. ¿Qué nota sale?',r:119.5,u:'puntos',tol:.1,pista:'Multiplica.',sol:'27,0 × 4,425 = **119,5 puntos**.'},
{p:'En un vuelo de 2,5 segundos se dan 3 vueltas. ¿Cuántos grados por segundo son?',r:432,u:'grados/s',tol:0,pista:'1.080 entre 2,5.',sol:'**432 grados por segundo**.'}],
abierta:{p:'¿Deben los jueces premiar la dificultad aunque aumente el riesgo? Razona con el slopestyle.',
rubrica:['Explico el incentivo que crea la nota.','Doy un ejemplo.','Propongo otra forma de puntuar.','Admito una pega de mi propuesta.'],
modelo:'Los jueces no obligan a nadie a girar más, pero lo que pagan se acaba haciendo. Si un 1.620 da diez puntos más que un 1.260, dentro de dos inviernos todo el mundo entrenará el 1.620, también quien no está preparado. Así funciona cualquier nota. El problema es que cada vuelta añadida exige saltos más grandes, y la nieve no se ha vuelto más blanda. Tampoco me gustaría un deporte en el que se premie ir con cuidado, porque entonces sería otra cosa. Mi propuesta es cambiar lo que se valora. Pondría un tope: a partir de cierta rotación, más vueltas no dan más puntos. Y lo que se ahorra ahí iría a la variedad: girar a los dos lados, agarres distintos, usar el recorrido de una forma que no haya usado nadie. Eso también es difícil y rompe menos huesos. La pega la veo clara. ¿Quién decide el tope y cuándo se cambia? Los que ya dominan el 1.800 dirán que se les castiga por ser buenos, y tendrán parte de razón. Aun así prefiero esa discusión a la de quién paga la rehabilitación.'},
resumen:['Son varias pruebas bajo un mismo nombre.','Los jueces puntúan todo menos el cross.','Un 1.080 son tres vueltas.','Suele contar la mejor bajada.','En 2026 se añadieron los baches en paralelo.','Se progresa primero fuera de la nieve.'],
vocabulario:[['Slopestyle','Recorrido con barandillas y saltos.'],['Halfpipe','Medio tubo de nieve.'],['Switch','De espaldas a la marcha.'],['Baches','Montículos de nieve.'],['Snowpark','Zona con módulos para saltar.'],['Recepción','Lugar donde se aterriza.']],
test:[
['¿Qué modalidad es una carrera directa?',['El big air','El esquí cross','Los saltos'],1,'De cuatro en cuatro.'],
['¿Cuántas vueltas son 1.080 grados?',['Tres','Dos','Cuatro'],0,'360 cada una.'],
['¿Qué se añadió en 2026?',['El halfpipe','El cross','Los baches en paralelo'],2,'En categoría masculina y femenina.'],
['¿Qué cuenta en baches además de los jueces?',['El peso','El tiempo','El público'],1,'Es una parte de la nota.'],
['¿Qué significa switch?',['De espaldas','Con los ojos cerrados','Sin bastones'],0,'Aumenta la dificultad.'],
['¿Qué suele lesionar más al empezar a saltar?',['Saltar recto','Mirar el módulo','Quedarse corto'],2,'Se cae en llano.']],
fuentes:[
['Wikipedia. Esquí acrobático','https://en.wikipedia.org/wiki/Freestyle_skiing'],
['Wikipedia. Esquí acrobático en los Juegos de 2026','https://en.wikipedia.org/wiki/Freestyle_skiing_at_the_2026_Winter_Olympics']]})

ampliar('09.06',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo ganó España el primer oro olímpico de un deporte nuevo?',
clave:'Con **Oriol Cardona**, que en febrero de 2026 ganó el esprint de **esquí de montaña** en su estreno olímpico. Se sube con pieles bajo los esquís, se corre un tramo a pie, se quitan las pieles en segundos y se baja. Es resistencia con **manos rápidas**.',
objetivos:['Explicar el material y las transiciones.','Conocer los formatos.','Entender las normas de seguridad en montaña.','Saber qué hizo España en 2026.'],
requiere:['09.01'],abre:[],
origen:[
'Subir montañas con esquís es anterior a los telesillas. Las primeras competiciones fueron de **patrullas militares** en los Alpes: la *Patrouille des Glaciers* suiza nació en 1943. En los Pirineos la afición es enorme, y de ahí salieron **Kilian Jornet** y **Mireia Miró**.',
'El Comité Olímpico lo incluyó en los Juegos de **Milán-Cortina 2026**, en Bormio.[^1] España ganó **tres medallas de las nueve**: oro de **Oriol Cardona**, bronce de **Ana Alonso** y bronce de los dos en el **relevo mixto**.[^2] Ana había sido atropellada meses antes mientras entrenaba en bici.'],
hitos:[[1943,'Primera Patrouille des Glaciers.'],[2002,'Primer Mundial.'],[2020,'Juegos de la Juventud de Lausana.'],[2021,'Se aprueba su entrada en los Juegos.'],[2026,'Estreno olímpico: oro de Oriol Cardona.']],
reglas:[
{t:'El esprint',p:['Dura unos **tres minutos**. Se sale de seis en seis: subida con pieles y rombos para esquivar, tramo **a pie** con los esquís en la mochila, otro trozo con pieles y bajada entre puertas. Pasan los mejores hasta la final.']},
{t:'Relevo mixto',p:['Una mujer y un hombre se alternan. Cada vuelta tiene dos subidas y dos bajadas. En 2026 el equipo ganador tardó casi **27 minutos**.[^2]']},
{t:'Individual y equipos',p:['Son las clásicas y **no son olímpicas**. El individual dura cerca de hora y media por montaña real, con miles de metros de subida en los equipos.']},
{t:'Penalizaciones',p:['Hay que guardar las pieles **dentro del mono o la mochila**, cerrar la cremallera y salir de la zona marcada con todo en orden. Una piel que asoma cuesta segundos.']}],
tecnica:[
{t:'Las pieles',p:['Son tiras que se pegan a la suela. El pelo deja deslizar hacia delante y **agarra hacia atrás**. Antes eran de foca; hoy, de fibra o *mohair*. Se sube sin levantar el esquí, arrastrándolo.']},
{t:'La transición',p:['De subir a bajar: bloquear la bota, girar la fijación, **arrancar las pieles de un tirón** y guardarlas. Los mejores lo hacen en unos diez segundos. Se ensaya en casa, con frío en las manos y con prisa.']},
{t:'La vuelta María',p:['En pendientes fuertes se sube en zigzag. En cada esquina hay que pasar un esquí por encima del otro **sin caerse**. Es el gesto que delata a un principiante.']}],
tactica:[{t:'Dónde gastar',p:['En el esprint, la subida inicial ordena el grupo, porque adelantar luego es difícil. Muchas carreras se pierden en la **última transición**, con las pulsaciones a tope. Mejor un segundo más lento y limpio.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Esprint y relevo mixto.[^2]',c:'Desde 2026'},
{n:'Campeonato del Mundo',q:'También individual, vertical y equipos.',c:'Cada dos años'},
{n:'Copa del Mundo',q:'Pruebas en Alpes, Pirineos y Asia.',c:'Cada invierno'},
{n:'Pierra Menta',q:'Cuatro días por parejas en Francia.',c:'Cada marzo'}],
cifras:[
{n:'Tiempo de Cardona en la final',v:'2.34,03',d:'Le sacó 1,5 segundos al segundo.',f:2},
{n:'Medallas de España en 2026',v:'3 de 9',d:'Un oro y dos bronces.',f:2},
{n:'Tiempo del relevo español',v:'27.23,94',d:'A 26 segundos de Francia.',f:2},
{n:'Ancho habitual de los esquís',v:'de 60 a 90 mm',d:'Los de competir, los más finos.',f:1}],
vigentes:[
{n:'Campeón olímpico de esprint',v:'Oriol Cardona',d:'2026. Primer campeón de la historia.',f:2,revisada:'2026-12-31'},
{n:'Campeona olímpica de esprint',v:'Marianne Fatton',d:'2026, con Suiza.',f:2,revisada:'2026-12-31'},
{n:'Campeones olímpicos de relevo mixto',v:'Emily Harrop y Thibault Anselmet',d:'2026, con Francia.',f:2,revisada:'2026-12-31'}],
practica:{t:'El primer día fuera de pistas',p:['Dos amigos han alquilado material. Hace sol, ayer nevaron cuarenta centímetros y sopló viento.',{nota:'Nieve reciente más viento es la receta clásica del alud. Consulta el boletín de peligro de aludes, lleva detector, pala y sonda y sabe usarlos. Ve con un guía o con gente formada. Subir por pista exige permiso y horario de la estación.'}],preguntas:[
['¿Salen?',['A la montaña, **no**. Ese día es para subir por el itinerario señalizado de una estación.']],
['¿Por qué no basta con llevar detector?',['Sirve para que te **encuentren**, no para evitar el alud. Las opciones de vivir bajan mucho pasados unos diez o quince minutos.','La decisión buena se toma en casa, mirando el boletín.']]]},
ejercicios:[
{p:'Subes 600 metros de desnivel en 1 hora y 15 minutos. ¿Cuántos metros por hora son?',r:480,u:'m/h',tol:0,pista:'Entre 1,25.',sol:'**480 metros por hora**. La élite supera los 1.500 en pruebas cortas.'},
{p:'Cardona hizo 2.34,03 y el segundo, 2.35,55. ¿Qué diferencia hubo?',r:1.52,u:'s',tol:0,pista:'Resta.',sol:'**1,52 segundos**.'},
{p:'Cada kilo en los pies cuesta como cuatro en la espalda. Si quitas 300 gramos de cada pie, ¿a cuántos kilos de mochila equivale?',r:2.4,u:'kg',tol:0,pista:'0,6 × 4.',sol:'**2,4 kilos**. Es una regla orientativa.'}],
abierta:{p:'¿El esprint olímpico representa bien al esquí de montaña? Da tu opinión.',
rubrica:['Explico qué se pierde.','Explico qué se gana.','Uso el caso de 2026.','Propongo algo para 2030.'],
modelo:'A medias. Quien ha salido de noche con un frontal y ha visto amanecer en un collado no reconoce su deporte en un circuito de tres minutos junto a un aparcamiento. Faltan la orientación, el frío de verdad, elegir por dónde se pasa. Falta la montaña. Pero estuve viendo la final de Oriol Cardona en un bar y pasó algo que no había visto nunca: gente que no ha pisado la nieve gritándole a la tele porque a uno se le resistía una piel. Entendieron las reglas en dos minutos. Eso tiene un valor enorme para un deporte que vivía en revistas. También fue una buena noticia para Ana Alonso, que volvió de un atropello y se fue con dos bronces. Con una carrera de montaña larga quizá no la habría grabado nadie. Para 2030 pediría una prueba más: la individual, de una hora, en terreno de verdad y con cámaras en los collados. No hace falta quitar el esprint. En ciclismo conviven la pista y los puertos y nadie pide elegir. Lo que no quiero es que, dentro de diez años, las niñas entrenen transiciones en un gimnasio y no sepan leer un boletín de aludes.'},
resumen:['Se sube con pieles y se baja sin ellas.','Las transiciones deciden el esprint.','Fue olímpico por primera vez en 2026.','Oriol Cardona ganó el primer oro.','España logró tres de las nueve medallas.','Nieve nueva y viento: peligro de alud.'],
vocabulario:[['Pieles','Tiras que agarran al subir.'],['Transición','Cambio entre subir, andar y bajar.'],['Vuelta María','Giro en zigzag sobre pendiente.'],['Boletín de aludes','Aviso oficial del peligro en la nieve.'],['DVA','Aparato para encontrar a enterrados.'],['Vertical','Prueba solo de subida.']],
test:[
['¿Para qué sirven las pieles?',['Para abrigar','Para agarrar al subir','Para frenar al bajar'],1,'Se quitan antes de la bajada.'],
['¿Quién ganó el primer oro olímpico masculino?',['Oriol Cardona','Thibault Anselmet','Kilian Jornet'],0,'En el esprint de 2026.'],
['¿Cuántas medallas logró España?',['Una','Dos','Tres'],2,'Un oro y dos bronces.'],
['¿Qué prueba no fue olímpica en 2026?',['El esprint','La individual','El relevo mixto'],1,'La clásica quedó fuera.'],
['¿Qué situación aumenta el peligro de aludes?',['Nieve reciente con viento','Una semana de calma y frío','Una pista pisada'],0,'Se forman placas.'],
['¿Dónde se guardan las pieles en carrera?',['En la mano','Se tiran','En el mono o la mochila'],2,'Si no, hay penalización.']],
fuentes:[
['Wikipedia. Esquí de montaña','https://en.wikipedia.org/wiki/Ski_mountaineering'],
['Wikipedia. Esquí de montaña en los Juegos de 2026','https://en.wikipedia.org/wiki/Ski_mountaineering_at_the_2026_Winter_Olympics']]})

ampliar('09.07',{
tipo:'deporte',minutos:40,
pregunta:'¿Cómo pasó una tabla prohibida a dar medallas olímpicas?',
clave:'En los ochenta, muchas estaciones echaban a los *snowboarders*. En **1998** ya estaban en los Juegos. La diferencia con el esquí es simple: los dos pies van en **la misma tabla y de lado**, así que solo hay dos cantos, el de los dedos y el del talón.',
objetivos:['Explicar cómo se gira con una tabla.','Distinguir las pruebas.','Conocer su historia.','Evitar las lesiones típicas.'],
requiere:['09.05'],abre:[],
origen:[
'En los sesenta, **Sherman Poppen** unió dos esquís para su hija y lo llamó *Snurfer*, mezcla de nieve y surf. En los setenta, **Jake Burton** y **Tom Sims** añadieron fijaciones y empezaron a fabricar tablas.[^1] Las estaciones las vetaban por miedo a los choques.',
'Entró en los Juegos en **Nagano 1998**.[^1] España tiene buena historia aquí: **Queralt Castellet** ganó la plata en *halfpipe* en Pekín 2022, en sus quintos Juegos, y **Regino Hernández**, el bronce en *cross* en 2018. **Lucas Eguibar** fue campeón del mundo en 2021.'],
hitos:[[1977,'Jake Burton funda su marca.'],[1998,'Estreno olímpico.'],[2006,'Entra el snowboard cross.'],[2014,'Entra el slopestyle.'],[2018,'Bronce de Regino Hernández y estreno del big air.'],[2022,'Plata de Queralt Castellet.'],[2026,'Japón gana nueve medallas.']],
reglas:[
{t:'Pruebas de jueces',p:['**Halfpipe, slopestyle y big air.** Nota de 0 a 100 por amplitud, dificultad, ejecución, variedad y progresión. En *halfpipe* y *slopestyle* cuenta la **mejor bajada**; en *big air*, la suma de **dos saltos distintos**.']},
{t:'Pruebas de carrera',p:['**Gigante paralelo:** dos personas bajan a la vez por trazados gemelos y se eliminan. **Cross:** cuatro a la vez, con curvas y saltos; pasan dos. Hay también cross **por equipos mixtos**.']},
{t:'El medio tubo',p:['Es un canal con paredes de casi **siete metros**. Se cruza de lado a lado y se sale por encima del borde, hasta cinco metros o más. Una bajada buena tiene cinco o seis elementos.']}],
tecnica:[
{t:'Natural o goofy',p:['Delante va el pie **izquierdo** (*regular*) o el **derecho** (*goofy*). Ninguno es mejor. Para saberlo, piensa qué pie pones delante al resbalar por el hielo.']},
{t:'Canto de dedos y canto de talón',p:['Para girar se pasa de un canto al otro. El **contracanto** es el susto típico: se clava el borde de abajo y te tira de golpe. La tabla plana en una travesía lo provoca.']}],
tactica:[
{t:'Paralelo: elegir trazado',p:['El rojo y el azul nunca son idénticos. Quien llega con mejor tiempo elige. Ver al rival al lado cambia la carrera: muchos se salen por mirarlo.']},
{t:'Halfpipe: gastar o guardar altura',p:['El primer salto marca la velocidad de los demás. Empezar muy alto impresiona, pero caer mal al principio deja sin impulso para el resto.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Once pruebas en 2026.[^2]',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'Con el esquí acrobático.',c:'Años impares'},
{n:'X Games y grandes invitacionales',q:'Con mucho peso en la cultura del deporte.',c:'Cada invierno'},
{n:'Freeride',q:'Montaña sin trazar, con jueces.',c:'Cada invierno'}],
cifras:[
{n:'Medallas de Japón en 2026',v:'9 de 33',d:'Cuatro de oro.',f:2},
{n:'Pruebas en 2026',v:'11',d:'Cinco masculinas, cinco femeninas y una mixta.',f:2},
{n:'Nota ganadora del halfpipe masculino',v:'95,00',d:'Yūto Totsuka.',f:2},
{n:'Estreno olímpico',v:'1998',d:'En Nagano.',f:1}],
vigentes:[
{n:'Campeón olímpico de halfpipe',v:'Yūto Totsuka',d:'2026, con Japón.',f:2,revisada:'2026-12-31'},
{n:'Campeona olímpica de halfpipe',v:'Choi Ga-on',d:'2026, con Corea del Sur. Ganó a Chloe Kim.',f:2,revisada:'2026-12-31'},
{n:'Campeones olímpicos de cross',v:'Alessandro Hämmerle y Josie Baff',d:'2026.',f:2,revisada:'2026-12-31'}],
practica:{t:'El segundo día duele más',p:['Una amiga ha hecho snowboard un día. Se ha caído treinta veces de culo y de manos, y quiere dejarlo.',{nota:'La lesión más común al empezar es la muñeca. Usa muñequeras, cae con los puños cerrados y los codos doblados, y protege el coxis con un pantalón acolchado. Casco siempre.'}],preguntas:[
['¿Qué le dices?',['Que el primer día es el peor de todo el deporte. **El segundo** suele salir el giro.']],
['¿Cómo lo haces menos duro?',['Clase corta por la mañana, nieve blanda y una pista **poco inclinada pero no plana**. En llano la tabla se engancha.','Y parar a la una.']]]},
ejercicios:[
{p:'Dos saltos de big air valen 90,25 y 89,25. ¿Qué nota total sale?',r:179.5,u:'puntos',tol:0,pista:'Suma.',sol:'**179,5 puntos**. Con esa nota total se ganó el oro masculino de 2026.'},
{p:'Japón ganó 9 de las 33 medallas. ¿Qué porcentaje es?',r:27.3,u:'%',tol:.1,pista:'Divide.',sol:'**27,3 %**.'},
{p:'Sales 5 metros por encima del borde. ¿Cuánto tiempo estás en el aire, hasta volver al borde? t = 2 × raíz(2h / 9,8).',r:2.02,u:'s',tol:.02,pista:'Raíz de 1,02.',sol:'2 × 1,01 = **2,02 segundos**.'}],
abierta:{p:'El snowboard nació contra las normas. ¿Ha perdido algo al hacerse olímpico?',
rubrica:['Describo lo que había antes.','Señalo una ganancia real.','Señalo una pérdida real.','Evito la nostalgia fácil.'],
modelo:'Mi tío empezó en 1989 y cuenta que en su estación les hacían un examen antes de dejarles subir al telesilla. A los esquiadores, no. Iban en grupo porque solos les miraban mal, y de ahí salió una manera de vestir, una música y unos saltos que nadie puntuaba. Cuando llegaron los Juegos, el mejor de todos, un noruego llamado Terje Håkonsen, se negó a ir. Decía que un organismo del esquí no podía decidir sobre algo que había despreciado. Creo que tenía razón en parte. Se perdió la libertad de que un gesto bonito valiera igual que una vuelta más. Ahora se cuentan grados. Pero la ganancia no es pequeña. Mi prima tiene catorce años y entrena con una beca, con médico y con colchón de aire. En 1989 habría aprendido rompiéndose, y quizá no habría aprendido, porque era cosa de chicos. Además, nadie ha cerrado la otra puerta. Cualquier tarde hay gente en el lado feo del parque, sin dorsal, repitiendo un truco que no sale en ningún código. Lo olímpico es una parte. El error sería creer que es todo.'},
resumen:['Los dos pies van en una sola tabla.','Se gira cambiando de canto.','Hay pruebas de jueces y de carrera.','Es olímpico desde 1998.','Queralt Castellet fue plata en 2022.','Al empezar se protegen muñecas y coxis.'],
vocabulario:[['Regular','Pie izquierdo delante.'],['Goofy','Pie derecho delante.'],['Contracanto','Enganche del borde contrario que te tira.'],['Halfpipe','Canal de nieve en forma de U.'],['Gigante paralelo','Duelo entre dos trazados iguales.']],
test:[
['¿Cuándo entró en los Juegos?',['En 1988','En 1998','En 2006'],1,'En Nagano.'],
['¿Qué es ir goofy?',['Llevar el pie derecho delante','Ir de espaldas','Ir sin fijaciones'],0,'Ni mejor ni peor.'],
['¿Cuál es la lesión típica al empezar?',['El hombro','El tobillo','La muñeca'],2,'Por apoyar las manos.'],
['¿Cuántos bajan a la vez en el gigante paralelo?',['Cuatro','Dos','Uno'],1,'Por trazados gemelos.'],
['¿Qué medalla ganó Queralt Castellet en 2022?',['Plata','Oro','Bronce'],0,'En halfpipe.'],
['¿Dónde es más fácil engancharse?',['En nieve polvo','En una cuesta media','En llano, con la tabla plana'],2,'Aparece el contracanto.']],
fuentes:[
['Wikipedia. Snowboard','https://en.wikipedia.org/wiki/Snowboarding'],
['Wikipedia. Snowboard en los Juegos de 2026','https://en.wikipedia.org/wiki/Snowboarding_at_the_2026_Winter_Olympics']]})

ampliar('09.08',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se dispara con el corazón a 170 pulsaciones?',
clave:'Respirando, soltando casi todo el aire y apretando **entre latido y latido**. El biatlón une fondo y tiro. Cada fallo cuesta **una vuelta de castigo** o un minuto. Por eso se puede ir último en el monte y ganar en el campo de tiro.',
objetivos:['Explicar los formatos.','Calcular lo que cuesta un fallo.','Entender el tiro tumbado y de pie.','Conocer a los campeones de 2026.'],
requiere:['09.03'],abre:[],
origen:[
'Viene de la caza y del ejército. En **1924** los Juegos tuvieron una prueba de **patrulla militar** con esquí y tiro.[^1] El biatlón moderno entró en **1960**, solo con hombres, y las mujeres en **1992**.',
'Al principio se usaban rifles de gran calibre. En **1978** se pasó a la munición ligera del **.22**, que hizo el deporte más seguro y visible.[^1] Hoy es uno de los deportes de invierno con más audiencia en Alemania, Noruega y Francia.'],
hitos:[[1924,'Patrulla militar en Chamonix.'],[1960,'El biatlón entra en los Juegos.'],[1978,'Se adopta el calibre .22.'],[1992,'Primeras pruebas olímpicas femeninas.'],[2002,'Ole Einar Bjørndalen gana cuatro oros.'],[2026,'Francia, trece medallas en Milán-Cortina.']],
reglas:[
{t:'El tiro',p:['Cinco blancos a **50 metros**. Tumbado, el blanco válido mide **45 milímetros**, como una pelota de golf. De pie, **115**. El rifle pesa al menos **3,5 kilos** y se lleva a la espalda toda la carrera.[^1]']},
{t:'El castigo',p:['En casi todas las pruebas, cada fallo obliga a dar una vuelta de **150 metros**, unos **22 a 25 segundos**. En la **individual** se suma **un minuto** directo.[^1]']},
{t:'Los formatos',p:[{tabla:{cab:['Prueba','Tandas de tiro','Clave'],filas:[['Individual','4','Un minuto por fallo'],['Esprint','2','Salidas separadas'],['Persecución','4','Sales con tu diferencia del esprint'],['Salida en grupo','4','Treinta a la vez'],['Relevos','2 por persona','Tres balas extra por tanda']],pie:'Formatos principales.'}}]}],
tecnica:[
{t:'Llegar al tiro',p:['Se baja el ritmo en los últimos **cien metros**, no al llegar. Tumbado se apoya el rifle en una correa. De pie todo se mueve: se busca un apoyo del codo en la cadera y se aceptan pequeñas oscilaciones.']},
{t:'El viento',p:['Hay **banderitas** junto a los blancos. El tirador mueve la mira unos clics según la fuerza. Si cambia durante la tanda, decide si corregir o apuntar al borde. Los buenos miran las banderas desde lejos, mientras se acercan, y otra vez antes del primer disparo. Entre tiro y tiro basta con notar si el aire en la cara ha cambiado.']}],
tactica:[
{t:'Rápido o seguro',p:['Los mejores disparan cinco tiros en **20 o 25 segundos**. Ganar cinco segundos no compensa si aumentas la probabilidad de un fallo que cuesta veinticinco.']},
{t:'Leer a los demás',p:['En salida en grupo todos llegan juntos a la última tanda. El ruido de los blancos del vecino mete prisa. Muchos entrenan con **altavoces** para acostumbrarse.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Once pruebas.[^2]',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'Todos los años sin Juegos.',c:'Cada febrero'},
{n:'Copa del Mundo',q:'Oberhof, Ruhpolding y Antholz llenan estadios.',c:'De noviembre a marzo'}],
cifras:[
{n:'Calibre',v:'.22 (5,6 mm)',d:'Desde 1978.',f:1},
{n:'Peso mínimo del rifle',v:'3,5 kg',d:'Sin munición.',f:1},
{n:'Medallas de Francia en 2026',v:'13',d:'Seis de oro.',f:2},
{n:'Diferencia en el esprint femenino',v:'3,8 segundos',d:'Kirkeeide sobre Michelon.',f:2}],
vigentes:[
{n:'Campeón olímpico de la individual',v:'Johan-Olav Botn',d:'2026, con Noruega.',f:2,revisada:'2026-12-31'},
{n:'Campeona olímpica de la individual',v:'Julia Simon',d:'2026, con Francia.',f:2,revisada:'2026-12-31'},
{n:'Campeones olímpicos de relevos',v:'Francia',d:'2026. Masculino, femenino y mixto.',f:2,revisada:'2026-12-31'}],
practica:{t:'Simular un biatlón sin nieve ni rifle',p:['Un profesor quiere que su clase entienda la prueba en un patio.',{nota:'Nada de armas ni de objetos que puedan herir. Se lanza a un aro o a unos conos. Quien se maree, se sienta y bebe agua.'}],preguntas:[
['¿Cómo lo montas?',['Dos vueltas al patio, **cinco lanzamientos** con pelota de tenis a cinco conos y una vuelta pequeña por cada fallo.']],
['¿Qué descubrirán?',['Que los que corren a tope **fallan más**. Pediría repetirlo bajando el ritmo antes de lanzar y comparar tiempos.','Es una lección estupenda de estadística.']]]},
ejercicios:[
{p:'Una biatleta falla tres tiros y cada vuelta de castigo le cuesta 24 segundos. ¿Cuánto pierde?',r:72,u:'s',tol:0,pista:'Multiplica.',sol:'**72 segundos**.'},
{p:'Acierta el 88 % de los tiros. En una prueba de 20, ¿cuántos fallos se esperan?',r:2.4,u:'fallos',tol:0,pista:'20 × 0,12.',sol:'**2,4 fallos** de media.'},
{p:'Si aciertas cada tiro con un 90 %, ¿qué probabilidad tienes de hacer un pleno de cinco?',r:59,u:'%',tol:.1,pista:'0,9 elevado a 5.',sol:'0,9⁵ = 0,590: **59 %**.'}],
abierta:{p:'Explica con el biatlón una idea que sirva para los exámenes.',
rubrica:['Describo bien la prueba.','La comparación es concreta.','Doy un consejo aplicable.','Reconozco sus límites.'],
modelo:'En el biatlón, lo más difícil no es correr ni disparar. Es cambiar de una cosa a la otra. Llegas con el corazón a tope y tienes que hacer algo que pide calma. Los que saben no aprietan hasta la línea: cien metros antes ya van bajando, sueltan los hombros y miran las banderas. Pierden tres segundos y ganan veinte. En un examen ocurre lo mismo. Llegas corriendo del autobús, repasando por el pasillo, y te ponen delante una pregunta que necesita pensar. Tu cabeza todavía va en los esquís. Mi consejo son tus cien metros: los cinco minutos anteriores, sin apuntes. Mira por la ventana y lee el examen entero antes de escribir una palabra. La segunda idea es la vuelta de castigo. Cuando un biatleta falla, da su vuelta y vuelve a la carrera. No se queda mirando el blanco. Si una pregunta te sale mal, déjala, da la vuelta y sigue con la siguiente entera en la cabeza. El límite de la comparación es claro. En el biatlón nadie gana solo por estar tranquilo: también hay que haber esquiado mil horas. Lo siento, había que estudiar.'},
resumen:['Une esquí de fondo y tiro.','Hay cinco blancos a 50 metros.','Cada fallo cuesta una vuelta o un minuto.','Se baja el ritmo antes de llegar al tiro.','El calibre .22 se adoptó en 1978.','Francia dominó en 2026.'],
vocabulario:[['Tanda','Serie de cinco tiros.'],['Vuelta de castigo','150 metros extra por fallo.'],['Persecución','Se sale según la diferencia anterior.'],['Pleno','Cinco aciertos.'],['Diana','Blanco que se tapa al acertar.']],
test:[
['¿Qué blanco es más pequeño?',['El de pie','El de tumbado','Son iguales'],1,'45 milímetros frente a 115.'],
['¿Cuánto mide la vuelta de castigo?',['150 metros','400 metros','50 metros'],0,'Unos 22 a 25 segundos.'],
['¿En qué prueba se suma un minuto por fallo?',['En el esprint','En la persecución','En la individual'],2,'No hay vuelta.'],
['¿Cuándo conviene bajar el ritmo?',['Al salir del tiro','Antes de llegar al tiro','Nunca'],1,'Para llegar más estable.'],
['¿Cuántas balas extra hay en relevos por tanda?',['Tres','Cinco','Ninguna'],0,'Se cargan a mano.'],
['¿Qué país ganó más medallas de biatlón en 2026?',['Noruega','Alemania','Francia'],2,'Trece.']],
fuentes:[
['Wikipedia. Biatlón','https://en.wikipedia.org/wiki/Biathlon'],
['Wikipedia. Biatlón en los Juegos de 2026','https://en.wikipedia.org/wiki/Biathlon_at_the_2026_Winter_Olympics']]})

ampliar('09.09',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué se patina agachado y con una mano en la espalda?',
clave:'Porque a 50 por hora **el aire es el rival**. En la pista larga se corre contra el reloj, por parejas que no se tocan. En la **pista corta** corren hasta nueve a la vez en un óvalo de 111 metros, y gana quien llega primero **sin empujar ni caerse**.',
objetivos:['Distinguir pista larga y corta.','Explicar el cambio de calle.','Saber qué es el patín de cuchilla móvil.','Entender las sanciones de pista corta.'],
requiere:[],abre:['09.13'],
origen:[
'En los Países Bajos se patinaba por los canales para ir de un pueblo a otro. La federación internacional nació en **1892** y fue la primera de un deporte de invierno.[^1] La gran ruta holandesa de las **once ciudades**, de doscientos kilómetros, solo se hace cuando el hielo aguanta. La última vez fue en 1997.',
'La pista corta viene de Norteamérica y es olímpica desde **1992**. En 2002, el australiano **Steven Bradbury** ganó el oro porque los otros cuatro se cayeron en la última curva. Había esperado atrás, y era su plan.'],
hitos:[[1892,'Se funda la federación internacional.'],[1924,'Pista larga en los primeros Juegos de Invierno.'],[1960,'Primeras pruebas olímpicas femeninas.'],[1992,'Pista corta, olímpica.'],[1997,'Se impone la cuchilla articulada.'],[2002,'Oro de Steven Bradbury.'],[2026,'Jordan Stolz gana dos oros y una plata.']],
reglas:[
{t:'Pista larga',p:['Óvalo de **400 metros** con dos calles.[^1] Se sale de dos en dos y **se cambia de calle en cada vuelta**, para recorrer lo mismo. Si coinciden en el cruce, pasa el que viene de la calle **exterior**. Distancias: 500, 1.000, 1.500, 3.000 o 5.000 y 10.000.']},
{t:'Salida en grupo y persecución',p:['En la **salida en grupo** hay dieciséis vueltas con puntos intermedios. En la **persecución** van tres por equipo y el tiempo lo marca **el tercero**. En los últimos años, los de atrás empujan al primero en vez de relevarse.']},
{t:'Pista corta',p:['Óvalo de **111,12 metros** dentro de una pista de hockey.[^2] Distancias de 500, 1.000 y 1.500, y relevos. Los árbitros miran el vídeo: **bloquear, empujar o cambiar de trayectoria** es descalificación. Si te tiran cuando ibas clasificado, pueden **repescarte**.']}],
tecnica:[
{t:'El empuje lateral',p:['Se empuja hacia fuera, no hacia atrás. Rodillas muy dobladas, espalda horizontal. En la recta larga se llevan **una o las dos manos atrás** para ahorrar energía y cortar menos aire.']},
{t:'La cuchilla que se despega',p:['En pista larga, la cuchilla va articulada en la punta: el talón sube y la cuchilla sigue **en el hielo**. El empuje dura más. Cuando se generalizó en 1997, cayeron récords en cadena. En pista corta está prohibida y las cuchillas se montan **hacia la izquierda**.']},
{t:'Tocar el hielo',p:['En la curva de pista corta se inclina tanto el cuerpo que la mano izquierda **roza el suelo** con las puntas de los dedos protegidas.']}],
tactica:[{t:'Dónde colocarse',p:['En 500 gana casi siempre quien sale bien. En 1.500 se espera. Adelantar por fuera es más largo pero limpio; por dentro es más corto y arriesgado. Ir segundo ahorra viento y deja ver.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Catorce pruebas en pista larga y nueve en corta.[^3]',c:'Cada cuatro años'},
{n:'Mundiales',q:'Por distancias, combinada y esprint.',c:'Cada temporada'},
{n:'Copa del Mundo',q:'Heerenveen es el templo de la pista larga.',c:'Cada invierno'}],
cifras:[
{n:'500 m masculino en 2026',v:'33,77',d:'Récord olímpico de Stolz.',f:3},
{n:'500 m femenino en 2026',v:'36,49',d:'Récord olímpico de Femke Kok.',f:3},
{n:'Óvalo de pista corta',v:'111,12 m',d:'Dentro de una pista de 60 por 30.',f:2},
{n:'Medallas de Países Bajos en pista larga',v:'13 de 42',d:'En 2026.',f:3}],
vigentes:[
{n:'Campeón olímpico de 500 y 1.000 m',v:'Jordan Stolz',d:'2026, con Estados Unidos.',f:3,revisada:'2026-12-31'},
{n:'Campeona olímpica de 3.000 y 5.000 m',v:'Francesca Lollobrigida',d:'2026, con Italia.',f:3,revisada:'2026-12-31'},
{n:'Campeones olímpicos de 1.000 m en pista corta',v:'Jens van \'t Wout y Xandra Velzeboer',d:'2026, con Países Bajos.',f:4,revisada:'2026-12-31'}],
practica:{t:'La pista de hielo de Navidad',p:['Un padre lleva a su hija a patinar. No sabe parar y quiere llevarla en brazos.',{nota:'Nunca patines con un niño en brazos: si caes, caes encima. Guantes siempre, porque las cuchillas cortan. Casco para pequeños. Al caer, recoge las manos y ponte de pie cuanto antes.'}],preguntas:[
['¿Qué le enseñas primero?',['A **caer de lado**, a levantarse con una rodilla y a doblar las piernas. Después, a dar pasitos.']],
['¿Cómo se frena?',['Con la **cuña**: puntas hacia dentro y empuje suave hacia fuera. Con un poco de práctica sale en una tarde.']]]},
ejercicios:[
{p:'500 metros en 33,77 segundos. ¿Qué velocidad media es en km/h?',r:53.3,u:'km/h',tol:.05,pista:'14,81 × 3,6.',sol:'**53,3 km/h**, saliendo desde parado.'},
{p:'En pista corta, ¿cuántas vueltas son 1.000 metros?',r:9,u:'vueltas',tol:.01,pista:'Entre 111,12.',sol:'1.000 / 111,12 = **9 vueltas**.'},
{p:'Gira a 12 m/s con un radio de 8 metros. ¿Cuántas veces la gravedad es? v² / (r × 9,8).',r:1.84,u:'g',tol:.01,pista:'144 entre 78,4.',sol:'**1,84 veces la gravedad**.'}],
abierta:{p:'¿Mereció Steven Bradbury su oro? Defiende una postura.',
rubrica:['Cuento lo ocurrido con justicia.','Distingo suerte y mérito.','Uso otra situación parecida.','Concluyo sin burla.'],
modelo:'Sí, y me molesta un poco la pregunta. Todo el mundo recuerda los últimos tres segundos: cuatro hombres en el suelo y uno que pasa por la línea con cara de no creérselo. Pocos recuerdan que en la semifinal ya había usado el mismo plan. Sabía que no era el más rápido. Tenía veintiocho años en un deporte de chavales y un par de temporadas antes se había roto el cuello. Así que se dijo: estos van a pelearse y yo voy a estar de pie. Eso es una decisión, y tomarla con el estadio mirando cómo te quedas el último no es fácil. ¿Tuvo suerte? Muchísima. Pero la suerte le cayó a alguien que se había colocado debajo. En una oposición, quien saca plaza porque ha estudiado el tema que salió también ha tenido fortuna, y nadie le pide que la devuelva. Lo que no diría es que fuera el mejor patinador. Ese día el mejor se levantó del hielo y acabó segundo con un corte en la pierna. Las medallas premian quién llega primero según las reglas. A él le gusta contarlo diciendo que no fue por ese minuto y medio, sino por los años de trabajo anteriores.'},
resumen:['La pista larga es contra el reloj; la corta, contra rivales.','En la larga se cambia de calle en cada vuelta.','La cuchilla articulada alarga el empuje.','En la corta se sanciona bloquear o empujar.','Agacharse reduce la resistencia del aire.','Stolz y Lollobrigida ganaron dos oros individuales en 2026.'],
vocabulario:[['Cuchilla articulada','La que se despega del talón.'],['Cruce','Punto donde se cambia de calle.'],['Repesca','Pasar de ronda por haber sido perjudicado.'],['Persecución por equipos','Tres patinadores; cuenta el tercero.'],['Salida en grupo','Carrera con todos a la vez.']],
test:[
['¿Cuánto mide el óvalo de pista corta?',['400 metros','111 metros','200 metros'],1,'111,12 exactamente.'],
['¿Por qué se cambia de calle en pista larga?',['Para recorrer la misma distancia','Para descansar','Por turnos de televisión'],0,'La calle exterior es más larga.'],
['En la persecución, ¿qué tiempo cuenta?',['El del primero','La media','El del tercero'],2,'Por eso hay que llegar juntos.'],
['¿Qué permite la cuchilla articulada?',['Frenar mejor','Empujar durante más tiempo','Girar sin inclinarse'],1,'Sigue en contacto con el hielo.'],
['¿Cómo ganó Bradbury en 2002?',['Porque los demás se cayeron','Con récord del mundo','Por descalificación técnica del reloj'],0,'Había esperado atrás.'],
['¿Qué se sanciona en pista corta?',['Inclinarse','Tocar el hielo con la mano','Empujar o bloquear'],2,'Se revisa en vídeo.']],
fuentes:[
['Wikipedia. Patinaje de velocidad','https://en.wikipedia.org/wiki/Speed_skating'],
['Wikipedia. Pista corta','https://en.wikipedia.org/wiki/Short-track_speed_skating'],
['Wikipedia. Patinaje de velocidad en los Juegos de 2026','https://en.wikipedia.org/wiki/Speed_skating_at_the_2026_Winter_Olympics'],
['Wikipedia. Pista corta en los Juegos de 2026','https://en.wikipedia.org/wiki/Short-track_speed_skating_at_the_2026_Winter_Olympics']]})

ampliar('09.10',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se distingue un axel de un lutz?',
clave:'Por **cómo se sale**. Los seis saltos del patinaje se diferencian por el borde de la cuchilla y por si se usa la punta. El **axel** es el único que empieza **mirando hacia delante**, así que lleva media vuelta más. Con eso ya puedes seguir una competición.',
objetivos:['Reconocer los seis saltos.','Explicar las dos partes de la nota.','Conocer las cuatro disciplinas.','Hablar de la edad y la salud.'],
requiere:[],abre:[],
origen:[
'El estadounidense **Jackson Haines** mezcló patinaje y danza en el siglo XIX. Fue el primer deporte de invierno en unos Juegos: **Londres 1908**, en verano. Al principio se puntuaban **figuras** dibujadas en el hielo, de ahí el nombre. Se dejaron de hacer en 1990.',
'Tras el escándalo de **Salt Lake City 2002**, en el que una jueza francesa reconoció presiones, desapareció la nota del 6,0. Desde **2004** se usa un sistema que suma elementos.[^1] El español **Javier Fernández** fue dos veces campeón del mundo y bronce olímpico en 2018.'],
hitos:[[1908,'Patinaje en los Juegos de Londres.'],[1976,'La danza sobre hielo es olímpica.'],[1990,'Se eliminan las figuras obligatorias.'],[2002,'Escándalo de las parejas.'],[2004,'Nuevo sistema de puntuación.'],[2018,'Bronce olímpico de Javier Fernández.'],[2022,'Primer cuádruple axel ratificado, de Ilia Malinin.'],[2026,'Alysa Liu y Mikhail Shaidorov, campeones olímpicos.']],
reglas:[
{t:'Disciplinas',p:['**Individual** masculino y femenino, **parejas** y **danza**. En parejas hay lanzamientos y elevaciones por encima de la cabeza. En danza no: cuentan los pasos, el ritmo y la cercanía. También hay prueba **por equipos**.']},
{t:'Dos programas',p:['El **corto**, de 2 minutos y 40 segundos, con elementos obligatorios, y el **libre**, de unos cuatro. Se suman las dos notas.']},
{t:'La nota técnica',p:['Cada elemento tiene un **valor base**. Los jueces añaden o quitan según la ejecución, de **-5 a +5**.[^1] Los saltos de la segunda mitad valen un poco más. Un jurado técnico mira a cámara lenta si faltó giro.']},
{t:'La nota de componentes',p:['Composición, presentación y calidad de patinaje. Cada **caída** resta además al menos un punto.[^2]']}],
tecnica:[
{t:'Los seis saltos',p:[{tabla:{cab:['Salto','Cómo se sale'],filas:[['Toe loop','Con la punta, borde exterior'],['Salchow','Borde interior, sin punta'],['Loop','Borde exterior, sin punta'],['Flip','Con la punta, borde interior'],['Lutz','Con la punta, borde exterior y a contragiro'],['Axel','Hacia delante']],pie:'De menos a más valor, en general, [^2].'}},'Todos **acaban igual**: hacia atrás y sobre el borde exterior.']},
{t:'Girar deprisa',p:['En un cuádruple se dan cuatro vueltas en unas **siete décimas**. Se logra cerrando los brazos contra el pecho en el primer instante, no saltando más alto.']}],
tactica:[{t:'Hacer cuentas en el hielo',p:['Si falla una combinación, se puede pegar el segundo salto a otro más adelante. Repetir demasiados saltos iguales **no puntúa**. En los Juegos de 2026, el gran favorito, **Ilia Malinin**, falló varios y quedó fuera del podio.[^3]']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Cinco títulos.[^3]',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'El cierre de la temporada.',c:'Cada marzo'},
{n:'Campeonato de Europa',q:'Javier Fernández lo ganó siete veces.',c:'Cada enero'},
{n:'Gran Premio',q:'Seis pruebas y una final.',c:'De octubre a diciembre'}],
cifras:[
{n:'Ajuste por ejecución',v:'de -5 a +5',d:'En cada elemento.',f:1},
{n:'Año del nuevo sistema',v:'2004',d:'Tras el escándalo de 2002.',f:1},
{n:'Medallas de Japón en 2026',v:'6',d:'Un oro, tres platas y dos bronces.',f:3},
{n:'Saltos distintos',v:'6',d:'El axel es el único hacia delante.',f:2}],
vigentes:[
{n:'Campeón olímpico masculino',v:'Mikhail Shaidorov',d:'2026, con Kazajistán.',f:3,revisada:'2026-12-31'},
{n:'Campeona olímpica femenina',v:'Alysa Liu',d:'2026, con Estados Unidos.',f:3,revisada:'2026-12-31'},
{n:'Campeones olímpicos de parejas',v:'Riku Miura y Ryuichi Kihara',d:'2026, con Japón.',f:3,revisada:'2026-12-31'},
{n:'Campeones olímpicos de danza',v:'Laurence Fournier Beaudry y Guillaume Cizeron',d:'2026, con Francia. Resultado muy discutido.',f:3,revisada:'2026-12-31'}],
practica:{t:'Ver una final sin entender nada',p:['Tu abuela quiere ver la final contigo. Dice que todas le parecen igual de buenas.'],preguntas:[
['¿En qué le pides que se fije?',['En el **aterrizaje**: si sale limpia, deslizándose con un pie, es bueno. Si baja la mano o gira de más, no.']],
['¿Y para la parte artística?',['Que cierre los ojos un momento y los abra. Si los pies **van con la música**, se nota.','Después apostamos la nota antes de que salga. Acierta más de lo que cree.']]]},
ejercicios:[
{p:'Un elemento vale 9,7 de base y los jueces le dan de media +3. Cada punto suma un 10 %. ¿Cuánto vale?',r:12.61,u:'puntos',tol:.01,pista:'9,7 × 1,3.',sol:'**12,61 puntos**.'},
{p:'Un triple axel tiene tres vueltas y media. ¿Cuántos grados son?',r:1260,u:'grados',tol:0,pista:'3,5 × 360.',sol:'**1.260 grados**.'},
{p:'Cuatro vueltas en 0,7 segundos. ¿Cuántas vueltas por minuto son?',r:343,u:'rpm',tol:1,pista:'5,714 × 60.',sol:'**343 vueltas por minuto**.'}],
abierta:{p:'Alysa Liu se retiró a los 16 años, volvió y ganó el oro a los 20. ¿Qué enseña su caso?',
rubrica:['Resumo la historia con sencillez.','Evito convertirla en receta.','Hablo de la edad mínima.','Propongo una medida.'],
modelo:'Ganó títulos siendo una niña, y a los dieciséis lo dejó. Dijo que no era feliz. Dos años después se puso los patines un día, sin plan, y volvió a entrenar, pero con sus condiciones: elegía la música, el vestido y cuándo descansar. En Milán sonreía antes de saltar. Ganó. La conclusión rápida es «descansa y triunfarás», y no me la creo. Muchas chicas que lo dejan no vuelven, y están bien así. Lo que sí enseña, me parece, es que una persona de veinte años puede ser mejor que ella misma a los catorce. Este deporte llevaba mucho tiempo comportándose como si el cuerpo caducara a los diecisiete. En 2022, el caso de Kamila Valíeva, con quince años y un positivo, acabó de romper la idea, y se subió la edad mínima a diecisiete. Yo añadiría otra cosa. Cada federación debería guardar un año de plaza y de beca a quien decide parar. Hoy, si te vas, pierdes el sitio, así que nadie se va a tiempo: se van rotas. No sé si eso dará más medallas. Dará más adultas que siguen patinando los domingos, y a mí ya me vale.'},
resumen:['Hay seis saltos y todos aterrizan igual.','El axel sale hacia delante.','La nota suma elementos y componentes.','Se suman programa corto y libre.','El sistema cambió en 2004 tras un escándalo.','Liu y Shaidorov ganaron el oro individual en 2026.'],
vocabulario:[['Programa corto','Primera parte, con elementos obligatorios.'],['Programa libre','Segunda parte, más larga.'],['Valor base','Puntos de un elemento antes de juzgar cómo sale.'],['Componentes','Nota de patinaje, composición y presentación.'],['Borde','Lado interior o exterior de la cuchilla.']],
test:[
['¿Qué salto empieza hacia delante?',['El lutz','El axel','El flip'],1,'Por eso lleva media vuelta más.'],
['¿Cuándo cambió el sistema de puntuación?',['En 2004','En 1990','En 2018'],0,'Después de Salt Lake City.'],
['¿En qué disciplina no hay lanzamientos ni elevaciones sobre la cabeza?',['En parejas','En individual','En danza'],2,'Mandan los pasos.'],
['¿Cuánto ajustan los jueces cada elemento?',['De 0 a 10','De -5 a +5','De 1 a 6'],1,'Sobre el valor base.'],
['¿Quién fue el español bronce olímpico en 2018?',['Javier Fernández','Javier Raya','Felipe Montoya'],0,'Y siete veces campeón de Europa.'],
['¿Cómo se gira más rápido en el aire?',['Abriendo los brazos','Mirando arriba','Cerrando los brazos enseguida'],2,'El peso se acerca al eje.']],
fuentes:[
['Wikipedia. Sistema de puntuación del patinaje','https://en.wikipedia.org/wiki/ISU_Judging_System'],
['Wikipedia. Patinaje artístico','https://en.wikipedia.org/wiki/Figure_skating'],
['Wikipedia. Patinaje artístico en los Juegos de 2026','https://en.wikipedia.org/wiki/Figure_skating_at_the_2026_Winter_Olympics']]})

ampliar('09.11',{
tipo:'deporte',minutos:45,
pregunta:'¿Para qué se barre el hielo?',
clave:'Para que la piedra **llegue más lejos y se curve menos**. El roce calienta un poco la superficie y reduce la fricción. Lanzar es solo la mitad del *curling*: la otra mitad es decidir, antes de soltar, dónde quieres que acabe esta piedra **y la del rival**.',
objetivos:['Explicar cómo se puntúa una entrada.','Entender la ventaja de la última piedra.','Saber qué hace barrer.','Conocer el espíritu del juego.'],
requiere:[],abre:[],
origen:[
'Nació en **Escocia**. Se ha encontrado una piedra con la fecha **1511**.[^1] Se jugaba en estanques helados con piedras de río. Los emigrantes lo llevaron a **Canadá**, donde hoy juega más gente que en ningún sitio.',
'Estuvo en los Juegos de 1924 y volvió como deporte oficial en **Nagano 1998**.[^1] El **doble mixto** entró en 2018. En España hay clubes en Madrid, Vitoria, San Sebastián, Jaca o Puigcerdà, y un equipo de doble mixto, **Oihane Otaegi y Mikel Unanue**, ha jugado varios Mundiales.'],
hitos:[[1511,'Fecha grabada en la piedra más antigua.'],[1838,'Primer club que fija las reglas, en Edimburgo.'],[1924,'En los Juegos de Chamonix.'],[1998,'Deporte olímpico oficial.'],[2018,'Entra el doble mixto.'],[2026,'Suecia gana dos de los tres oros.']],
reglas:[
{t:'La pista y las piedras',p:['Pista de unos **45 metros** con una diana, la **casa**, de casi cuatro metros de ancho. Dos equipos de cuatro. Cada persona lanza **dos piedras**: ocho por equipo en cada entrada.[^1] Pesan entre **17,24 y 19,96 kilos** y son de **granito**.']},
{t:'Contar puntos',p:['Al acabar las dieciséis piedras solo puntúa **un equipo**: el que tiene la más cercana al centro. Suma un punto por cada piedra que esté **más cerca que la mejor del rival**. En los Juegos hay **diez entradas** y tiempo limitado, como en ajedrez.']},
{t:'El martillo',p:['Lanzar la última piedra de la entrada es una gran ventaja. Se llama **martillo**. Quien anota lo pierde para la siguiente. Si nadie puntúa, se conserva.']},
{t:'Soltar a tiempo',p:['Hay que soltar el asa antes de la línea de **falta**. Las guardias, piedras colocadas delante de la casa, **no se pueden sacar** hasta la sexta piedra de la entrada.']}],
tecnica:[
{t:'El lanzamiento',p:['Se sale de un apoyo, se desliza con una rodilla muy doblada y se suelta con una **rotación suave** del asa. Ese giro hace que la piedra se curve hasta más de un metro. De ahí el nombre del deporte.']},
{t:'Barrer',p:['Dos personas barren fuerte delante de la piedra. Puede ganar **dos o tres metros**. Quien dirige grita desde la casa; quien barre calcula el peso. Barrer bien agota.']}],
tactica:[
{t:'Ceder uno para ganar dos',p:['Con martillo se busca **hacer dos**. Sin martillo, **obligar** al rival a hacer solo uno. Si vas por delante, limpias la casa y dejas pasar las entradas. Si vas por detrás, llenas de guardias y buscas lío.']},
{t:'Leer el hielo',p:['Se rocía con gotas que forman una superficie granulada. Cambia durante el partido: por donde más se pasa, más corre. Recordar **cada piedra** es parte del trabajo.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Masculino, femenino y doble mixto.[^2]',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'Por categorías.',c:'Cada primavera'},
{n:'Campeonato de Europa',q:'Con divisiones; España participa.',c:'Cada noviembre'},
{n:'Brier y Scotties',q:'Los nacionales canadienses, muy seguidos.',c:'Cada invierno'}],
cifras:[
{n:'Peso de la piedra',v:'de 17,24 a 19,96 kg',d:'Con el asa.',f:1},
{n:'Piedras por entrada',v:'16',d:'Ocho de cada equipo.',f:1},
{n:'Piedra fechada más antigua',v:'1511',d:'Hallada en Dunblane.',f:1},
{n:'Jugadores registrados',v:'1,5 millones',d:'Estimación mundial.',f:1}],
vigentes:[
{n:'Campeones olímpicos masculinos',v:'Canadá',d:'2026. Equipo de Brad Jacobs.',f:2,revisada:'2026-12-31'},
{n:'Campeonas olímpicas femeninas',v:'Suecia',d:'2026. Equipo de Anna Hasselborg.',f:2,revisada:'2026-12-31'},
{n:'Campeones olímpicos de doble mixto',v:'Suecia',d:'2026. Isabella y Rasmus Wranå.',f:2,revisada:'2026-12-31'}],
practica:{t:'Última entrada',p:['Ganas por un punto. Última entrada, y el rival tiene el martillo. Queda su última piedra. Tú tienes la mejor, a medio metro del centro y algo tapada.'],preguntas:[
['¿Qué necesita el rival?',['**Uno** para empatar y forzar otra entrada; **dos** para ganar.']],
['¿Qué habrías intentado antes?',['Quitar sus piedras y dejar la casa vacía. Si solo le queda la última, hará como mucho **uno**, y en la entrada extra el martillo será mío.','Por eso a veces conviene regalar un punto.']]]},
ejercicios:[
{p:'Tus piedras están a 20, 55 y 90 centímetros del centro. La mejor del rival, a 70. ¿Cuántos puntos haces?',r:2,u:'puntos',tol:0,pista:'Cuenta las que están por delante de 70.',sol:'**2 puntos**: 20 y 55.'},
{p:'Una piedra recorre 28 metros en 14 segundos. ¿Cuál es su velocidad media?',r:2,u:'m/s',tol:0,pista:'Divide.',sol:'**2 m/s**, unos 7 km/h.'},
{p:'Dieciséis piedras de 19 kilos, ¿cuántos kilos son?',r:304,u:'kg',tol:0,pista:'Multiplica.',sol:'**304 kilos** de granito por pista.'}],
abierta:{p:'En el curling, los jugadores reconocen sus propias faltas. ¿Funcionaría en otros deportes?',
rubrica:['Explico la costumbre con un ejemplo.','Analizo por qué se mantiene allí.','Elijo otro deporte y soy realista.','Propongo una prueba pequeña.'],
modelo:'Si al barrer rozas una piedra con la escoba, lo dices tú. No hace falta que nadie lo haya visto. Después los dos equipos deciden qué se hace, y al acabar el que gana suele invitar a la primera ronda. ¿Por qué se mantiene? Creo que por tres motivos. Son pocos y se conocen: mentir hoy te persigue veinte años. El juego es lento, así que da tiempo a tener conciencia. Y todos han crecido viéndolo. En febrero de 2026 hubo una bronca sonada en los Juegos: los suecos acusaron a un canadiense de tocar la piedra dos veces y él contestó con palabrotas. Eso demuestra que no es magia: con dinero y cámaras también se resquebraja. En el fútbol profesional no funcionaría mañana. Un delantero que dijera «me he tirado» perdería el puesto. Pero sí lo probaría en categorías infantiles. Partidos de ocho contra ocho, sin árbitro, donde cada equipo pita sus propias faltas. Ya se hace en algunos sitios con una persona mediadora. Saldrá mal los dos primeros sábados. Al décimo, los niños discutirán menos que sus padres en la grada.'},
resumen:['Solo puntúa un equipo por entrada.','Barrer alarga la piedra y reduce la curva.','Tener la última piedra es una ventaja.','Las piedras son de granito y pesan unos 19 kilos.','Con martillo se buscan dos puntos.','Suecia ganó dos oros y Canadá uno en 2026.'],
vocabulario:[['Entrada','Periodo de dieciséis piedras.'],['Casa','Diana pintada en el hielo.'],['Martillo','Última piedra de la entrada.'],['Guardia','Piedra que protege a otra.'],['Capitán','Quien dirige y suele lanzar al final.']],
test:[
['¿Qué efecto tiene barrer?',['La piedra frena antes','La piedra llega más lejos y recta','La piedra gira más'],1,'Reduce la fricción.'],
['¿Cuántos equipos puntúan en una entrada?',['Uno como máximo','Los dos','Siempre los dos o ninguno'],0,'El que tiene la más cercana.'],
['¿Qué es el martillo?',['Una herramienta','Una falta','La última piedra'],2,'Da ventaja.'],
['¿De qué están hechas las piedras?',['De hormigón','De granito','De acero'],1,'Buena parte, de una isla escocesa.'],
['¿Cuántas piedras lanza cada persona por entrada?',['Dos','Cuatro','Una'],0,'En equipos de cuatro.'],
['Vas ganando por dos y queda poco. ¿Qué haces?',['Llenar de guardias','Arriesgar siempre','Limpiar la casa'],2,'Menos piedras, menos sorpresas.']],
fuentes:[
['Wikipedia. Curling','https://en.wikipedia.org/wiki/Curling'],
['Wikipedia. Curling en los Juegos de 2026','https://en.wikipedia.org/wiki/Curling_at_the_2026_Winter_Olympics']]})

ampliar('09.12',{
tipo:'deporte',minutos:45,
pregunta:'¿Quién baja más rápido: sentado, boca arriba o boca abajo?',
clave:'Por la misma pista de hielo bajan tres trineos. En el **luge** se va boca arriba y con los pies por delante: es el más rápido. En el **skeleton**, boca abajo y de cabeza. En el **bobsleigh**, dentro de un casco de una, dos o cuatro personas. En los tres se gana **en los primeros cincuenta metros**.',
objetivos:['Diferenciar los tres trineos.','Explicar la importancia de la salida.','Entender cómo se dirige.','Saber por qué se limitan peso y cuchillas.'],
requiere:[],abre:[],
origen:[
'Los tres nacieron en **Suiza**, en torno a **Saint-Moritz**, cuando turistas ingleses del siglo XIX se aburrían y empezaron a tirarse por las calles nevadas. El hotelero les construyó una pista para que dejaran de atropellar a la gente.',
'El bobsleigh es olímpico desde **1924**.[^1] El luge, desde **1964**.[^2] El skeleton apareció en 1928 y 1948 y se quedó en **2002**.[^3] El español **Ander Mirambell** aprendió en una rampa casi casera y fue a cuatro Juegos. Alemania domina: tiene cuatro pistas y fabrica sus propios trineos.'],
hitos:[[1924,'Bobsleigh en los primeros Juegos de Invierno.'],[1964,'Luge en los Juegos.'],[2002,'Skeleton para quedarse y bobsleigh femenino.'],[2010,'Muere Nodar Kumaritashvili en los Juegos de Vancouver.'],[2022,'Monobob femenino.'],[2026,'Luge doble femenino y skeleton mixto.']],
reglas:[
{t:'Sumar bajadas',p:['En los Juegos se suman **cuatro bajadas** en dos días, menos en parejas y pruebas mixtas. El luge se cronometra a la **milésima** y los otros dos, a la centésima. Puede haber empates.']},
{t:'La salida',p:[{tabla:{cab:['Trineo','Cómo se sale'],filas:[['Luge','Sentado, tirando de dos asas y remando con guantes de púas'],['Skeleton','Corriendo agachado unos 30 metros'],['Bobsleigh','Empujando y saltando dentro']],pie:'Salida según el trineo.'}},'Una ventaja de una décima arriba puede ser **tres** abajo, porque se arrastra toda la pista.']},
{t:'Peso y cuchillas',p:['Más peso significa más velocidad, así que hay **límite máximo** de trineo con tripulación. Quien no llega puede llevar lastre. Las cuchillas **no se pueden calentar**: se mide su temperatura antes de salir.']}],
tecnica:[
{t:'Conducir con los hombros',p:['En **luge** se aprieta un patín con la pantorrilla y se baja el hombro contrario. En **skeleton** se empuja con hombros y rodillas, y casi no hay dirección. En **bobsleigh** el piloto tira de dos cuerdas. En los tres, **cuanto menos se corrige, mejor**.']},
{t:'La curva alta',p:['Entrar demasiado pronto obliga a subir, y demasiado tarde te escupe. En las curvas se sienten hasta **cinco veces la gravedad**.[^2] La cabeza pesa como un saco de patatas.']}],
tactica:[
{t:'Memorizar la pista',p:['Son de quince a veinte curvas en menos de un minuto. Antes de salir se ve a los pilotos con los ojos cerrados, moviendo las manos. Están **bajando de memoria**.']},
{t:'El orden de salida',p:['El hielo se estropea con cada pasada. Salir pronto en la primera bajada suele ser mejor. En la última, el orden es inverso.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Doce pruebas entre los tres en 2026.[^4]',c:'Cada cuatro años'},
{n:'Campeonatos del Mundo',q:'Uno de bobsleigh y skeleton, y otro de luge.',c:'Cada invierno sin Juegos'},
{n:'Copas del Mundo',q:'Por pistas de Europa, América y Asia.',c:'De noviembre a febrero'}],
cifras:[
{n:'Récord de velocidad en bobsleigh',v:'157 km/h',d:'En Whistler, 2019.',f:1},
{n:'Velocidad punta en luge',v:'154 km/h',d:'Manuel Pfister, en Whistler.',f:2},
{n:'Skeleton',v:'más de 130 km/h',d:'El más lento de los tres.',f:3},
{n:'Diferencia en monobob en 2026',v:'0,04 segundos',d:'Meyers Taylor sobre Nolte, tras cuatro bajadas.',f:4}],
vigentes:[
{n:'Campeón olímpico de bobsleigh a dos y a cuatro',v:'Johannes Lochner',d:'2026, piloto con Alemania.',f:4,revisada:'2026-12-31'},
{n:'Campeones olímpicos de luge',v:'Max Langenhan y Julia Taubitz',d:'2026, con Alemania.',f:5,revisada:'2026-12-31'},
{n:'Campeones olímpicos de skeleton',v:'Matt Weston y Janine Flock',d:'2026, con Gran Bretaña y Austria.',f:6,revisada:'2026-12-31'}],
practica:{t:'Trineo en la cuesta del pueblo',p:['Ha nevado. Cinco niños se tiran en un plástico por una calle que acaba en la carretera.',{nota:'Nunca en calles abiertas ni cerca de árboles, postes o agua. Sentados y con los pies por delante, de uno en uno y con casco de bici. Hace falta una zona llana al final para frenar.'}],preguntas:[
['¿Qué haces?',['Buscar **otra cuesta** con final llano. No intento vigilar el cruce: alguien se distraerá.']],
['¿Por qué no de cabeza, como el skeleton?',['Porque ellos llevan casco integral, mentonera y una pista sin obstáculos. Aquí el primer golpe se lo lleva el **cuello**.']]]},
ejercicios:[
{p:'Una pista de 1.450 metros se baja en 55 segundos. ¿Qué velocidad media es en km/h?',r:94.9,u:'km/h',tol:.1,pista:'26,36 × 3,6.',sol:'**94,9 km/h**, saliendo casi desde parado.'},
{p:'A 130 km/h, ¿cuántos centímetros son 4 centésimas?',r:144,u:'cm',tol:1,pista:'36,1 × 0,04.',sol:'**144 centímetros** después de cuatro bajadas.'},
{p:'Una cabeza con casco pesa 6 kilos. ¿Cuántos kilos parece a 5 g?',r:30,u:'kg',tol:0,pista:'Multiplica.',sol:'**30 kilos**.'}],
abierta:{p:'Una pista de hielo cuesta más de cien millones y se usa poco. ¿Debe construirse una para cada Juegos?',
rubrica:['Doy los argumentos del que construye.','Pregunto qué pasa después.','Uso el caso de Cortina.','Propongo una regla general.'],
modelo:'Para Milán-Cortina se reconstruyó la pista de Cortina, con mucho dinero, prisas y árboles cortados. El propio Comité Olímpico había sugerido usar una de fuera de Italia. El Gobierno prefirió tenerla en casa. Sus razones no eran tontas: unos Juegos italianos con una prueba en Austria quedan raros, hay tradición en ese valle y el turismo del norte necesita motivos para volver. Además funcionó, y los italianos ganaron allí dos oros de luge. Mi pega es la cuenta a veinte años. La pista de Turín 2006 se cerró a los pocos años y acabó oxidada. Estas instalaciones necesitan frío, técnicos y gente que se tire, y en muchos países no llegan a cien deportistas. Yo pondría una regla sencilla. Nadie construye una nueva si hay otra útil a menos de mil kilómetros. Los Juegos se pueden repartir: ya se hizo con la hípica en 1956, que se fue a Suecia. Y si un país insiste, que firme quién paga el mantenimiento hasta 2050, con nombre de ministerio. Perderíamos la foto de todo en el mismo valle. Ganaríamos un valle sin una serpiente de hormigón abandonada.'},
resumen:['Luge: boca arriba. Skeleton: boca abajo. Bobsleigh: dentro.','La salida decide buena parte del resultado.','Hay límite de peso y de temperatura de cuchillas.','Corregir poco es conducir bien.','En las curvas se llega a unos 5 g.','Alemania domina las tres especialidades, pero no gana siempre.'],
vocabulario:[['Luge','Trineo boca arriba y con los pies delante.'],['Skeleton','Trineo boca abajo y de cabeza.'],['Monobob','Bobsleigh de una persona.'],['Patín','Parte que toca el hielo.'],['Lastre','Peso añadido.'],['Guardafrenos','Quien empuja y frena al final.']],
test:[
['¿Cómo se baja en skeleton?',['Sentado','Boca abajo y de cabeza','Boca arriba'],1,'El mentón va a centímetros del hielo.'],
['¿Cuál suele ser el más rápido y se mide a la milésima?',['El luge','El skeleton','El monobob'],0,'Boca arriba corta mejor el aire.'],
['¿Por qué se limita el peso?',['Por el viaje','Por comodidad','Porque pesar más da velocidad'],2,'Quien pesa menos usa lastre.'],
['¿Qué se comprueba en las cuchillas?',['El color','La temperatura','La marca'],1,'Calentarlas está prohibido.'],
['¿Dónde nacieron estos deportes?',['En Suiza','En Canadá','En Noruega'],0,'En Saint-Moritz.'],
['¿Qué efecto tiene perder una décima en la salida?',['Ninguno','Se recupera en la curva','Puede ser más al final'],2,'Se arrastra toda la bajada.']],
fuentes:[
['Wikipedia. Bobsleigh','https://en.wikipedia.org/wiki/Bobsleigh'],
['Wikipedia. Luge','https://en.wikipedia.org/wiki/Luge'],
['Wikipedia. Skeleton','https://en.wikipedia.org/wiki/Skeleton_(sport)'],
['Wikipedia. Bobsleigh en los Juegos de 2026','https://en.wikipedia.org/wiki/Bobsleigh_at_the_2026_Winter_Olympics'],
['Wikipedia. Luge en los Juegos de 2026','https://en.wikipedia.org/wiki/Luge_at_the_2026_Winter_Olympics'],
['Wikipedia. Skeleton en los Juegos de 2026','https://en.wikipedia.org/wiki/Skeleton_at_the_2026_Winter_Olympics']]})

ampliar('09.13',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué resbala el hielo?',
clave:'Por una capa finísima y móvil en su superficie, no porque el peso de la cuchilla lo derrita. El roce ayuda. La nieve es más complicada: tiene **cristales que arañan**. Por eso se elige cera, dibujo de la suela y tipo de cuchilla según la **temperatura y la humedad**.',
objetivos:['Explicar qué hace resbaladizo al hielo.','Distinguir cera de deslizamiento y de agarre.','Entender la prohibición del flúor.','Cuidar un material propio.'],
requiere:['09.01','09.03'],abre:[],
desarrollo:[
{t:'El mito del deshielo',p:['Se decía que la presión de la cuchilla fundía el hielo. La cuenta no sale: una persona baja el punto de fusión **menos de un grado**, y se patina a diez bajo cero. Lo que hay es una capa de moléculas **poco sujetas** en la superficie. El roce la calienta y la hace más resbaladiza.','Si hace muchísimo frío, esa capa casi no existe y el hielo **deja de resbalar**.']},
{t:'El hielo de cada deporte',p:['No es igual. El del **artístico** es algo más blando, para que la punta se clave y el aterrizaje no haga daño. El de **hockey** y **velocidad**, más duro. El de *curling* lleva **gotas** congeladas encima. En un pabellón que comparte pista, cambiarlo cuesta horas.']},
{t:'La nieve: recién caída o vieja',p:['La nieve nueva y fría tiene puntas que **arañan** la suela. La vieja y húmeda forma una película de agua que hace **ventosa**. Entre las dos, cerca de cero grados, está lo más difícil. La **artificial** tiene granos redondos y compactos: es más dura y aguanta más, pero castiga en las caídas.']},
{t:'Dos ceras para dos trabajos',p:[{tabla:{cab:['Cera','Dónde va','Para qué'],filas:[['De deslizamiento','Toda la suela, o puntas y colas en clásico','Reducir el roce'],['De agarre','El centro del esquí clásico','Impulsarse sin resbalar']],pie:'Los dos tipos principales, [^1].'}},'La de agarre funciona cuando los cristales **se clavan** en ella al pisar y se sueltan al deslizar. Si es demasiado blanda, se forman bolas de nieve. En libre no se usa, porque se empuja con los cantos.[^2]']},
{t:'El adiós al flúor',p:['Las ceras con compuestos **fluorados** repelían el agua como nada. También se acumulan en el cuerpo y en la naturaleza durante muchísimos años. La federación de esquí las prohibió del todo desde la temporada **2023-24** y se analizan los esquís en la salida. En los Juegos de 2026, dos esquiadoras surcoreanas fueron **descalificadas** por llevarlo en los esquís.[^3]']},
{t:'El trabajo de la noche',p:['Un equipo grande lleva un camión con varias personas probando **parejas de esquís**. Dos técnicos bajan juntos, uno con cada cera, y miran quién se adelanta. También cuenta el **dibujo** de la suela, hecho con una piedra, para que el agua salga.']},
{t:'Tu material',p:['Cantos afilados para hielo, cera cada pocos días y secado al acabar, porque **el óxido** mata los cantos. Una regla que no falla: si la suela se ve **gris y seca**, necesita cera. El casco se cambia tras un golpe fuerte.']}],
debate:{probado:['La presión de la cuchilla no explica por sí sola que el hielo resbale.','Las ceras fluoradas se prohibieron por su daño a la salud y al medio.','Cada temperatura pide una cera distinta.'],
discutido:[['¿Gana el esquiador o el técnico?',['Un mal esquí puede costar un minuto en el fondo. Algunos proponen que todos usen la misma cera, entregada por la organización. Otros creen que prepararlo es parte del deporte.']],['¿Nieve artificial para siempre?',['Permite competir con poco frío, pero gasta agua y energía. Muchas sedes históricas dejarán de ser fiables en unas décadas, según los estudios del clima.']]]},
practica:{t:'Mañana fría, mediodía húmedo',p:['Carrera popular de fondo en clásico. A las nueve hay -8 grados; a las doce se esperan +1.'],preguntas:[
['¿Qué problema habrá?',['La cera dura de la mañana **dejará de agarrar**. La blanda del mediodía se congelaría al salir.']],
['¿Qué solución es razonable?',['Cera para la temperatura de salida y una **segunda en el bolsillo** para poner en el avituallamiento. O esquís con piel, algo más lentos pero tranquilos.']]]},
ejercicios:[
{p:'Con un coeficiente de roce de 0,05 y 80 kilos, ¿cuántos newtons de freno hay en llano? Usa g = 9,8.',r:39.2,u:'N',tol:.1,pista:'0,05 × 80 × 9,8.',sol:'**39,2 newtons**.'},
{p:'Una cera nueva baja el coeficiente de 0,050 a 0,045. ¿Qué porcentaje mejora?',r:10,u:'%',tol:0,pista:'0,005 entre 0,050.',sol:'**10 %**.'},
{p:'Cada 100 metros de altitud hace unos 0,65 grados menos. Si en el valle, a 1.000 metros, hay 4 grados, ¿cuántos hay a 2.000?',r:-2.5,u:'°C',tol:.01,pista:'Resta 6,5.',sol:'4 - 6,5 = **-2,5 grados**.'}],
abierta:{p:'Explica a una niña de ocho años por qué resbala el hielo y comprueba que lo ha entendido.',
rubrica:['Uso una imagen cercana.','No digo nada falso por simplificar.','Propongo un experimento seguro.','Incluyo una pregunta de comprobación.'],
modelo:'¿Te acuerdas del patio el día que había canicas por el suelo? Andabas y los pies se te iban. El hielo es parecido. Está hecho de piececitas muy, muy pequeñas que se dan la mano unas a otras. Las de dentro están bien agarradas por todos los lados. Las de arriba del todo no tienen a nadie encima que las sujete, así que se mueven un poco, como las canicas. Cuando pones el pie, ruedan. Vamos a probarlo. Saca dos cubitos del congelador. Toca uno ahora mismo, con el dedo seco y muy poco rato. ¿Ves? Se pega un poco, casi no resbala. Está muy frío y las canicas de arriba están casi quietas. Ahora espera dos minutos y tócalo otra vez. ¡Zas! Se te escapa. Se ha calentado un poquito y las canicas se han puesto a correr. Te hago una pregunta para ver si me he explicado yo bien. Si hubiera un planeta muchísimo más frío que el congelador, ¿se podría patinar allí? Exacto: muy mal. Parecería que patinas en una acera. Anda, tira los cubitos al fregadero, que se nos está mojando la mesa.'},
resumen:['El hielo resbala por una capa superficial móvil.','Cada deporte prepara su hielo.','La nieve nueva araña y la húmeda hace ventosa.','Hay cera para deslizar y cera para agarrar.','El flúor está prohibido en competición.','Secar y encerar alarga la vida del material.'],
vocabulario:[['Coeficiente de roce','Número que dice cuánto frena una superficie.'],['Cera de agarre','La que permite impulsarse.'],['Estructura','Dibujo grabado en la suela.'],['Fluorado','Con compuestos de flúor.'],['Nieve artificial','La fabricada con agua y aire frío.']],
test:[
['¿Por qué resbala el hielo sobre todo?',['Porque el peso lo derrite','Por una capa superficial de moléculas sueltas','Porque es liso'],1,'El roce la favorece.'],
['¿Qué le ocurre al hielo con frío extremo?',['Resbala menos','Resbala más','No cambia'],0,'La capa móvil casi desaparece.'],
['¿Dónde va la cera de agarre?',['En las puntas','En los bastones','En el centro del esquí clásico'],2,'Es donde se pisa para impulsarse.'],
['¿Por qué se prohibió el flúor?',['Por caro','Por daño a la salud y al medio','Porque frenaba'],1,'Tarda muchísimo en desaparecer.'],
['¿Cómo es el hielo de patinaje artístico?',['Algo más blando','El más duro','Con gotas'],0,'Para clavar la punta y aterrizar.'],
['La suela está gris y seca. ¿Qué necesita?',['Lija','Agua caliente','Cera'],2,'Protege y desliza.']],
fuentes:[
['Wikipedia. Cera para esquís','https://en.wikipedia.org/wiki/Ski_wax'],
['Wikipedia. Esquí de fondo','https://en.wikipedia.org/wiki/Cross-country_skiing_(sport)'],
['Grist. Las primeras descalificaciones olímpicas por flúor','https://grist.org/accountability/the-olympics-just-saw-its-first-forever-chemical-disqualifications']]})

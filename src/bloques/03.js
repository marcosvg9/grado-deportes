// Bloque 03 · Hockey hierba, hielo y patines
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('03.01',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué el palo de hockey tiene una cara prohibida?',
clave:'En hockey hierba el palo tiene un lado plano y otro curvo, y **solo se puede jugar con el plano**. No hay palos para zurdos. Esa norma explica casi todo: cómo se conduce la bola, por dónde se roba y por qué se ataca más cómodo por la derecha.',
objetivos:['Explicar las reglas del palo, los pies y el área.','Distinguir push, golpeo, barrida y flick.','Entender el saque propio.','Conocer su historia y a sus grandes selecciones.'],
requiere:[],abre:['03.02','03.03'],
origen:[
'Los juegos con palo curvo son muy antiguos y aparecen en muchas culturas. El hockey moderno se ordenó en los **colegios ingleses del siglo XIX**.[^1]',
'Entró en los Juegos en 1908. En 1924 se quedó fuera por no tener federación internacional, y ese mismo año se fundó la **FIH**. Volvió en 1928.[^1] La **India** ganó ocho oros masculinos, seis de ellos seguidos. El torneo femenino empezó en 1980.',
'El cambio de la hierba natural al **campo artificial**, en los años setenta, transformó el juego: la bola corre recta y muy rápida.'],
hitos:[[1908,'Primer torneo olímpico masculino.'],[1924,'Se funda la federación internacional.'],[1928,'La India gana el primero de seis oros seguidos.'],[1976,'Primeros Juegos sobre césped artificial.'],[1980,'Primer torneo olímpico femenino.'],[1992,'España gana el oro femenino en Barcelona.'],[2009,'Se prueba el saque para uno mismo.'],[2026,'España es subcampeona del mundo masculina.']],
reglas:[
{t:'Campo, equipos y tiempo',p:['El campo mide **91,4 × 55 metros**. Juegan **once contra once** con cambios libres. El partido tiene **cuatro cuartos de quince minutos**.[^1] La bola es dura y pesa entre 156 y 163 gramos.']},
{t:'Palo y cuerpo',p:['Se juega solo con la **cara plana**. Para llevar la bola por la izquierda se gira el palo y se usa la punta hacia abajo: es el **revés**.','Los jugadores de campo **no pueden tocarla con el pie ni con el cuerpo**. Tampoco pueden tapar la bola con la espalda para que el rival no llegue. Se llama **obstrucción** y es lo que más cuesta entender a quien viene del fútbol.']},
{t:'El área y los goles',p:['Solo vale el gol si alguien del ataque toca la bola **dentro del área**, un semicírculo de 14,63 metros.[^1] Un tiro desde fuera que entra sin tocar a nadie no cuenta.']},
{t:'Saques y córner corto',p:['En un tiro libre puedes **pasártela a ti mismo** y seguir. Se probó en 2009 y aceleró el juego.[^1] Las faltas dentro del área dan un **penalti córner**, explicado en [[03.02]]. Si evitan un gol probable, hay **penalti stroke** desde 6,40 metros.']},
{t:'Tarjetas',p:['**Verde:** dos minutos fuera en partidos internacionales. **Amarilla:** cinco o más. **Roja:** expulsión definitiva.[^1]']}],
tecnica:[
{t:'Conducir',p:['La mano izquierda va arriba y gira el palo. La derecha acompaña, floja. La bola se lleva delante y a la derecha, para poder **levantar la vista**. El regate indio pasa la bola de derecha a revés muy deprisa.']},
{t:'Cuatro formas de mandar la bola',p:[{lista:['**Push:** se empuja, sin golpe previo. Precisa y rápida de hacer.','**Golpeo:** con recorrido del palo. Potente.','**Barrida:** el palo va casi tumbado.','**Flick:** se levanta la bola con la muñeca.']},'Levantarla hacia alguien que está cerca es **peligroso** y se castiga.']},
{t:'Robar',p:['Se baja el cuerpo, no solo el palo. Se espera a que la bola se separe del rival y se hace un gesto corto. Lanzarse deja un hueco detrás.']}],
tactica:[
{t:'La presión y el campo rápido',p:['Con cambios libres se puede presionar muy arriba durante unos minutos y rotar. La defensa intenta llevar el ataque rival hacia la **banda izquierda del atacante**, donde jugar de derecha es más incómodo.']},
{t:'Entrar en el área',p:['Llegar al área ya es media jugada, porque tirar no es la única opción. Muchos equipos buscan un pie defensor para forzar un **penalti córner**.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Doce selecciones por torneo.',c:'Cada cuatro años'},
{n:'Mundial',q:'16 selecciones por torneo. En 2026, en Bélgica y Países Bajos.[^2]',c:'Cada cuatro años'},
{n:'Pro League',q:'Las mejores selecciones, por concentraciones.',c:'Cada temporada'},
{n:'División de Honor y Liga femenina',q:'Primeras categorías españolas.',c:'Cada temporada'}],
cifras:[
{n:'Campo',v:'91,4 × 55 m',d:'Cien por sesenta yardas.',f:1},
{n:'Tiempo',v:'4 × 15 min',d:'Con descanso largo a la mitad.',f:1},
{n:'Bola',v:'156 a 163 g',d:'Dura y del tamaño de una de tenis, más o menos.',f:1},
{n:'Área',v:'14,63 m',d:'Dieciséis yardas.',f:1}],
vigentes:[
{n:'Campeona del mundo masculina',v:'Alemania',d:'2026. Ganó 1-0 a España en Wavre. Cuarto título.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo femenina',v:'Argentina',d:'2026. Ganó a Países Bajos en los penaltis. Tercer título.',f:3,revisada:'2026-12-31'},
{n:'Campeones olímpicos',v:'Países Bajos',d:'París 2024, en ambas categorías.',f:4,revisada:'2026-12-31'}],
practica:{t:'Una bola a la cara',p:['En un entrenamiento, una compañera remata alto con otra jugadora a tres metros.',{nota:'La bola es dura. Usa siempre protector bucal y espinilleras. Un golpe en un ojo, la pérdida de un diente o el dolor fuerte en la cara necesitan atención el mismo día. Tras un golpe en la cabeza, no se vuelve a jugar ese día.'}],preguntas:[
['¿Es falta aunque no la toque?',['Sí. Basta con que sea **juego peligroso**: que la rival tenga que apartarse por miedo razonable.']],
['¿Cómo lo corriges?',['Pararía el ejercicio y lo repetiría con una norma: a menos de cinco metros, la bola va por el suelo.','No basta con pedir cuidado. Hay que cambiar la situación para que no vuelva a pasar.']]]},
ejercicios:[
{p:'Una bola va a 100 km/h. ¿Cuántos segundos tarda en recorrer 14,6 metros?',r:.53,u:'s',tol:.01,pista:'100 / 3,6 = 27,8 m/s.',sol:'14,6 / 27,8 = **0,53 segundos**.'},
{p:'Un equipo entra 24 veces en el área y marca 3 goles. ¿Qué porcentaje de entradas acaba en gol?',r:12.5,u:'%',tol:.1,pista:'Divide.',sol:'3 / 24 = **12,5 %**.'},
{p:'El campo mide 91,4 × 55 metros. ¿Cuántos metros cuadrados son?',r:5027,u:'m²',tol:2,pista:'Multiplica.',sol:'**5.027 metros cuadrados**, unos dos tercios de un campo de fútbol.'}],
abierta:{p:'Una futbolista de catorce años quiere probar el hockey. ¿Qué le resultará fácil y qué tendrá que desaprender?',
rubrica:['Señalo lo que se parece al fútbol.','Explico la obstrucción y los pies.','Hablo de la postura y el palo.','Doy un primer objetivo realista.'],
modelo:'Le resultará fácil lo que no se ve: abrirse, apoyar, presionar en grupo y entender dónde hay espacio. Los sistemas se parecen muchísimo, así que sabrá colocarse desde el primer día. Lo difícil será dejar de usar el cuerpo. En fútbol protege el balón metiendo la cadera, y aquí eso es falta. Tendrá que aprender a proteger alejando la bola, no tapándola. También le pitarán muchos pies al principio, porque el instinto de pararla con la bota tarda semanas en desaparecer. Y le dolerán las piernas y la espalda: se juega más agachada de lo que parece por la tele. Le recomendaría doblar las rodillas, no la cintura. Su primer objetivo no sería marcar, sino recibir una bola parada, levantar la cabeza y dar un push de diez metros a una compañera. Cuando eso salga sin pensar, lo que ya sabe de fútbol aparecerá solo. Y que se compre un protector bucal antes que un palo caro.'},
resumen:['Solo se usa la cara plana del palo.','No se toca con el pie ni se tapa con el cuerpo.','El gol exige un toque de ataque dentro del área.','Son cuatro cuartos de quince minutos.','Uno puede pasarse la bola a sí mismo en un tiro libre.','La India dominó los primeros torneos olímpicos.'],
vocabulario:[['Push','Pase empujado, sin golpe previo.'],['Revés','Juego con el palo girado, por la izquierda.'],['Flick','Lanzamiento que levanta la bola con la muñeca.'],['Obstrucción','Tapar la bola con el cuerpo o el palo.'],['Penalti stroke','Lanzamiento directo contra el portero.'],['Área','Semicírculo desde el que se puede marcar.']],
test:[
['¿Con qué parte del palo se juega?',['Con las dos caras','Con la cara plana','Con el mango'],1,'La curva no está permitida.'],
['Un tiro desde fuera del área entra sin que nadie lo toque. ¿Es gol?',['No','Sí','Solo si es de falta'],0,'Hace falta un toque de ataque dentro.'],
['¿Qué es una obstrucción?',['Tirar alto','Entrar por detrás','Tapar la bola con el cuerpo'],2,'El rival debe poder jugarla.'],
['¿Cuánto dura una tarjeta verde internacional?',['Toda la parte','Dos minutos','Diez minutos'],1,'Es la más leve.'],
['¿Qué país ganó seis oros seguidos desde 1928?',['La India','Países Bajos','Alemania'],0,'Entre 1928 y 1956.'],
['¿Cómo se roba mejor la bola?',['Lanzándose al suelo','Empujando','Bajando el cuerpo y esperando a que se separe'],2,'La paciencia evita que te superen.']],
fuentes:[
['Wikipedia. Hockey hierba','https://en.wikipedia.org/wiki/Field_hockey'],
['Outlook India (2026). Alemania gana a España la final del Mundial','https://www.outlookindia.com/sports/hockey/germany-vs-spain-fih-mens-world-cup-2026-match-report-wavre'],
['EuroHockey (2026). Argentina, campeona del mundo','https://eurohockey.org/argentina-end-dutch-womens-world-cup-reign-as-belgium-win-bronze'],
['Wikipedia. Hockey hierba en París 2024','https://en.wikipedia.org/wiki/Field_hockey_at_the_2024_Summer_Olympics']]})

ampliar('03.02',{
tipo:'tema',minutos:45,
pregunta:'¿Qué pasa en los dos segundos que dura un penalti córner?',
clave:'El penalti córner es una jugada **ensayada contra otra ensayada**. Cinco defensores salen de su portería mientras el ataque saca, para y tira. Fuera de él, el hockey se parece al fútbol: ocupar bandas, crear líneas de pase y decidir dónde presionar.',
objetivos:['Explicar paso a paso el penalti córner.','Comparar el arrastre con el golpeo.','Organizar la salida de cinco defensores.','Reconocer las ideas básicas de ataque y presión.'],
requiere:['03.01'],abre:[],
desarrollo:[
{t:'Cuándo se concede',p:['Por una falta de la defensa dentro del área que no evita un gol probable, por una falta **intencionada** en los últimos 23 metros o si un defensor echa la bola a propósito por su línea de fondo.[^1]']},
{t:'Paso a paso',p:[{pasos:[['Colocación','Quien saca pone la bola en la línea de fondo, a diez metros del palo. Hasta cinco defensores esperan detrás de la línea; el resto, en el centro del campo.'],['Saque','La bola sale hacia el borde del área.'],['Parada','Alguien la detiene fuera del área. Es obligatorio que salga antes de tirar.'],['Tiro','Directo, amagado o con un pase más.'],['Rebote','Los demás atacan los palos.']]},'Desde el saque hasta el tiro pasan alrededor de **dos segundos**.']},
{t:'Golpear o arrastrar',p:['Si el primer tiro es un **golpeo**, debe cruzar la línea a menos de **46 centímetros** de altura, la de la tabla de la portería. Si es un **arrastre** o un empuje, puede ir alto.[^1]','Por eso triunfó el **arrastre**, *drag flick* en inglés. El jugador recoge la bola con el palo, la lleva pegada desde detrás del cuerpo y la suelta como una honda. En un estudio con cincuenta especialistas masculinos salía a **28,7 metros por segundo**, unos 103 km/h.[^2]','Lo que más se relacionaba con esa velocidad era la **velocidad del palo**, seguida de la distancia de arrastre.[^2]']},
{t:'Defenderlo',p:['El **primer corredor** sale directo al tirador para tapar su lado fuerte. El segundo cubre el pase. Otro defiende un palo. El portero sale uno o dos pasos y cierra ángulo.',{nota:'Quien corre hacia el tiro usa máscara, guante y protecciones. Aun así, un golpe a corta distancia puede ser grave. En categorías infantiles muchas federaciones limitan esta jugada.'}]},
{t:'Variantes',p:['Si el rival sale muy rápido, un pase corto lo deja atrás. Otra opción es desviar un tiro al palo. Un buen equipo tiene **tres o cuatro** y elige según lo que haya visto en los anteriores.']},
{t:'Atacar en juego abierto',p:['Entrar por la **derecha** permite pasar hacia el centro con la derecha del palo. Desde la izquierda se usa mucho el tiro de revés, que llega rápido y sorprende. Los pases largos por encima de la presión, llamados *aéreos*, rompen defensas adelantadas.']},
{t:'Presionar',p:['La **presión completa** busca el robo cerca del área rival. La **media** cierra el centro y espera un pase previsible. Con cambios libres y cuartos de quince minutos, los equipos cambian de una a otra varias veces por partido.']}],
debate:{probado:['La bola debe salir del área antes del tiro.','Un golpeo directo no puede ir más alto que la tabla.','La velocidad del palo se relaciona con la del arrastre.'],
discutido:[['¿Pesa demasiado el penalti córner?',['A favor: es una habilidad espectacular y premia el ataque. En contra: algunos equipos buscan más el pie del rival que el gol. Se han probado normas para dar más valor a los goles de jugada, sin acuerdo duradero.']],['¿Habría que limitarlo por seguridad?',['Las protecciones han mejorado, y también la potencia. Una idea es alejar el punto de tiro. Quien se opone teme perder una jugada que distingue al hockey.']]]},
practica:{t:'El quinto penalti córner',p:['Has fallado cuatro. Tu especialista tira siempre a la derecha del portero y su primer corredor llega muy cerca.'],preguntas:[
['¿Qué información tienes?',['Que el corredor sale **recto al tirador**. Por tanto, deja libre a quien esté a su lado.']],
['¿Qué haces?',['Usaría una variante: parada, amago de arrastre y pase corto a la izquierda. Si no sale, al menos la próxima vez el corredor dudará medio segundo.','Repetir lo mismo con más fuerza sería la peor opción.']]]},
ejercicios:[
{p:'Un arrastre sale a 28,7 m/s. ¿Cuántos km/h son?',r:103.3,u:'km/h',tol:.3,pista:'Multiplica por 3,6.',sol:'28,7 × 3,6 = **103,3 km/h**.'},
{p:'Si se tira a 14 metros con esa velocidad, ¿cuántos segundos tiene el portero?',r:.49,u:'s',tol:.01,pista:'Divide 14 entre 28,7.',sol:'14 / 28,7 = **0,49 segundos**.'},
{p:'Un equipo tuvo 32 penaltis córner y marcó 7. ¿Qué porcentaje acertó?',r:21.9,u:'%',tol:.1,pista:'Divide.',sol:'7 / 32 = **21,9 %**.'}],
abierta:{p:'Prepara tres variantes de penalti córner para un equipo aficionado sin especialista en arrastre.',
rubrica:['Las variantes son distintas entre sí.','Asigno papeles claros.','Pienso en el rebote.','Explico cuándo usar cada una.'],
modelo:'Sin arrastre no podemos tirar alto con potencia, así que hay que ser más listos. Variante uno: golpeo raso al palo contrario, con dos compañeras esperando en los postes. No busco que entre directa, sino el desvío. La usaría siempre la primera, para que nos respeten. Variante dos: el mismo saque, la misma parada, y quien va a golpear pasa corto a su derecha. La que recibe entra en el área y tira cruzado. Sirve cuando el primer corredor sale muy rápido. Variante tres: el saque va más a la izquierda, a otra pareja, para que la defensa tenga que girar. Es la más difícil, así que la guardaría para un momento importante. Los papeles no cambian nunca: una saca, una para, una tira, dos van a los palos y otra se queda para evitar el contraataque. Diez repeticiones de cada una por semana, con saque y parada limpios. La mayoría de estos fallos no son del tiro, sino de una mala parada.'},
resumen:['El penalti córner enfrenta a cinco defensores con el ataque.','La bola debe salir del área antes de tirar.','El golpeo directo va bajo; el arrastre puede ir alto.','La velocidad del palo ayuda a la de la bola.','El primer corredor tapa al tirador.','Variar jugadas crea dudas.'],
vocabulario:[['Arrastre','Tiro en que la bola acompaña al palo antes de salir.'],['Primer corredor','Defensor que sale hacia el tirador.'],['Tabla','Parte baja de la portería, de 46 centímetros.'],['Aéreo','Pase largo por el aire.'],['Variante','Jugada alternativa a la principal.']],
test:[
['¿Cuántos defensores, como máximo, esperan en su línea?',['Once','Cinco','Tres'],1,'Contando al portero.'],
['¿Qué debe ocurrir antes de tirar?',['Que la bola salga del área','Que pite el árbitro dos veces','Que la toque el portero'],0,'Después se vuelve a meter.'],
['¿Por qué se impuso el arrastre?',['Porque no se puede parar','Porque lo exige la norma','Porque puede ir alto desde el primer tiro'],2,'El golpeo tiene límite de altura.'],
['¿Qué se relaciona más con la velocidad del arrastre?',['El peso del jugador','La velocidad del palo','El color de la bola'],1,'Es lo que encontró el estudio.'],
['El corredor sale recto y muy rápido. ¿Qué haces?',['Paso corto al lado','Tiro igual, más fuerte','Espero'],0,'Queda fuera de la jugada.'],
['¿Qué permite presionar a ratos con tanta intensidad?',['El tamaño de la bola','La falta de portero','Los cambios libres'],2,'Se rota a quien está cansado.']],
fuentes:[
['Wikipedia. Penalti córner','https://en.wikipedia.org/wiki/Penalty_corner'],
['Palaniappan y Sundar. Análisis biomecánico del arrastre','https://sprinz.aut.ac.nz/__data/assets/pdf_file/0009/203130/239_1515_Palaniappan.pdf']]})

ampliar('03.03',{
tipo:'deporte',minutos:35,
pregunta:'¿Cómo cambia el hockey si no se puede golpear la bola?',
clave:'En hockey sala **solo se empuja y se desvía**. La bola va siempre por el suelo, salvo al tirar a portería. Las bandas tienen tablas para hacer paredes. El resultado es un juego de ángulos, muy rápido y con muchos goles, parecido en espacios al balonmano.',
objetivos:['Señalar sus diferencias con el hockey hierba.','Usar las tablas como un compañero más.','Defender agachado y en grupo.','Conocer sus campeones.'],
requiere:['03.01'],abre:[],
origen:[
'Se desarrolló en **Alemania en los años cincuenta**. El invierno impedía jugar fuera, y los pabellones de balonmano ya tenían pista y porterías.[^1]',
'La federación internacional asumió sus reglas en los años sesenta. El primer Mundial se disputó en 2003, en Leipzig, y Alemania ganó los dos títulos.',
'Para muchos países del centro y del este de Europa es más que un complemento. Austria y Polonia, por ejemplo, han logrado títulos mundiales aquí y no al aire libre.'],
hitos:[[1950,'Primeros partidos organizados en Alemania.'],[1974,'Primer Campeonato de Europa.'],[2003,'Primer Mundial, en Leipzig.'],[2025,'Polonia gana su primer Mundial femenino.']],
reglas:[
{t:'Pista y equipos',p:['La pista mide entre **36 y 44 metros de largo** y de 18 a 22 de ancho. La portería es como la de balonmano: tres metros por dos. Son **seis por equipo**, uno de ellos portero, y hasta doce convocados. Los cambios son libres.[^1]','Se juegan dos partes de veinte minutos o cuatro cuartos de diez, según la competición.']},
{t:'Nada de golpear',p:['La bola se **empuja, se desvía o se arrastra**. No se puede levantar, salvo para tirar a portería desde el área, que tiene un radio de nueve metros.[^1] Una bola que bota alta fuera del tiro es falta.']},
{t:'Tablas',p:['A los lados hay listones bajos que devuelven la bola. Puede jugarse contra ellos tantas veces como se quiera.[^1] En el fondo no hay tablas.']},
{t:'Defender en el suelo',p:['No se puede jugar tumbado ni bloquear con el cuerpo. El **palo** sí puede ponerse horizontal, pegado al suelo, para cerrar líneas de pase. Un jugador de campo que toca la bola con los pies comete falta.']}],
tecnica:[
{t:'La postura',p:['Se juega aún más bajo que en hierba. La mano izquierda casi toca el suelo al defender. Con las piernas fuertes y la espalda recta se aguanta; doblando la cintura, no.']},
{t:'Jugar con la tabla',p:['La bola sale con un ángulo parecido al de entrada. Un pase a la tabla supera a un defensor sin levantarla. Hay que calcular también la **velocidad**, porque en cada rebote pierde algo.']},
{t:'Arrastrar al portero',p:['Muchos goles nacen de un tiro raso y colocado, no de uno fuerte. El portero suele tumbarse, así que el hueco está **por encima** de él o en el segundo palo.']}],
tactica:[
{t:'Cerrar líneas, no personas',p:['Con seis jugadores, la defensa forma una pequeña pared de palos y deja libre la zona menos peligrosa. Salir solo a robar abre dos pasillos. Se roba cuando el rival va hacia una esquina.']},
{t:'Superioridad con el portero fuera',p:['Si se va perdiendo, se quita al portero y se ataca con seis. Con tan poco espacio y las tablas, mantener la posesión es más fácil que en hierba. El riesgo es una bola suelta hacia la portería vacía.']}],
competiciones:[
{n:'Mundial',q:'Selecciones. El último fue en Poreč, Croacia, en 2025.[^2]',c:'Sin periodicidad fija'},
{n:'Campeonato de Europa',q:'Selecciones europeas, por divisiones.',c:'Cada dos años'},
{n:'Copa de clubes de Europa',q:'Campeones nacionales.',c:'Cada invierno'},
{n:'Campeonato de España',q:'Clubes, en una temporada corta de invierno.',c:'Cada año'}],
cifras:[
{n:'Jugadores',v:'6 por equipo',d:'En hierba son once.',f:1},
{n:'Pista',v:'36 a 44 m',d:'De largo.',f:1},
{n:'Portería',v:'3 × 2 m',d:'La misma que en balonmano.',f:1},
{n:'Área',v:'9 m',d:'De radio.',f:1}],
vigentes:[
{n:'Campeona del mundo femenina',v:'Polonia',d:'2025, en Poreč. Ganó 1-0 a Austria. Primer título.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo masculina',v:'Alemania',d:'2025, en Poreč. Ganó a Austria en los penaltis tras empatar a 6.',f:2,revisada:'2026-12-31'}],
practica:{t:'Dos meses de sala',p:['Tu equipo de hierba para en invierno. Puedes hacer ocho semanas de sala o entrenar físico.'],preguntas:[
['¿Qué ganas con la sala?',['Muchos más contactos con la bola, control en poco espacio y defensa con el palo abajo. Son cosas que en hierba se practican poco.']],
['¿Qué vigilas?',['La espalda y las ingles, que trabajan en una postura muy baja. Empezaría con sesiones cortas y haría fuerza dos días por semana.','Y las zapatillas: el suelo agarra más que el césped artificial mojado, y los giros castigan rodilla y tobillo.']]]},
ejercicios:[
{p:'Una pista de 40 × 20 metros con doce jugadores. ¿Cuántos metros cuadrados tocan a cada uno?',r:66.7,u:'m²',tol:.1,pista:'800 entre 12.',sol:'800 / 12 = **66,7 metros cuadrados**. En hierba son 228.'},
{p:'Un partido acaba 7-5 en 40 minutos. ¿Cada cuántos minutos hay un gol?',r:3.33,u:'min',tol:.02,pista:'40 entre 12.',sol:'**3,3 minutos**.'}],
abierta:{p:'Explica a un entrenador de fútbol por qué el hockey sala se parece al fútbol sala y en qué se diferencian sus paredes.',
rubrica:['Señalo dos parecidos tácticos.','Explico el papel de las tablas.','Explico el límite de altura.','Propongo un ejercicio.'],
modelo:'Se parecen en lo que más importa: pocos jugadores, poco espacio y todo el mundo ataca y defiende. En los dos se rota para sacar a un defensor de su sitio, se busca el segundo palo y se puede quitar al portero al final. También en los dos salir a robar sin apoyo es un regalo. Ahora las diferencias. En fútbol sala, si la pelota toca la línea, se para. Aquí hay una tabla que la devuelve, así que la banda es un compañero más. Puedes pasar por detrás de un rival usando un rebote, y puedes salir de la presión sin mirar a nadie. A cambio, no hay globos ni pases por encima: la bola debe ir por el suelo hasta que tiras a puerta. Eso hace que la defensa cierre pasillos con el palo tumbado, algo que con los pies no existe. Para probarlo, pon un banco sueco en cada banda de tu pista y juega cuatro contra cuatro a ras de suelo. En diez minutos tus jugadores entenderán de qué hablo.'},
resumen:['La bola se empuja, no se golpea.','Solo se levanta para tirar.','Las tablas sirven para hacer paredes.','Juegan seis por equipo.','Se defiende cerrando líneas con el palo abajo.','Polonia y Alemania ganaron los Mundiales de 2025.'],
vocabulario:[['Tabla','Listón lateral que devuelve la bola.'],['Desvío','Cambio de dirección con un toque corto.'],['Pasillo','Hueco por el que puede pasar un pase.'],['Segundo palo','El más lejano a la bola.'],['Pared','Pase y devolución para superar a un rival.']],
test:[
['¿Qué está prohibido fuera del tiro?',['Pasar a la tabla','Levantar la bola','Empujarla'],1,'Debe ir por el suelo.'],
['¿Dónde nació el hockey sala?',['En Alemania','En la India','En Argentina'],0,'Buscaban jugar en invierno.'],
['¿Cuántos jugadores tiene cada equipo en pista?',['Cinco','Siete','Seis'],2,'Uno de ellos es el portero.'],
['¿Para qué sirven las tablas?',['Para separar al público','Para jugar la bola contra ellas','Para apoyarse'],1,'Mantienen el juego vivo.'],
['¿Cómo se defiende mejor?',['Cerrando líneas en grupo','Saliendo solo a robar','Tumbándose'],0,'Salir solo abre dos pasillos.'],
['¿Cuánto mide el radio del área?',['14,63 metros','6 metros','9 metros'],2,'El de hierba es el de 14,63.']],
fuentes:[
['Wikipedia. Hockey sala','https://en.wikipedia.org/wiki/Indoor_hockey'],
['EuroHockey (2025). Polonia y Alemania, campeonas del mundo','https://eurohockey.org/poland-win-first-ever-fih-indoor-world-cup-title-as-germany-land-mens-gold-in-croatia']]})

ampliar('03.04',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué en hockey sobre hielo se cambia de jugadores cada minuto?',
clave:'Patinar al máximo agota en menos de un minuto. Por eso el hockey sobre hielo se juega por **turnos muy cortos**, con cambios sin parar el partido. Seis contra seis, un disco de goma y dos reglas que ordenan el espacio: el **fuera de juego** y el **despeje prohibido**.',
objetivos:['Leer las líneas de la pista.','Explicar el fuera de juego y el despeje prohibido.','Saber qué pasa con cada castigo.','Conocer los riesgos de un deporte de contacto sobre patines.'],
requiere:[],abre:['03.05','03.06'],
origen:[
'Se formó en **Canadá** en el siglo XIX, mezclando juegos de palo llegados de Europa con el patinaje. El primer partido bajo techo del que hay noticia se jugó en **Montreal el 3 de marzo de 1875**, con un disco plano de madera para que no saltara hacia el público.[^1]',
'La federación internacional nació en 1908. Entró en los Juegos en **1920**, que eran de verano, y pasó a los de invierno en 1924. Las mujeres tienen Mundial desde 1990 y torneo olímpico desde 1998.'],
hitos:[[1875,'Primer partido conocido bajo techo, en Montreal.'],[1908,'Nace la federación internacional.'],[1917,'Se funda la NHL.'],[1920,'Primer torneo olímpico.'],[1959,'Un portero, Jacques Plante, empieza a usar máscara de forma habitual.'],[1998,'Primer torneo olímpico femenino.'],[2026,'Estados Unidos gana los dos oros olímpicos.']],
reglas:[
{t:'Equipos y tiempo',p:['En pista hay **seis por equipo**: tres delanteros, dos defensas y portero. Los cambios son libres y se hacen **en marcha**. Se juegan **tres periodos de veinte minutos a reloj parado**.[^1]']},
{t:'La pista',p:['Mide unos 60 metros de largo. La internacional es más ancha que la norteamericana. Dos **líneas azules** separan la zona de defensa, la neutral y la de ataque. La **roja** parte la pista en dos. Detrás de las porterías también se juega.']},
{t:'Fuera de juego y despeje prohibido',p:['**Fuera de juego:** ningún atacante puede entrar en la zona de ataque **antes que el disco**.[^1] Cuentan los patines respecto a la línea azul.','**Despeje prohibido** o *icing*: si un equipo lanza el disco desde su campo hasta pasar la línea de gol rival sin que nadie lo toque, se saca en su propia zona. El equipo en inferioridad sí puede hacerlo.']},
{t:'Castigos',p:['Una falta **menor** son dos minutos en el banquillo de castigo y el equipo juega con uno menos. Una **mayor** son cinco.[^1] En la menor, el castigo termina antes si el rival marca. Si se impide con falta una ocasión muy clara, hay **lanzamiento de penalti**.']},
{t:'El contacto',p:['En categoría masculina se permite **cargar con el cuerpo** a quien lleva el disco. Están prohibidos los golpes en la cabeza, por la espalda y con el palo. En el juego femenino la carga está mucho más limitada.[^1]']}],
tecnica:[
{t:'Patinar',p:['Se patina con las rodillas muy flexionadas y empujando hacia fuera. Importan más los **arranques, los giros y el patinaje hacia atrás** que la velocidad punta. Los jugadores alcanzan entre 30 y 50 km/h.[^1]']},
{t:'Llevar y pasar el disco',p:['El disco se acuna con la pala, cambiando de lado. Para recibir, la pala cede un poco, como al coger un huevo. Muchos pases van **contra la valla**.']},
{t:'Cuatro tiros',p:[{lista:['**De muñeca:** preciso y difícil de leer.','**Corto:** poco gesto, sale antes.','**De revés:** incómodo para el portero.','**Golpeo largo:** el más potente y el más lento de preparar.']},'El disco puede llegar a **160 km/h** en un tiro muy fuerte.[^2]']}],
tactica:[
{t:'Turnos de menos de un minuto',p:['Un equipo tiene cuatro líneas de ataque y tres parejas de defensa que se van turnando. El mejor momento para cambiar es con el disco lejos de tu portería. Un cambio tardío deja a cinco jugadores cansados encerrados en su zona.']},
{t:'Entrar con el disco o lanzarlo',p:['Si hay espacio, se entra conduciendo. Si la línea azul está cerrada, se tira el disco al fondo y se persigue. Entrar **controlado** suele crear más ocasiones, pero perderlo en esa línea regala un contraataque.']}],
competiciones:[
{n:'NHL',q:'32 equipos de Estados Unidos y Canadá. Véase [[03.06]].',c:'De otoño a junio'},
{n:'Campeonato del Mundo',q:'16 selecciones en la máxima categoría.',c:'Cada año'},
{n:'Juegos Olímpicos de Invierno',q:'Torneo masculino y femenino.[^3]',c:'Cada cuatro años'},
{n:'PWHL',q:'Liga profesional femenina de Norteamérica.',c:'Cada temporada'}],
cifras:[
{n:'Tiempo',v:'3 × 20 min',d:'A reloj parado.',f:1},
{n:'Disco',v:'76 × 25 mm',d:'Diámetro y grosor. Goma vulcanizada.',f:2},
{n:'Peso del disco',v:'156 a 170 g',d:'Se enfría antes del partido para que bote menos.',f:2},
{n:'Falta menor',v:'2 min',d:'Con un jugador menos.',f:1},
{n:'Velocidad',v:'30 a 50 km/h',d:'La de los patinadores.',f:1}],
vigentes:[
{n:'Campeona olímpica masculina',v:'Estados Unidos',d:'2026. Ganó a Canadá 2-1 en la prórroga.',f:3,revisada:'2026-12-31'},
{n:'Campeona olímpica femenina',v:'Estados Unidos',d:'2026. También ganó a Canadá 2-1 en la prórroga.',f:3,revisada:'2026-12-31'},
{n:'Campeona del mundo masculina',v:'Finlandia',d:'2026. Ganó a Suiza 1-0 en la prórroga.',f:4,revisada:'2026-12-31'}],
practica:{t:'Golpe contra la valla',p:['En un partido de cadetes, un jugador choca de espaldas contra la valla. Se levanta, dice que está bien y quiere seguir.',{nota:'Si no mueve bien brazos o piernas, le duele el cuello, vomita, está confuso o ha perdido el conocimiento, no lo muevas y llama al 112. Ante la sospecha de conmoción, no vuelve a jugar ese día, aunque insista.'}],preguntas:[
['¿Puede volver si dice que está bien?',['No decide el jugador. Si hay **cualquier signo** de conmoción, sale y lo valora un profesional sanitario. Los síntomas pueden aparecer horas después.']],
['¿Qué haría el equipo para evitarlo?',['Enseñar a no cargar nunca a quien da la espalda a la valla y a recibir allí con el cuerpo de lado. El casco reduce lesiones graves de cráneo, pero no impide una conmoción.']]]},
ejercicios:[
{p:'Un tiro va a 160 km/h desde 18 metros. ¿Cuántos segundos tarda en llegar?',r:.405,u:'s',tol:.01,pista:'160 / 3,6 = 44,4 m/s.',sol:'18 / 44,4 = **0,41 segundos**, sin contar que se frena un poco.'},
{p:'Un delantero juega 18 minutos en turnos de 45 segundos. ¿Cuántos turnos hace?',r:24,u:'',tol:0,pista:'18 minutos son 1.080 segundos.',sol:'1.080 / 45 = **24 turnos**.'},
{p:'El portero recibió 31 tiros y encajó 2 goles. ¿Qué porcentaje paró?',r:93.5,u:'%',tol:.1,pista:'Paró 29.',sol:'29 / 31 = **93,5 %**.'}],
abierta:{p:'Explica el fuera de juego y el despeje prohibido a alguien que solo conoce el fútbol.',
rubrica:['Parto de algo conocido.','Explico qué línea importa en cada caso.','Digo para qué sirve cada regla.','Doy un ejemplo corto.'],
modelo:'El fuera de juego del fútbol depende de dónde está el último defensa, así que la línea se mueve. En hockey es mucho más sencillo: la línea está pintada, es azul y no se mueve. La regla dice que el disco entra primero. Si yo cruzo la línea azul antes que el disco, está mal, haya defensas o no. Si dentro de la zona el disco sale, todos mis compañeros tienen que salir también antes de volver a entrar. Sirve para que nadie se quede pescando junto a la portería. El despeje prohibido resuelve otro problema. En fútbol, un equipo agobiado puede dar un patadón y respirar. Aquí, si lanzas el disco desde tu mitad hasta el fondo contrario sin que nadie lo toque, se para el juego y se saca otra vez junto a tu portería. Además, en muchas ligas no puedes cambiar a los jugadores cansados. Hay una excepción lógica: si te falta alguien por castigo, sí puedes despejar. Resumen: el disco entra antes que tú, y no se vale tirarlo lejos para descansar.'},
resumen:['Juegan seis por equipo y los cambios son continuos.','El disco debe entrar antes que los atacantes.','No se puede despejar desde el propio campo al fondo.','La falta menor son dos minutos con uno menos.','Los turnos suelen durar menos de un minuto.','Ante una posible conmoción no se vuelve al partido.'],
vocabulario:[['Línea azul','La que abre la zona de ataque.'],['Icing','Despeje prohibido desde el propio campo.'],['Carga','Choque legal con el cuerpo.'],['Banquillo de castigo','Donde se cumple una sanción.'],['Saque neutral','El árbitro deja caer el disco entre dos jugadores.'],['Turno','Rato seguido que una línea pasa en la pista.']],
test:[
['¿Cuándo hay fuera de juego?',['Si no hay dos defensas por delante','Si un atacante entra en la zona antes que el disco','Si el portero sale'],1,'La línea azul no se mueve.'],
['¿Cuánto dura una falta menor?',['Dos minutos','Cinco minutos','Todo el periodo'],0,'Y acaba antes si marca el rival.'],
['¿Quién puede despejar al fondo sin sanción?',['El que va ganando','El equipo local','El equipo en inferioridad'],2,'Es la excepción del icing.'],
['¿Por qué los turnos son cortos?',['Por norma','Porque patinar al máximo agota enseguida','Por la televisión'],1,'Se cambia antes de perder velocidad.'],
['¿Dónde se jugó el primer partido conocido bajo techo?',['En Londres','En Estocolmo','En Montreal'],2,'En 1875.'],
['Un jugador está confuso tras un golpe. ¿Qué toca?',['Sacarlo y que lo valoren','Darle agua y seguir','Esperar al descanso'],0,'No vuelve ese día.'],
['¿Cómo está el reloj cuando se para el juego?',['Sigue corriendo','También se para','Lo decide el capitán'],1,'Son veinte minutos efectivos.']],
fuentes:[
['Wikipedia. Hockey sobre hielo','https://en.wikipedia.org/wiki/Ice_hockey'],
['Wikipedia. El disco de hockey','https://en.wikipedia.org/wiki/Hockey_puck'],
['Wikipedia. Hockey sobre hielo en los Juegos de 2026','https://en.wikipedia.org/wiki/Ice_hockey_at_the_2026_Winter_Olympics'],
['Click2Houston (2026). Finlandia, campeona del mundo','https://www.click2houston.com/sports/2026/05/31/finland-beats-switzerland-1-0-in-overtime-to-win-mens-ice-hockey-world-championship/']]})

ampliar('03.05',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué un equipo quita a su portero cuando va perdiendo?',
clave:'El hockey sobre hielo se decide en momentos de **desigualdad**: cinco contra cuatro por un castigo, tres contra dos en un contraataque o seis contra cinco con la portería vacía. El equipo que sabe crearlos y defenderlos gana muchos partidos sin dominar el resto.',
objetivos:['Describir el trabajo de cada línea.','Calcular el acierto en superioridad e inferioridad.','Entender el ángulo y la mariposa del portero.','Valorar cuándo conviene retirar al portero.'],
requiere:['03.04'],abre:[],
desarrollo:[
{t:'Líneas y parejas',p:['Los delanteros juegan en **tríos fijos**: un central y dos extremos. Los defensas, en parejas. Un equipo suele tener cuatro tríos y tres parejas.','El entrenador elige qué línea pone contra cuál. El equipo de casa hace el último cambio antes de cada saque, así que puede buscar el **emparejamiento** que le conviene.']},
{t:'Superioridad: crear un tiro limpio',p:['Con cinco contra cuatro, lo más visto es el **1-3-1**: una persona arriba, tres en medio y una junto a la portería. El disco se mueve rápido para que el portero tenga que deslizarse de lado a lado.','En la temporada 2025-26 de la NHL, la media de acierto en superioridad fue del **21,1 %**. Es decir, aproximadamente una de cada cinco acaba en gol.[^1]']},
{t:'Inferioridad: cerrar el centro',p:['Cuatro jugadores forman un **cuadrado o un rombo** y dejan pasar por fuera. Bloquean tiros y, cuando recuperan, despejan al fondo sin que sea falta. La media de esa temporada fue del **78,9 %** de castigos superados.[^1]',{tabla:{cab:['Situación','Objetivo'],filas:[['5 contra 4','Mover al portero de lado a lado'],['4 contra 5','Cerrar el centro y despejar'],['4 contra 4','Aprovechar el espacio'],['6 contra 5','Empatar sin portero']],pie:'Cuatro situaciones habituales.'}}]},
{t:'El portero y los ángulos',p:['Al salir un paso, el portero tapa más portería. Si sale demasiado, un pase lateral lo deja vendido.','En el estilo **mariposa** baja las rodillas y abre las piernas para cerrar la parte baja. El hueco entre ellas se conoce como *five-hole*.[^2] Los tiros altos y los pases cruzados son la respuesta del ataque.']},
{t:'El porcentaje de paradas engaña',p:['Un portero con el 92 % puede haber recibido tiros lejanos, y otro con el 90 %, remates a dos metros. Por eso se usan **goles esperados**, como en [[14.02]]. Además, pocos partidos dicen poco: la suerte pesa mucho.']},
{t:'Quitar al portero',p:['Si queda poco tiempo y vas un gol por debajo, perder por uno o por dos da igual. Cambiar al portero por otro atacante **aumenta tu opción de empatar**, aunque también la de encajar.','El segundo riesgo casi no cuesta puntos. Por eso muchos analistas defienden hacerlo **antes** de lo que se hacía por costumbre.']},
{t:'El saque neutral',p:['Cada parada se reanuda con un saque neutral. Ganarlo en zona de ataque puede dar un tiro en dos segundos. Los centrales lo entrenan, y los entrenadores eligen quién lo disputa según el lado.']}],
debate:{probado:['En la NHL se marca más o menos en una de cada cinco superioridades.','El equipo en inferioridad puede despejar sin que se pite icing.','Un gol en contra con la portería vacía no cambia una derrota por uno.'],
discutido:[['¿Cuándo hay que quitar al portero?',['Los modelos suelen recomendar hacerlo con varios minutos por jugar. Los entrenadores se resisten, porque un gol a puerta vacía se recuerda más que un empate que nunca llegó.']],['¿Sirve tener a un jugador duro para proteger al resto?',['Quien lo defiende dice que disuade. Quien lo critica recuerda que ocupa un sitio, suma castigos y pone en riesgo su propia salud. Las ligas han reducido mucho las peleas.']]]},
practica:{t:'Quedan tres minutos',p:['Pierdes 2-1. Tienes un saque neutral en la zona de ataque y tus mejores jugadores están descansados.'],preguntas:[
['¿Quitas al portero?',['Sí, es un buen momento: el disco está lejos de tu portería, tienes posible posesión y la gente adecuada en pista.']],
['¿Y si pierdes el saque?',['Lo primero es presionar al que lleva el disco para que no pueda apuntar a tu portería. Un compañero debe quedarse por detrás.','Si marcan, habrás perdido igual. La decisión se juzga por lo que sabías, no por el resultado.']]]},
ejercicios:[
{p:'Un equipo tuvo 260 superioridades y marcó en 60. ¿Qué porcentaje acertó?',r:23.1,u:'%',tol:.1,pista:'Divide.',sol:'60 / 260 = **23,1 %**, por encima de la media.'},
{p:'Un equipo sufrió 240 castigos y encajó 48 goles en ellos. ¿Qué porcentaje superó?',r:80,u:'%',tol:.1,pista:'Resta primero.',sol:'(240 - 48) / 240 = **80 %**.'},
{p:'Ejemplo inventado: con portero empatas el 12 % de las veces; sin él, el 20 %. En 50 partidos, ¿cuántos empates más esperas?',r:4,u:'partidos',tol:.05,pista:'La diferencia es de ocho puntos.',sol:'50 × 0,08 = **4 partidos**.'}],
abierta:{p:'Explica a un aficionado enfadado por qué fue buena decisión quitar al portero aunque el rival marcara.',
rubrica:['Separo decisión y resultado.','Comparo lo que se gana y lo que se pierde.','Uso una cuenta sencilla.','Reconozco un límite del argumento.'],
modelo:'Entiendo el enfado, porque ver el disco entrar despacio en una portería vacía duele. Pero piensa en lo que nos jugábamos. Íbamos perdiendo por uno y quedaban dos minutos. Si no hacíamos nada, lo más probable era perder. Si quitábamos al portero, podían pasar dos cosas: empatar, que nos daba al menos un punto, o perder por dos en vez de por uno, que en la clasificación vale lo mismo. Imagina, con números inventados, que con portero empatamos una vez de cada diez y sin él, dos. También nos marcarán más, pero eso casi no nos cuesta nada. Así que doblamos las opciones a cambio de un marcador más feo. Hoy salió mal, y en la mayoría de las noches saldrá mal, porque dos de cada diez siguen siendo pocas. Eso no lo convierte en un error. Te doy la razón en una cosa: si al final del curso contara la diferencia de goles, habría que pensarlo un poco más. Y quitarlo justo cuando el rival tiene el disco sí habría sido una mala idea.'},
resumen:['Los delanteros juegan en tríos y los defensas en parejas.','Una superioridad acaba en gol una de cada cinco veces, más o menos.','En inferioridad se cierra el centro.','El portero busca tapar ángulo.','Pocos partidos no bastan para juzgar a un portero.','Quitar al portero tiene sentido cuando ya se va perdiendo.'],
vocabulario:[['Superioridad','Jugar con más gente por un castigo rival.'],['Inferioridad','Jugar con menos por un castigo propio.'],['Mariposa','Postura del portero con rodillas al hielo.'],['Five-hole','Hueco entre las piernas del portero.'],['Emparejamiento','Qué línea juega contra cuál.']],
test:[
['¿Qué busca un 1-3-1?',['Descansar','Mover al portero de lado a lado','Despejar'],1,'El tiro tras un pase cruzado es difícil de parar.'],
['¿Cuántas superioridades acaban en gol, aproximadamente?',['Una de cada cinco','La mitad','Casi todas'],0,'La media fue del 21,1 %.'],
['¿Qué cierra la mariposa?',['La parte alta','Los costados de la pista','La parte baja de la portería'],2,'A cambio deja algo arriba.'],
['¿Por qué se quita al portero perdiendo por uno?',['Porque está cansado','Porque perder por dos cuesta casi lo mismo','Porque lo exige la norma'],1,'El riesgo es asimétrico.'],
['¿Cómo se defiende la inferioridad?',['Cerrando el centro','Persiguiendo al disco','Con dos porteros'],0,'Se deja el tiro lejano.'],
['¿Qué le falta al porcentaje de paradas?',['El nombre del portero','Los goles','La dificultad de los tiros'],2,'No todos los tiros valen igual.']],
fuentes:[
['Inside The Rink (2026). Estadísticas básicas de equipo','https://insidetherink.com/inside-the-stats-basic-team-stats/'],
['Wikipedia. Portero de hockey sobre hielo','https://en.wikipedia.org/wiki/Goaltender']]})

ampliar('03.06',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué la mejor selección del mundo casi nunca juega con los mejores en el Mundial?',
clave:'El hockey sobre hielo tiene tres cimas que no se parecen. La **NHL** es la mejor liga, el **Mundial** se juega cada año cuando sus eliminatorias aún no han acabado, y los **Juegos** solo reúnen a todos si la liga acepta parar.',
objetivos:['Explicar cómo funciona la temporada de la NHL.','Comparar liga, Mundial y Juegos.','Entender el conflicto de calendario.','Conocer a los campeones vigentes.'],
requiere:['03.04'],abre:[],
desarrollo:[
{t:'La NHL',p:['Se fundó en **Montreal el 26 de noviembre de 1917**. Hoy tiene **32 equipos**: 25 de Estados Unidos y 7 de Canadá.[^1] Entre 1942 y 1967 solo hubo seis, los llamados *seis originales*.[^1]','Cada equipo juega **82 partidos**. Ganar vale dos puntos y perder en la prórroga o en los penaltis, uno.[^2] Ese punto hace que casi nadie pierda del todo un partido igualado y comprime la clasificación.']},
{t:'Las eliminatorias',p:['Pasan 16 equipos. Cada cruce se gana con **cuatro victorias** de siete partidos.[^1] En la liga regular, la prórroga es de tres contra tres y dura cinco minutos. En eliminatorias se sigue cinco contra cinco, en periodos de veinte, **hasta que alguien marca**. Algunos partidos han acabado de madrugada.']},
{t:'La Copa Stanley',p:['La donó en 1892 el gobernador general de Canadá, así que es **más antigua que la liga**. Los Montreal Canadiens son los más laureados. El equipo campeón graba sus nombres, y cada jugador pasa un día con ella.','En 2026 la ganaron los **Carolina Hurricanes**, 4-2 ante Vegas. Fue la segunda de su historia.[^3]']},
{t:'El Mundial',p:['Se juega **todos los años** en mayo, con 16 selecciones en la máxima categoría. Canadá tiene 28 títulos.[^4]','En esas fechas siguen las eliminatorias de la NHL. Las selecciones llaman a quien ya está eliminado, y por eso cada plantilla cambia mucho de un año a otro.']},
{t:'Los Juegos',p:['La NHL paró para ir a los Juegos desde **1998 hasta 2014**. No fue en 2018 ni en 2022, y **volvió en 2026**. Para la liga significa dos o tres semanas sin partidos y el riesgo de lesiones. Para el torneo, la diferencia entre ver a los mejores o no.','En 2026 Estados Unidos ganó a Canadá en las **dos finales**, ambas 2-1 en la prórroga.[^5] Los hombres no ganaban desde 1980.']},
{t:'Hockey femenino',p:['Canadá y Estados Unidos han jugado casi todas las finales. Desde enero de 2024 tienen una liga común, la **PWHL**. La segunda línea europea, con Finlandia, Suiza, Suecia y Chequia, recorta distancia, pero con menos profesionales.']},
{t:'El dinero y los cierres',p:['La NHL tiene **límite salarial** rígido. Llegó tras el peor conflicto de su historia: la temporada 2004-05 **se canceló entera**.[^1] El reparto de ingresos entre dueños y jugadores explica muchas decisiones, incluida la de ir a los Juegos. Más sobre esto en [[15.04]].']}],
debate:{probado:['La temporada 2004-05 de la NHL no se jugó por un cierre patronal.','El Mundial coincide con las eliminatorias de la liga.','La NHL no fue a los Juegos de 2018 ni de 2022.'],
discutido:[['¿Debería el Mundial jugarse cada cuatro años?',['Ganaría importancia y quizá mejores plantillas. Perderían las federaciones pequeñas, que viven en parte de ese ingreso anual.']],['¿Es justo el punto por perder en la prórroga?',['Premia el esfuerzo y mantiene la emoción. Pero hace que unos partidos repartan dos puntos y otros tres, y anima a conservar el empate al final.']]]},
practica:{t:'Montar una selección en mayo',p:['Eres seleccionadora de un país inventado. De tus veinte mejores, ocho siguen en eliminatorias y cuatro tienen molestias.'],preguntas:[
['¿Cómo eliges?',['Montaría un núcleo con quienes están libres y juegan juntos en su club. Ahorra tiempo de coordinación. Dejaría dos plazas para quien llegue tarde.']],
['¿Llamas a los que tienen molestias?',['Solo con el visto bueno médico y del club. Un Mundial al año no compensa agravar una lesión. Además, el jugador vive de su contrato.']]]},
ejercicios:[
{p:'Un equipo acaba con 46 victorias, 26 derrotas y 10 derrotas en prórroga. ¿Cuántos puntos suma?',r:102,u:'puntos',tol:0,pista:'Dos por victoria y uno por derrota en prórroga.',sol:'46 × 2 + 10 = **102 puntos**.'},
{p:'¿Qué porcentaje de los puntos posibles son, en 82 partidos?',r:62.2,u:'%',tol:.1,pista:'El máximo es 164.',sol:'102 / 164 = **62,2 %**.'},
{p:'La liga tiene 32 equipos y 82 partidos por equipo. ¿Cuántos partidos se juegan en la temporada regular?',r:1312,u:'partidos',tol:0,pista:'Cada partido tiene dos equipos.',sol:'32 × 82 / 2 = **1.312 partidos**.'}],
abierta:{p:'¿Debe la NHL parar para los Juegos de Invierno? Defiende una postura y responde a la contraria.',
rubrica:['Explico qué gana y qué pierde la liga.','Tengo en cuenta a los jugadores.','Respondo al mejor argumento contrario.','Propongo condiciones.'],
modelo:'Creo que sí, con condiciones. La liga gana algo que no puede comprar: que gente que nunca ve hockey lo vea durante dos semanas con una camiseta nacional que ya conoce. Además, los jugadores lo piden, y muchos lo valoran casi tanto como la Copa. El mejor argumento en contra es el riesgo. Un propietario paga un sueldo enorme y puede perder a su estrella en un torneo que no le da ni una entrada. Es un argumento serio. Mi respuesta es que el riesgo se puede repartir: un seguro que pague el organizador y un calendario cerrado con años de antelación. También se dice que parar en febrero rompe la temporada. Es cierto para algunos equipos, pero otros recuperan lesionados. No iría a cualquier precio. Pondría tres condiciones: seguro completo, pista de tamaño y calidad comprobados, y descanso de varios días al volver. Si no se cumplen, entendería que no fueran. Lo que no me parece bien es decidirlo cada vez a última hora, porque las selecciones no pueden preparar nada.'},
resumen:['La NHL tiene 32 equipos y 82 partidos por equipo.','Las eliminatorias van al mejor de siete.','El Mundial es anual y coincide con las eliminatorias.','La liga volvió a los Juegos en 2026.','Estados Unidos ganó los dos oros de 2026.','El límite salarial llegó tras perder una temporada entera.'],
vocabulario:[['Liga regular','Fase previa a las eliminatorias.'],['Al mejor de siete','Gana quien llega antes a cuatro victorias.'],['Seis originales','Los equipos de la NHL entre 1942 y 1967.'],['Cierre patronal','Paro decidido por los propietarios.'],['Conn Smythe','Premio al mejor jugador de las eliminatorias.']],
vigentes:[
{n:'Campeón de la Copa Stanley',v:'Carolina Hurricanes',d:'2026. Segundo título.',f:3,revisada:'2026-12-31'},
{n:'Campeona del mundo masculina',v:'Finlandia',d:'2026, en Zúrich. Ganó a Suiza en la prórroga. Quinto título.',f:6,revisada:'2026-12-31'},
{n:'Campeonas olímpicas',v:'Estados Unidos',d:'2026, en categoría masculina y femenina.',f:5,revisada:'2026-12-31'},
{n:'Campeonas de la PWHL',v:'Montreal Victoire',d:'2026. Ganó a Ottawa Charge.',f:7,revisada:'2026-12-31'}],
test:[
['¿Cuántos puntos da perder en la prórroga?',['Ninguno','Uno','Dos'],1,'Ganar da dos.'],
['¿Por qué faltan figuras en el Mundial?',['Coincide con las eliminatorias de la NHL','No les gusta','Hay límite de edad'],0,'Se juega en mayo.'],
['¿Qué pasó en la temporada 2004-05?',['Hubo 82 equipos','Ganó un equipo europeo','Se canceló entera'],2,'Por un cierre patronal.'],
['¿Cómo se decide una eliminatoria?',['A partido único','Al mejor de siete','Por diferencia de goles'],1,'Hay que ganar cuatro.'],
['¿Qué es más antiguo?',['La Copa Stanley','La NHL','La PWHL'],0,'Se donó en 1892.'],
['¿Cuándo volvió la NHL a los Juegos?',['En 2018','En 2022','En 2026'],2,'Faltó en las dos ediciones anteriores.']],
fuentes:[
['Wikipedia. NHL','https://en.wikipedia.org/wiki/National_Hockey_League'],
['Inside The Rink (2026). Estadísticas básicas de equipo','https://insidetherink.com/inside-the-stats-basic-team-stats/'],
['NHL (2026). Carolina gana la Copa Stanley','https://www.nhl.com/news/carolina-hurricanes-win-2026-stanley-cup-final'],
['Wikipedia. Campeonato del Mundo','https://en.wikipedia.org/wiki/Ice_Hockey_World_Championships'],
['Wikipedia. Hockey sobre hielo en los Juegos de 2026','https://en.wikipedia.org/wiki/Ice_hockey_at_the_2026_Winter_Olympics'],
['Click2Houston (2026). Finlandia, campeona del mundo','https://www.click2houston.com/sports/2026/05/31/finland-beats-switzerland-1-0-in-overtime-to-win-mens-ice-hockey-world-championship/'],
['The Score (2026). Final de la PWHL','https://www.thescore.com/pwhl/news/3543677']]})

ampliar('03.07',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué en el hockey patines se cuentan las faltas como en el baloncesto?',
clave:'Cinco contra cinco, patines de cuatro ruedas en paralelo y una bola dura en una pista con vallas. Cada equipo acumula **faltas**: al llegar a diez, el rival tira un **libre directo**, solo contra el portero. Por eso un equipo que defiende al límite puede perder el partido sin encajar en juego.',
objetivos:['Explicar la pista, el palo y los patines.','Saber qué ocurre al acumular faltas.','Distinguir libre directo y penalti.','Entender los ataques de 45 segundos.'],
requiere:[],abre:['03.08','03.09'],
origen:[
'Nació en **Inglaterra** cuando se pusieron de moda las pistas de patinaje. El primer partido con fecha conocida se jugó en la pista **Denmark Rink de Londres en 1878**.[^1]',
'De allí pasó a Portugal, España, Italia, Suiza y otros países. El primer Mundial se disputó en **Stuttgart en 1936**.[^3] En **Barcelona 1992** fue deporte de exhibición y ganó Argentina.[^1] Nunca ha entrado en el programa oficial.'],
hitos:[[1878,'Primer partido con fecha conocida, en Londres.'],[1936,'Primer Mundial, en Stuttgart.'],[1951,'España gana su primer Mundial.'],[1992,'Exhibición olímpica en Barcelona.'],[2017,'El Mundial se integra en los World Roller Games.'],[2026,'Francia gana su primer Mundial masculino.']],
reglas:[
{t:'Pista y equipos',p:['La pista habitual mide **40 × 20 metros** y está rodeada por una valla de un metro. Juegan **cinco contra cinco**, portero incluido, con cambios en marcha.[^1] La bola puede jugarse contra la valla y por detrás de las porterías.','Un partido sénior tiene **dos partes de 25 minutos**.[^2]']},
{t:'La bola y la altura',p:['Fuera del tiro, la bola no puede pasar de **1,50 metros**.[^2] El palo se usa por las **dos caras**, al contrario que en hockey hierba.']},
{t:'Posesión',p:['Cada equipo tiene **45 segundos** para tirar. Además, dispone de diez para pasar al campo contrario.[^2] Así se evita que quien gana congele el partido.']},
{t:'Faltas de equipo',p:['Las faltas se suman. La **décima** se castiga con libre directo, y después **cada cinco más** hay otro: a las quince, a las veinte y así.[^2]']},
{t:'Libre directo y penalti',p:['El **libre directo** se lanza desde 7,40 metros y el **penalti** desde 5,40.[^2] En el libre directo se puede tirar de primeras o salir conduciendo para regatear al portero.']},
{t:'Tarjetas',p:['La **azul** son dos minutos fuera. Tres azules equivalen a una roja. La **roja** expulsa al jugador y deja al equipo con uno menos hasta cuatro minutos.[^2]']}],
tecnica:[
{t:'Patinar con cuatro ruedas en paralelo',p:['El patín tradicional gira inclinando el pie y permite **frenar y salir en cualquier dirección** en muy poco espacio. Delante lleva un freno de goma. Se juega con las rodillas flexionadas y el peso sobre la parte de delante del pie.']},
{t:'Conducir y proteger',p:['La bola se lleva al lado del patín, con toques cortos de las dos caras del palo. Como es pesada, se «siente» al tocarla, y eso permite levantar la vista.']},
{t:'Tirar',p:[{lista:['**Arrastre:** la bola va pegada al palo. Preciso.','**Golpeo:** potente, con recorrido corto.','**Cuchara:** levanta la bola cerca del portero.','**Desvío:** en el segundo palo, casi sin gesto.']},'El portero juega agachado, casi sentado sobre los patines. Los mejores huecos están arriba y en el segundo palo.']}],
tactica:[
{t:'Bloqueos y rotaciones',p:['Con cuatro jugadores de campo, el ataque hace un **cuadrado** o un **rombo** que gira. Quien bloquea libera a quien tira. El espacio **detrás de la portería** obliga al portero a girar la cabeza y abre el pase al centro.']},
{t:'Jugar con el contador',p:['Con ocho o nueve faltas, el equipo que defiende afloja y el que ataca conduce hacia dentro para provocar la décima. Elegir **cuándo** gastar las faltas es parte del plan.']}],
competiciones:[
{n:'Mundial',q:'Selecciones, dentro de los World Skate Games.[^3]',c:'Cada dos años'},
{n:'Campeonato de Europa',q:'Selecciones europeas.',c:'Cada dos años'},
{n:'Champions League',q:'Clubes europeos. Véase [[03.08]].',c:'Cada temporada'},
{n:'OK Liga',q:'Primera división española, masculina y femenina.',c:'Cada temporada'}],
cifras:[
{n:'Tiempo',v:'2 × 25 min',d:'En categoría sénior.',f:2},
{n:'Bola',v:'155 g',d:'Corcho prensado, con 23 cm de perímetro.',f:1},
{n:'Posesión',v:'45 s',d:'Para tirar a portería.',f:2},
{n:'Libre directo',v:'10.ª falta',d:'Y luego cada cinco.',f:2},
{n:'Palo',v:'90 a 115 cm',d:'Y menos de 500 gramos.',f:1}],
vigentes:[
{n:'Campeona del mundo masculina',v:'Francia',d:'2026, en Asunción. Ganó a Argentina en los penaltis. Primer título.',f:4,revisada:'2026-12-31'},
{n:'Campeona del mundo femenina',v:'España',d:'2026, en Asunción. Ganó 3-1 a Argentina. Noveno título.',f:5,revisada:'2026-12-31'},
{n:'Selección masculina con más Mundiales',v:'España, 18',d:'Portugal tiene 16.',f:3,revisada:'2026-12-31'}],
practica:{t:'Nueve faltas a falta de seis minutos',p:['Ganas 3-2. Tu equipo lleva nueve faltas y el rival, cinco. Ataca siempre por dentro.'],preguntas:[
['¿Cómo defiendes?',['Un paso más atrás y con el palo abajo, sin tocar cuerpo ni palo rival. Dejaría el tiro lejano y cerraría el segundo palo.']],
['¿Y con la bola?',['Posesiones largas, de unos cuarenta segundos, con un tiro al final que no permita contraataque. Seis minutos son unas ocho posesiones entre los dos.','También prepararía quién se queda de portero y qué hará en un posible libre directo.']]]},
ejercicios:[
{p:'Un equipo comete 26 faltas. ¿Cuántos libres directos concede por acumulación?',r:4,u:'',tol:0,pista:'A la 10, 15, 20 y 25.',sol:'**4 libres directos**.'},
{p:'Un tiro sale a 90 km/h desde 7,4 metros. ¿Cuántos segundos tarda?',r:.296,u:'s',tol:.005,pista:'90 / 3,6 = 25 m/s.',sol:'7,4 / 25 = **0,30 segundos**.'},
{p:'Si todas las posesiones durasen 45 segundos, ¿cuántas habría en 50 minutos?',r:66.7,u:'',tol:.2,pista:'50 minutos son 3.000 segundos.',sol:'3.000 / 45 = **66,7**, entre los dos equipos.'}],
abierta:{p:'¿Por qué no es olímpico el hockey patines? Valora razones y propone qué podría mejorar.',
rubrica:['Hablo de extensión geográfica.','Comento la visibilidad.','Evito dar por segura una causa única.','Propongo algo realista.'],
modelo:'No creo que haya una sola razón. La que más pesa, en mi opinión, es el mapa. Durante décadas, casi todos los títulos se han repartido entre cuatro países: España, Portugal, Argentina e Italia. Un programa olímpico busca deportes con muchos países capaces de competir, y aquí la base es estrecha. La segunda es la visibilidad. La bola es pequeña y rápida, y en televisión cuesta seguirla. La tercera es de sitio: ya hay un hockey en verano y otro en invierno, y cada deporte nuevo quita plazas a alguien. Barcelona 1992 fue una oportunidad y no cuajó. Que Francia ganara el Mundial de 2026 es una buena noticia, porque cuantos más países ganen, mejor argumento. Yo propondría dos cosas. Invertir en países que ya patinan, llevando entrenadores y material, antes que en campañas de imagen. Y mejorar la retransmisión: cámaras más bajas, repeticiones y una bola que contraste con el suelo. Y una advertencia: ser olímpico no lo es todo. Hay pueblos catalanes y portugueses donde este deporte ya llena el pabellón.'},
resumen:['Juegan cinco por equipo sobre patines de cuatro ruedas.','El palo se usa por las dos caras.','La décima falta de equipo da un libre directo.','Cada ataque tiene 45 segundos.','La tarjeta azul son dos minutos fuera.','España es la selección con más Mundiales.'],
vocabulario:[['Libre directo','Lanzamiento sin barrera contra el portero.'],['Tarjeta azul','Suspensión de dos minutos.'],['Cuchara','Tiro que levanta la bola de cerca.'],['Patín quad','El de dos pares de ruedas.'],['Trasportería','Zona de detrás de la portería.'],['Acumulación','Suma de faltas de un equipo.']],
test:[
['¿Cuándo hay libre directo por acumulación?',['A la quinta falta','A la décima','A la duodécima'],1,'Y luego cada cinco.'],
['¿Con qué cara del palo se juega?',['Con las dos','Solo con la plana','Solo con la curva'],0,'En hockey hierba solo con una.'],
['¿Cuánto dura una posesión?',['24 segundos','60 segundos','45 segundos'],2,'Hay que tirar antes.'],
['¿Dónde se jugó el primer Mundial?',['En Barcelona','En Stuttgart','En San Juan'],1,'En 1936.'],
['¿Desde dónde se lanza el libre directo?',['Desde 7,40 metros','Desde el centro','Desde 5,40 metros'],0,'El penalti es el de 5,40.'],
['¿Qué ocurre con la tercera azul de un jugador?',['Nada','Se borra la primera','Equivale a una roja'],2,'Es expulsión.']],
fuentes:[
['Wikipedia. Hockey patines','https://en.wikipedia.org/wiki/Roller_hockey_(quad)'],
['World Skate. Reglas de juego 2026, en español','https://hoqueipt.com/media/docs/rulebook-2026-es.pdf'],
['Wikipedia. Mundial de hockey patines','https://en.wikipedia.org/wiki/Roller_Hockey_World_Cup'],
['FFLOSE (2026). Francia gana a Argentina la final','https://fflose.com/france-argentine-en-finale-dun-mondial-le-rink-hockey-reecrit-lhistoire-de-la-pire-des-manieres/'],
['Infobae (2026). España, campeona del mundo femenina','https://www.infobae.com/america/agencias/2026/10/11/la-seleccion-espanola-femenina-de-hockey-patines-logra-su-noveno-titulo-mundial-en-asuncion/']]})

ampliar('03.08',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo puede un deporte con tan pocos países llenar pabellones durante cien años?',
clave:'El hockey patines vive en **territorios concretos**: Cataluña y La Coruña, el norte de Portugal y Lisboa, unas pocas ciudades italianas y San Juan, en Argentina. Clubes de pueblo compiten de tú a tú con secciones de gigantes del fútbol, y un título puede marcar a una ciudad entera.',
objetivos:['Situar el hockey patines en el mapa.','Comparar las cuatro tradiciones.','Entender la diferencia entre club de ciudad y sección de un club grande.','Conocer a los campeones vigentes.'],
requiere:['03.07'],abre:[],
desarrollo:[
{t:'Un mapa pequeño y muy denso',p:['Hasta 2024, los Mundiales masculinos se repartieron casi por completo entre España, Portugal, Argentina e Italia.[^1] Dentro de cada país, además, el hockey no está en todas partes. Se concentra donde hubo una pista, un buen entrenador y una escuela.','Esa concentración tiene una ventaja: muchos rivales cerca y derbis todo el año. También un límite: si fallan pocos clubes, lo nota todo el deporte.']},
{t:'España: Cataluña y el Liceo',p:['La liga española nació en **1969** y se llama **OK Liga** desde 2003. Todos los títulos son de clubes catalanes salvo los del **Liceo de La Coruña**.[^2] El Barcelona es el que más tiene, con 35.','Junto a él aparecen equipos de ciudades medianas, como Igualada, Reus, Noia o Vic. El **Igualada** ganó la liga 2025-26.[^2] Desde 2021-22 el título se decide en eliminatorias.[^3]']},
{t:'Portugal: secciones de gigantes y pueblos del norte',p:['En Portugal compiten **Porto, Benfica y Sporting**, con la fuerza económica de sus clubes de fútbol. También equipos locales como Óquei de Barcelos o Oliveirense. Atrae a muchos jugadores españoles, argentinos e italianos.','El **Benfica** ganó el campeonato de 2026 al vencer al Sporting en la final.[^4] El Porto, la Liga de Campeones, 3-1 ante el Barcelona en Coímbra.[^5]']},
{t:'Italia: la pista de la ciudad',p:['En Italia se llama *hockey su pista*. Sus sedes son ciudades pequeñas del Véneto, la Toscana, Lombardía o Apulia. La final de 2026 la jugaron dos vecinos, **Trissino y Bassano**, y la ganó Trissino por tres partidos a uno.[^6] El campeonato llevaba ya 103 ediciones.']},
{t:'Argentina: San Juan',p:['La provincia de **San Juan**, al pie de los Andes, es la cuna y la gran cantera argentina. Acogió los Mundiales de 1978 y 2022, y Argentina ganó los dos en casa.[^7]','Allí el hockey es **amateur**, mientras que España y Portugal tienen ligas profesionales.[^7] Muchas de sus figuras emigran jóvenes a Europa.']},
{t:'Cuatro estilos, con cuidado',p:['Se suele decir que Argentina es regate, Portugal ritmo, Italia defensa y España orden. Hay algo de verdad en las **escuelas**, pero hoy los jugadores cambian de liga continuamente. Es mejor mirar al equipo que al pasaporte.']},
{t:'Hockey femenino',p:['España tiene nueve títulos mundiales femeninos. En clubes, el **Fraga**, de una ciudad aragonesa de unos quince mil habitantes, ganó la Liga de Campeones 2025-26.[^8] Es un buen ejemplo de lo que puede lograr un club que da pista y horario iguales a sus equipos.']}],
debate:{probado:['Solo el Liceo ha roto el dominio catalán en la liga española.','Argentina ganó los dos Mundiales que organizó San Juan.','Trissino ganó la liga italiana de 2026.'],
discutido:[['¿Ayudan las secciones de los clubes de fútbol?',['Dan dinero, visibilidad y afición. A cambio, el hockey depende de una cuenta que no es suya: si el fútbol va mal, puede ser lo primero que se recorte. Los clubes de ciudad son más pobres y a veces más estables.']],['¿Qué hace falta para crecer?',['Unos piden más países. Otros, primero ligas mejor organizadas y una buena retransmisión. El título mundial de Francia en 2026 apoya a quien cree que la base se puede ampliar.']]]},
practica:{t:'Un club de pueblo sin relevo',p:['Un club inventado de 9.000 habitantes tiene un gran equipo sénior y solo once niños en la escuela.'],preguntas:[
['¿Qué problema hay?',['En seis o siete años no habrá equipo propio. Fichar fuera cuesta dinero y **debilita el vínculo** con el pueblo.']],
['¿Qué harías este curso?',['Patinaje gratis un mes en el colegio, patines de préstamo y que los sénior entrenen un rato con los pequeños. Abriría también un grupo de niñas desde el primer día.','Mediría cuántos siguen en enero, no cuántos vinieron en septiembre.']]]},
ejercicios:[
{p:'De los 46 Mundiales masculinos jugados hasta 2024, España ganó 18, Portugal 16, Argentina 6 e Italia 4. ¿Qué porcentaje suman los cuatro?',r:95.7,u:'%',tol:.2,pista:'Suma y divide.',sol:'44 / 46 = **95,7 %**.'},
{p:'Un pabellón de 3.000 plazas se llena. La ciudad tiene 8.500 habitantes. ¿Qué porcentaje cabría?',r:35.3,u:'%',tol:.1,pista:'Divide.',sol:'3.000 / 8.500 = **35,3 %**.'},
{p:'Una liga de 14 equipos a ida y vuelta, ¿cuántos partidos juega cada uno?',r:26,u:'partidos',tol:0,pista:'Trece rivales, dos veces.',sol:'13 × 2 = **26 partidos**.'}],
abierta:{p:'¿Por qué triunfa un deporte en una comarca y no en la de al lado? Usa el hockey patines como ejemplo.',
rubrica:['Hablo de instalaciones y personas.','Explico el efecto de los rivales cercanos.','Menciono los referentes.','Distingo hipótesis de datos.'],
modelo:'Lo que sigue es una explicación razonable, no un dato medido. Creo que casi siempre empieza por casualidad: alguien construye una pista y una persona con ganas monta un equipo. Si eso pasa en un solo pueblo, lo normal es que se apague. Si pasa en tres pueblos cercanos, hay derbi, y el derbi lo cambia todo. Los domingos tienen sentido, los niños quieren ganar al vecino y los ayuntamientos compiten por tener el mejor pabellón. Después llega el primer referente, alguien del barrio que va a la selección, y las familias ven que es posible. A partir de ahí se alimenta solo: más niños, mejores entrenadores, mejores equipos. En la comarca de al lado quizá ocurrió lo mismo con el balonmano, y los niños son los mismos. No se reparten dos veces. Por eso no me creo las explicaciones del carácter de cada pueblo. Si quisiera llevarlo a un sitio nuevo, no abriría un club, sino tres a la vez, a menos de media hora, y pagaría a tres entrenadores durante cinco años.'},
resumen:['Este deporte se concentra en unas pocas zonas.','En España dominan los clubes catalanes y el Liceo.','En Portugal pesan las secciones de los grandes clubes.','En Italia lo sostienen ciudades pequeñas.','San Juan es la cuna del hockey argentino.','Francia rompió en 2026 el reparto habitual del título mundial.'],
vocabulario:[['Sección','Equipo de otro deporte dentro de un club grande.'],['Cantera','Jugadores formados en casa.'],['Derbi','Partido entre vecinos.'],['Play-off','Eliminatoria por el título.'],['Hockey su pista','Nombre italiano del hockey patines.']],
vigentes:[
{n:'Campeón de la OK Liga masculina',v:'Igualada',d:'2025-26. Sexto título.',f:2,revisada:'2026-12-31'},
{n:'Campeón de Portugal',v:'Benfica',d:'2025-26. Ganó la final al Sporting.',f:4,revisada:'2026-12-31'},
{n:'Campeón de Italia',v:'Trissino',d:'2025-26. Quinto título.',f:6,revisada:'2026-12-31'},
{n:'Campeón de Europa de clubes',v:'Porto',d:'2026. Cuarto título.',f:5,revisada:'2026-12-31'},
{n:'Campeonas de Europa de clubes',v:'Fraga',d:'2026.',f:8,revisada:'2026-12-31'}],
test:[
['¿Qué club no catalán ha ganado la liga española?',['El Alcobendas','El Liceo','El Oviedo'],1,'Es de La Coruña.'],
['¿Dónde está la gran cantera argentina?',['En San Juan','En Rosario','En Salta'],0,'Acogió dos Mundiales.'],
['¿Quién ganó la liga portuguesa de 2026?',['El Porto','El Sporting','El Benfica'],2,'El Porto ganó en Europa.'],
['¿Qué riesgo tiene ser sección de un club de fútbol?',['Jugar en hierba','Depender de una cuenta ajena','Tener demasiada afición'],1,'Si el fútbol recorta, puede tocarle al hockey.'],
['¿Cómo se llama en Italia?',['Hockey su pista','Hockey inline','Hockey prato'],0,'El *prato* es la hierba.'],
['¿Qué ayuda a que arraigue en una comarca?',['Un único gran equipo','Un pabellón enorme','Tener rivales cerca'],2,'Crean partidos y rivalidad.']],
fuentes:[
['Wikipedia. Mundial de hockey patines','https://en.wikipedia.org/wiki/Roller_Hockey_World_Cup'],
['Wikipedia. OK Liga','https://en.wikipedia.org/wiki/OK_Liga'],
['Wikipedia en español. OK Liga','https://es.wikipedia.org/wiki/OK_Liga'],
['HóqueiPatins.pt (2026). Benfica, campeón nacional','https://www.hoqueipatins.pt/campeonato-placard/benfica-campeao-nacional-22-jun-2026/'],
['World Skate Europe (2026). El Porto gana su cuarta Champions','https://europe.worldskate.org/fc-porto-conquers-their-fourth-wse-champions-league-men/'],
['Hockey Italia 21 (2026). Trissino, campeón de Italia','https://hockeyitalia21.com/2026/06/10/trissino-si-laurea-campione-ditalia-2025-26-di-hockey-su-pista/'],
['News Digitales (2026). El hockey patines argentino','https://www.newsdigitales.com/deportes/347849-dos-platas-en-asuncion-y-una-potencia-intacta-la-argentina-del-hockey-sobre-patines/'],
['World Skate Europe (2026). Fraga gana la Champions femenina','https://europe.worldskate.org/cp-esneca-fraga-is-the-big-winner-of-the-wse-champions-league-women-by-azemad-2025-2026/']]})

ampliar('03.09',{
tipo:'deporte',minutos:35,
pregunta:'¿Qué queda del hockey sobre hielo cuando se quita el hielo?',
clave:'El hockey línea se juega con patines de **ruedas en fila** y un disco de plástico. Se parece al del hielo, pero con **un jugador menos**, sin cargas y, en la mayoría de los reglamentos, sin fuera de juego ni despeje prohibido. Hay más sitio, más pases y menos choques.',
objetivos:['Compararlo con el hielo y con el hockey patines.','Conocer sus reglas principales.','Entender por qué se cuida tanto la posesión.','Saber qué protecciones son obligatorias.'],
requiere:['03.07'],abre:['03.10'],
origen:[
'Jugar al hockey sobre ruedas en fila es una idea antigua: un noticiario de **1938 muestra un partido en Viena**.[^1] No pasó de curiosidad hasta que mejoraron los patines.',
'En los años ochenta y noventa, los **patines en línea modernos** se popularizaron en Estados Unidos. Los jugadores de hielo los usaban para entrenar en verano. El primer Mundial masculino se disputó en **1995**, cerca de Chicago.[^1]',
'En España creció en zonas sin pistas de hielo. El hockey sobre hielo y el de línea comparten a menudo jugadores.'],
hitos:[[1938,'Un noticiario graba un partido en Viena.'],[1995,'Primer Mundial masculino.'],[2005,'Entra en los Juegos Mundiales.'],[2026,'España gana su segundo Mundial femenino.']],
reglas:[
{t:'Equipos',p:['Son **cuatro jugadores y un portero**. La convocatoria incluye hasta catorce jugadores y dos porteros, y los cambios son en marcha.[^2] En el hielo son cinco y portero.']},
{t:'Pista y tiempo',p:['La pista va de **20 × 40 a 30 × 60 metros**, con valla y esquinas redondeadas.[^2] En España, los sénior juegan **dos partes de 25 minutos**.[^2] Otras competiciones usan dos de veinte o cuatro cuartos.']},
{t:'Sin líneas azules',p:['En la mayoría de los reglamentos no hay **fuera de juego** ni **despeje prohibido**.[^1] Se puede mandar un pase largo a alguien que espera arriba. Eso abre el campo y obliga a defender con un ojo atrás.']},
{t:'Sin cargas',p:['**No se permite cargar con el cuerpo.**[^1] Hay roces y se puede proteger el disco, pero no derribar. Las faltas se castigan con minutos en el banquillo, como en el hielo.']},
{t:'Protecciones',p:['El casco es obligatorio, igual que guantes, coderas y espinilleras. Los **menores de 18 años** llevan protección facial completa.[^2]']}],
tecnica:[
{t:'Patinar en línea',p:['Las ruedas en fila dan **velocidad punta** y zancada larga. Frenar cuesta más que en el hielo: no basta con derrapar. Se frena cruzando los patines o girando fuerte. Por eso hay que anticiparse.']},
{t:'Un disco que no se desliza igual',p:['El disco es de **plástico y más ligero** que el de goma del hielo. Lleva pequeños topes que lo ayudan a deslizarse sobre el suelo liso. Si empieza a rodar de canto o a botar, se pierde. Un pase suave y plano vale más que uno fuerte.']}],
tactica:[
{t:'Posesión antes que prisa',p:['Como no hay línea azul que obligue a entrar de una vez, un equipo puede **volver atrás** y empezar de nuevo. Atacar sin plan regala un dos contra uno. Es un juego que recuerda al baloncesto sin reloj de posesión.']},
{t:'Defensa en rombo o cuadrado',p:['Con cuatro jugadores, se protege el centro y se deja el tiro lejano. El quinto defensor es el portero, que avisa de quién se ha quedado solo a la espalda.']}],
competiciones:[
{n:'Mundial',q:'Selecciones, dentro de los World Skate Games.[^3]',c:'Cada dos años'},
{n:'Juegos Mundiales',q:'Para deportes no olímpicos. Desde 2005.',c:'Cada cuatro años'},
{n:'Liga Élite',q:'Primera categoría española, masculina y femenina.',c:'Cada temporada'}],
cifras:[
{n:'Jugadores',v:'4 + portero',d:'Uno menos que en el hielo.',f:2},
{n:'Tiempo',v:'2 × 25 min',d:'Sénior en España.',f:2},
{n:'Pista',v:'hasta 60 × 30 m',d:'El mínimo es 40 × 20.',f:2},
{n:'Primer Mundial',v:'1995',d:'Categoría masculina.',f:1}],
vigentes:[
{n:'Campeona del mundo masculina',v:'Francia',d:'2026, en Asunción. Ganó a Chequia en los penaltis.',f:3,revisada:'2026-12-31'},
{n:'Campeona del mundo femenina',v:'España',d:'2026, en Asunción. Ganó 3-2 a Francia. Segundo título.',f:4,revisada:'2026-12-31'}],
practica:{t:'Del patín quad al patín en línea',p:['Una jugadora de hockey patines prueba el hockey línea. En la primera sesión frena tarde y cae dos veces.',{nota:'Casco, muñequeras o guantes, coderas y rodilleras desde el primer minuto. Una muñeca hinchada o que duele al apoyar tras una caída necesita que la vea un profesional.'}],preguntas:[
['¿Por qué frena tarde?',['Porque su cuerpo espera el **freno de goma** y los giros cortos del patín de cuatro ruedas en paralelo. En línea hay que empezar a frenar antes.']],
['¿Qué le pondrías primero?',['Diez minutos sin disco: frenadas a los dos lados, cambios de sentido y patinar hacia atrás. Después, lo mismo con disco.','Así separa dos problemas que ahora le llegan a la vez.']]]},
ejercicios:[
{p:'Una pista de 40 × 20 metros con diez personas. ¿Cuántos metros cuadrados tocan a cada una?',r:80,u:'m²',tol:0,pista:'800 entre 10.',sol:'**80 metros cuadrados**.'},
{p:'En una de hielo de 60 × 30 metros con doce personas, ¿cuántos tocan?',r:150,u:'m²',tol:0,pista:'1.800 entre 12.',sol:'**150 metros cuadrados**.'},
{p:'Un equipo de 12 jugadores de campo juega 50 minutos con cuatro en pista. ¿Cuántos minutos tocan a cada uno de media?',r:16.7,u:'min',tol:.1,pista:'Hay 200 minutos por repartir.',sol:'50 × 4 / 12 = **16,7 minutos**.'}],
abierta:{p:'Tu municipio tiene una pista polideportiva y quiere abrir una escuela de hockey. ¿Patines o línea? Razona.',
rubrica:['Pregunto antes de decidir.','Comparo coste y material.','Pienso en dónde competirían.','Doy una recomendación clara.'],
modelo:'Antes de elegir miraría tres cosas que no dependen del deporte. La primera, el suelo: si es liso y está a cubierto, sirven los dos; si es rugoso, ninguno es agradable. La segunda, la valla. Sin una valla baja alrededor, la bola o el disco se escapan todo el rato y el juego pierde la gracia. La tercera, y para mí la decisiva, es contra quién jugarían. Si en la comarca hay cuatro clubes de hockey patines, abriría hockey patines, aunque a mí me gustase más el otro. Una escuela sin rivales cerca se apaga en dos años. En material no hay una gran diferencia: patines, casco, palo y protecciones en ambos casos. Lo resolvería con un fondo de patines de préstamo, porque crecen los pies cada año. Si no hubiera ningún club cerca, me inclinaría por el de línea. Los patines se parecen a los que muchos niños ya tienen y la falta de cargas tranquiliza a las familias. Empezaría con tres meses de patinaje y juegos, sin equipo ni liga, y contaría cuántos siguen en junio.'},
resumen:['Se juega con ruedas en fila y disco de plástico.','Son cuatro jugadores y portero.','No se puede cargar con el cuerpo.','No suele haber fuera de juego ni icing.','Conservar el disco importa más que correr.','España es campeona del mundo femenina en 2026.'],
vocabulario:[['Patín en línea','El de ruedas en una sola fila.'],['Disco','Pieza plana de plástico con la que se juega.'],['Carga','Choque con el cuerpo, prohibido aquí.'],['Dos contra uno','Contraataque con ventaja numérica.'],['Protección facial','Rejilla o visera completa del casco.']],
test:[
['¿Cuántos jugadores de campo hay por equipo?',['Cinco','Cuatro','Seis'],1,'Más el portero.'],
['¿Qué no está permitido?',['Cargar con el cuerpo','Pasar hacia atrás','Jugar con la valla'],0,'Es una de las diferencias con el hielo.'],
['¿De qué es el disco?',['De corcho','De madera','De plástico'],2,'Y más ligero que el de goma.'],
['¿Qué pasa con el fuera de juego?',['Es más estricto','No suele existir','Solo cuenta en la prórroga'],1,'No hay líneas azules.'],
['¿Quién debe llevar protección facial completa?',['Los menores de 18 años','Solo el portero','Nadie'],0,'El casco lo llevan todos.'],
['¿Cuándo fue el primer Mundial masculino?',['En 1938','En 2005','En 1995'],2,'Cerca de Chicago.']],
fuentes:[
['Wikipedia. Hockey línea','https://en.wikipedia.org/wiki/Roller_in-line_hockey'],
['Wikipedia en español. Hockey línea','https://es.wikipedia.org/wiki/Hockey_l%C3%ADnea'],
['World Skate (2026). Francia y España, campeonas','https://www.worldskate.org/inline-hockey/news-inline-hockey/3970-the-sun-sets-on-a-spectacular-world-championships-as-france-and-spain-take-the-crown.html'],
['Capital (2026). España gana su segundo Mundial de hockey línea','https://capital.es/lifestyle/deportes/la-seleccion-espanola-femenina-de-hockey-linea-conquista-su-segundo-mundial-en-asuncion/225311/']]})

ampliar('03.10',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué un palo que se dobla puede tirar más fuerte que uno rígido?',
clave:'En los distintos hockeys cambian la pieza, el suelo y el palo, pero la física es la misma. Cuentan la **masa**, el **rozamiento** y la **energía** que pasa del cuerpo al palo y del palo a la bola. En el hielo, además, el palo se dobla y devuelve esa energía como un muelle.',
objetivos:['Comparar bola y disco.','Calcular la energía de un tiro.','Explicar el papel del hielo y de la flexión.','Relacionar la energía con las protecciones.'],
requiere:['03.01','03.04'],abre:[],
desarrollo:[
{t:'Tres piezas parecidas en peso',p:[{tabla:{cab:['Deporte','Pieza','Masa'],filas:[['Hierba','Bola de plástico duro','156 a 163 g'],['Hielo','Disco de goma','156 a 170 g'],['Patines','Bola de corcho prensado','155 g'],['Línea','Disco de plástico','Unos 100 g']],pie:'Masas según las hojas de cada deporte, [^1] [^2] [^3] [^4].'}},'Las tres primeras pesan casi lo mismo. La diferencia está en la **forma**: una bola rueda y un disco se desliza sobre su cara plana.']},
{t:'Rodar o deslizar',p:['Una bola que rueda pierde poca velocidad en suelo liso, pero **bota** con cualquier irregularidad. Un disco en hielo casi no roza y **no rueda**, así que es más fácil de tapar y de dirigir con pases planos.','El disco se enfría antes de los partidos porque la goma fría rebota menos.[^2]']},
{t:'Por qué resbala el hielo',p:['Sobre el hielo hay una **capa muy fina parecida a un líquido**. Gracias a ella, la cuchilla de acero roza muy poco: un esquí encerado sobre nieve roza unas **diez veces más**.[^5] Poco rozamiento ayuda a mantener velocidad, pero obliga a clavar el canto para frenar o girar.']},
{t:'El palo como muelle',p:['En el golpeo largo del hielo, el palo **toca el hielo un poco antes que el disco**. Se dobla, guarda energía y la suelta al enderezarse.[^5] El jugador ha hecho trabajo durante más tiempo del que dura el contacto.','Un palo demasiado rígido no se dobla; uno demasiado blando pierde precisión. Por eso se elige según el **peso y la fuerza** de quien tira.']},
{t:'El palo de hierba',p:['Mide hasta **105 centímetros** y pesa como máximo **737 gramos**.[^6] Lleva una ligera curva a lo largo que facilita el arrastre. Es mucho más rígido que el de hielo, así que la velocidad llega de la rotación del cuerpo y de la distancia que recorre la bola pegada a la pala.']},
{t:'La energía se dispara con la velocidad',p:['La energía de la pieza es la mitad de la masa por la **velocidad al cuadrado**. Si dobla la velocidad, lleva **cuatro veces** más energía. Un disco de 165 gramos a 160 km/h lleva unos **163 julios**.','Por eso una pequeña subida de velocidad exige mucha más protección.']},
{t:'Lo que hacen las protecciones',p:['Un casco o una espinillera no eliminan la energía: **alargan el tiempo** del golpe y **reparten la fuerza** en más superficie. El casco protege bien de una fractura, y mucho menos de una conmoción, porque el cerebro se mueve dentro del cráneo.',{nota:'Un casco que ha recibido un golpe fuerte o tiene una grieta se cambia, aunque parezca entero por fuera. Revisa la fecha y la talla cada temporada.'}]}],
debate:{probado:['La energía de un tiro crece con el cuadrado de la velocidad.','El hielo roza mucho menos que la nieve con un esquí.','Un palo que se dobla guarda y devuelve energía.'],
discutido:[['¿Mejoran los palos caros el tiro?',['El carbono permite elegir flexión y reducir peso. Eso ayuda a quien ya tiene técnica. En principiantes, la mayor parte de la mejora viene de la postura y del contacto.']],['¿Hay que limitar la potencia?',['Limitar palos protege a porteros y defensas. En contra, es difícil medir bien cada palo antes de un partido y la técnica siempre encuentra otro camino.']]]},
practica:{t:'Elegir el primer palo',p:['Un chico de trece años quiere un palo de hielo muy rígido, el mismo que usa su ídolo, que pesa 95 kilos.'],preguntas:[
['¿Qué le explicas?',['Que no lo podrá doblar. Para él será como una tabla: perderá potencia y el disco saldrá con menos control.']],
['¿Cómo elegiría uno?',['Por **altura y flexión** según su peso, y probando. Si al apoyar y empujar lo dobla un poco sin forzar, va bien.','Además, crecerá pronto. Uno sencillo y de su talla vale más que uno caro que le dure «para siempre».']]]},
ejercicios:[
{p:'¿Qué energía lleva un disco de 0,165 kg a 44,4 m/s?',r:163,u:'J',tol:1.5,pista:'Mitad de la masa por la velocidad al cuadrado.',sol:'0,5 × 0,165 × 44,4² = **163 julios**.'},
{p:'¿Y una bola de 0,16 kg a 28,7 m/s?',r:65.9,u:'J',tol:.5,pista:'La misma fórmula.',sol:'0,5 × 0,16 × 28,7² = **65,9 julios**.'},
{p:'Un tiro pasa de 80 a 100 km/h. ¿En qué porcentaje aumenta su energía?',r:56.25,u:'%',tol:.5,pista:'(100 / 80) al cuadrado.',sol:'1,25² = 1,5625, es decir, un **56 % más**.'}],
abierta:{p:'Explica a un alumno de secundaria, sin fórmulas, por qué el palo de hielo se dobla al tirar.',
rubrica:['Uso una comparación cotidiana.','Explico que la energía viene del jugador.','Aclaro para qué sirve doblarlo.','Evito dar a entender que el palo crea energía.'],
modelo:'Coge una regla de plástico, sujeta un extremo en la mesa y dobla el otro con el dedo. Si lo sueltas, sale disparado. La regla no tenía motor: la fuerza se la pusiste tú al doblarla, poco a poco, y ella la devolvió de golpe. Con el palo pasa lo mismo. En un tiro fuerte, el jugador no golpea primero el disco. Golpea el hielo unos centímetros antes y echa encima el peso del cuerpo. El palo se dobla durante un instante y guarda ese empujón. Después llega al disco y se endereza, y el disco sale empujado por el brazo y por el palo que vuelve a su sitio. Lo importante es que el palo no regala nada. Si no empujas, no se dobla, y si no se dobla, no devuelve. Por eso un niño con el palo de un adulto tira peor: no tiene peso suficiente para doblarlo. Y por eso un palo blandísimo tampoco sirve, porque se dobla tanto que ya no sabes hacia dónde va el disco. Hay que buscar uno que se doble contigo.'},
resumen:['Bola y disco pesan casi lo mismo, pero uno rueda y otro desliza.','El hielo roza muy poco por una capa parecida a un líquido.','El palo de hielo guarda energía al doblarse.','El de hierba es más rígido.','Doblar la velocidad multiplica por cuatro la energía.','Las protecciones alargan el golpe y reparten la fuerza.'],
vocabulario:[['Rozamiento','Fuerza que frena dos superficies en contacto.'],['Flexión','Cuánto se dobla el palo.'],['Energía cinética','La que tiene algo por moverse.'],['Julio','Unidad de energía.'],['Canto','Borde de la cuchilla que muerde el hielo.']],
test:[
['¿Qué pasa con la energía si se dobla la velocidad?',['Se dobla','Se multiplica por cuatro','No cambia'],1,'Depende del cuadrado de la velocidad.'],
['¿Por qué se enfría el disco?',['Para que bote menos','Para que pese más','Para que se vea mejor'],0,'La goma fría rebota menos.'],
['¿De dónde sale la energía del palo doblado?',['Del propio palo','Del hielo','Del jugador'],2,'El palo la guarda y la devuelve.'],
['¿Qué palo conviene a un principiante ligero?',['El más rígido','Uno que pueda doblar','El más largo'],1,'Si no se dobla, pierde potencia.'],
['¿Qué hace una espinillera?',['Reparte la fuerza y alarga el golpe','Elimina la energía','Aumenta el rozamiento'],0,'Así baja la presión en un punto.'],
['¿Qué hace resbaladizo el hielo?',['Su color','El frío del aire','Una capa muy fina parecida a un líquido'],2,'Reduce mucho el rozamiento.']],
fuentes:[
['Wikipedia. Hockey hierba','https://en.wikipedia.org/wiki/Field_hockey'],
['Wikipedia. El disco de hockey','https://en.wikipedia.org/wiki/Hockey_puck'],
['Wikipedia. Hockey patines','https://en.wikipedia.org/wiki/Roller_hockey_(quad)'],
['Wikipedia en español. Hockey línea','https://es.wikipedia.org/wiki/Hockey_l%C3%ADnea'],
['Universidad de Alaska Fairbanks. Física del patinaje y del tiro','https://www.uaf.edu/news/the-physics-of-skating-and-slap-shots.php'],
['Wikipedia. El palo de hockey hierba','https://en.wikipedia.org/wiki/Field_hockey_stick']]})

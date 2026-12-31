// Bloque 02 · Otros deportes de equipo
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('02.01',{
tipo:'deporte',minutos:50,
pregunta:'¿Cómo se convirtió una cesta de melocotones en un deporte mundial?',
clave:'El baloncesto premia **crear buenos tiros y negar los del rival**. Cada ataque tiene 24 segundos y una canasta vale uno, dos o tres puntos. Como se anota mucho, la suerte se compensa y suele ganar el mejor. El balón se avanza botando o pasando, nunca caminando con él.',
objetivos:['Contar su origen y su expansión.','Explicar pasos, dobles, campo atrás y faltas.','Describir los cinco puestos y el tiro.','Comparar las reglas de la FIBA y la NBA.'],
requiere:[],abre:['02.02','02.03','02.04'],
origen:[
'Lo inventó **James Naismith**, un profesor canadiense, en **diciembre de 1891** en Springfield, Massachusetts. Necesitaba un juego de interior para el invierno. Colgó dos **cestas de melocotones** y escribió unas pocas reglas. Al principio había que sacar el balón de la cesta después de cada tanto.[^1]',
'**Senda Berenson** adaptó el juego para las mujeres, y en 1893 ya hubo un partido universitario femenino.[^1] En España se atribuye su introducción al sacerdote Eusebio Millán, en Barcelona, en los años veinte.',
'La **FIBA** nació en 1932. El baloncesto masculino entró en los Juegos en 1936 y el femenino, cuarenta años después, en **1976**. La NBA surgió en 1949 de la unión de dos ligas.[^1]'],
hitos:[[1891,'Naismith inventa el juego.'],[1893,'Primer partido universitario femenino.'],[1932,'Se funda la FIBA.'],[1936,'Entra en los Juegos Olímpicos.'],[1949,'Dos ligas se unen y nace la NBA.'],[1976,'Primer torneo olímpico femenino.'],[2006,'España gana su primer Mundial.'],[2019,'España gana el segundo.']],
reglas:[
{t:'Pista, balón y tiempo',p:['La pista de la FIBA mide **28 × 15 metros** y el aro está a **3,05**. Juegan cinco por equipo, en **cuatro cuartos de diez minutos** a reloj parado. Si hay empate, prórrogas de cinco.[^1]','El balón masculino es de la talla 7 y el femenino, de la 6, algo menor y más ligero.[^1]']},
{t:'Puntos',p:['Un tiro libre vale **1**, una canasta normal **2** y una desde detrás del arco **3**. En la FIBA el arco está a **6,75 metros**.[^1] El pie no puede pisar la línea.']},
{t:'Moverse con el balón',p:[{lista:['**Pasos:** no se puede correr sin botar.','**Dobles:** no se puede volver a botar tras coger el balón, ni botar con las dos manos.','**Tres segundos:** un atacante no puede quedarse más tiempo en la zona.','**Ocho segundos:** el plazo para pasar del medio campo.','**Campo atrás:** una vez pasado, no se vuelve.','**Veinticuatro segundos:** el plazo para tirar y tocar aro.']}]},
{t:'Faltas',p:['Con **cinco personales** se sale en la FIBA; en la NBA, con seis. Desde la quinta falta de equipo en un cuarto, el rival lanza dos tiros libres. En una falta de ataque no hay tiros, salvo casos especiales.','Una falta **antideportiva** da tiros y posesión. Dos expulsan al jugador.']}],
tecnica:[
{t:'El tiro',p:['La fuerza sale de las piernas. La mano que lanza va detrás y debajo; la otra solo acompaña. El codo queda bajo el balón y la muñeca acaba doblada. Un buen arco agranda el hueco por el que entra.','Primero se aprende **cerca del aro**. Tirar triples sin fuerza suficiente estropea el gesto.']},
{t:'Botar y pasar',p:['Se bota con los dedos, por debajo de la cintura y sin mirar el balón. El pase de pecho es rápido. El **picado** sirve para superar unos brazos altos.']},
{t:'Defender',p:['Rodillas flexionadas, peso en la parte delantera del pie y desplazamientos sin cruzar las piernas. Se mira la cadera del rival, porque los hombros y el balón engañan.']}],
tactica:[
{t:'Cinco puestos',p:[{tabla:{cab:['Puesto','Idea principal'],filas:[['Base','Dirige y elige'],['Escolta','Anota y ayuda a botar'],['Alero','Ataca desde fuera y corre'],['Ala-pívot','Juega dentro y fuera'],['Pívot','Protege el aro y bloquea']]}},'Hoy se mezclan. Muchos pívots tiran de lejos y muchos aleros dirigen. La táctica completa está en [[02.02]].']},
{t:'Contraataque',p:['Tras un rebote o un robo, se sale antes de que la defensa se coloque. Tres carriles abiertos obligan a pocos defensores a elegir. Es el tiro más fácil que hay.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Doce selecciones por torneo.',c:'Cada cuatro años'},
{n:'Mundial de la FIBA',q:'Selecciones masculinas y femeninas, en años distintos.',c:'Cada cuatro años'},
{n:'NBA y WNBA',q:'Ligas profesionales norteamericanas.',c:'Cada temporada'},
{n:'Euroliga',q:'Grandes clubes de Europa.',c:'Cada temporada'},
{n:'Liga Endesa y Liga Femenina',q:'Primeras categorías españolas.',c:'Cada temporada'}],
cifras:[
{n:'Pista de la FIBA',v:'28 × 15 m',d:'La de la NBA es casi igual, algo más larga.',f:1},
{n:'Altura del aro',v:'3,05 m',d:'Son diez pies.',f:1},
{n:'Línea de tres',v:'6,75 m',d:'En la NBA, 7,24 metros en el centro.',f:1},
{n:'Posesión',v:'24 s',d:'En la FIBA y la NBA.',f:1},
{n:'Duración',v:'4 × 10 min',d:'En la NBA, cuartos de 12.',f:1}],
vigentes:[
{n:'Campeona del mundo femenina',v:'Estados Unidos',d:'2026, en Berlín. Ganó 97-79 a Francia. Duodécimo título.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo masculina',v:'Alemania',d:'2023. El próximo Mundial es en 2027, en Catar.',f:3,revisada:'2026-12-31'},
{n:'Campeón de la NBA',v:'New York Knicks',d:'2026. Ganaron 4-1 a San Antonio.',f:4,revisada:'2026-12-31'}],
practica:{t:'Última posesión',p:['Pierdes 78-80. Quedan 12 segundos y sacas tú. El rival lleva cuatro faltas de equipo en el cuarto.'],preguntas:[
['¿Buscas un triple?',['No es obligatorio. Con dos puntos empatas y con tres ganas. Como la próxima falta da **dos tiros libres**, atacar el aro es muy buena opción.']],
['¿Cuándo empiezas la jugada?',['A falta de unos ocho segundos. Así, si fallas, queda tiempo para el rebote, y si aciertas, el rival tiene muy poco.']]]},
ejercicios:[
{p:'Una jugadora anota 6 canastas de dos, 3 triples y 5 tiros libres. ¿Cuántos puntos suma?',r:26,u:'puntos',tol:.01,pista:'12 + 9 + 5.',sol:'**26 puntos**.'},
{p:'Acierta el 36 % de los triples. ¿Qué porcentaje en tiros de dos daría los mismos puntos por intento?',r:54,u:'%',tol:.1,pista:'0,36 × 3 = 1,08 puntos.',sol:'1,08 / 2 = **54 %**.'},
{p:'Un aro mide 45 cm de diámetro y el balón, 24. ¿Cuántos centímetros sobran en total?',r:21,u:'cm',tol:.01,pista:'Resta.',sol:'**21 centímetros**, si entra desde arriba. Con un tiro plano sobra mucho menos.'}],
abierta:{p:'Organiza el primer entrenamiento de un grupo de diez años que nunca ha jugado. ¿Qué harías y qué evitarías?',
rubrica:['Cada niño toca mucho el balón.','Uso reglas adaptadas.','Evito colas y eliminaciones.','Incluyo juego real.'],
modelo:'Empezaría con un balón para cada uno y un juego de persecución botando. En diez minutos ya habrían aprendido más que en una fila escuchándome. Usaría balones pequeños y canastas bajas, porque a esa edad el aro normal obliga a lanzar desde la cadera y crea vicios. Después haría pases en parejas en movimiento y tiros desde muy cerca, contando aciertos para mejorar la propia marca, no para ver quién gana. El último tercio sería jugar tres contra tres en media pista, con una sola norma nueva: no se corre sin botar. Los dobles y los tres segundos los pitaría más adelante. Evitaría las colas largas, las eliminaciones y poner al más alto debajo del aro. Con diez años nadie sabe cuánto va a crecer, y todos deben botar, pasar y tirar. Terminaría preguntando qué les ha gustado. Si el próximo día vuelven los mismos y traen a un amigo, ha sido un buen entrenamiento.'},
resumen:['Naismith lo inventó en 1891.','Hay 24 segundos para tirar.','Se anota de uno, dos y tres puntos.','Con cinco faltas personales se sale en la FIBA.','El tiro empieza en las piernas.','La FIBA juega cuartos de diez minutos y la NBA, de doce.'],
vocabulario:[['Zona','Área pintada bajo el aro.'],['Rebote','Recuperar el balón tras un tiro fallado.'],['Asistencia','Pase que da lugar a una canasta.'],['Dobles','Volver a botar tras haber parado.'],['Personal','Falta por contacto ilegal.'],['Bandeja','Tiro cercano en carrera.']],
test:[
['¿Quién inventó el baloncesto?',['Senda Berenson','James Naismith','Walter Camp'],1,'Berenson adaptó las reglas para las mujeres.'],
['¿Cuánto tiempo hay para lanzar?',['24 segundos','30 segundos','14 segundos'],0,'Los 14 se aplican en algunas reanudaciones, como tras un rebote de ataque.'],
['¿Qué es «dobles»?',['Anotar dos veces','Dos defensores para uno','Volver a botar después de coger el balón'],2,'Da la posesión al rival.'],
['¿Con cuántas faltas se sale en la FIBA?',['Con seis','Con cinco','Con cuatro'],1,'Las seis son de la NBA.'],
['¿Dónde está el arco de tres en la FIBA?',['A 6,75 metros','A 7,24 metros','A 6 metros'],0,'El de la NBA está más lejos.'],
['¿Desde cuándo hay baloncesto femenino en los Juegos?',['1936','1992','1976'],2,'Cuarenta años después que el masculino.']],
fuentes:[
['Wikipedia. Baloncesto','https://en.wikipedia.org/wiki/Basketball'],
['Al Jazeera (2026). Estados Unidos gana el Mundial femenino','https://www.aljazeera.com/sports/2026/9/13/usa-defeat-france-to-win-12th-fiba-womens-basketball-world-cup'],
['Wikipedia. Mundial de baloncesto','https://en.wikipedia.org/wiki/FIBA_Basketball_World_Cup'],
['Eurohoops (2026). Los Knicks, campeones','https://www.eurohoops.net/en/nba-news/1980344/victor-wembanyama-san-antonio-spurs-versus-new-york-knicks-game-5-nba-finals/']]})

ampliar('02.02',{
tipo:'tema',minutos:50,
pregunta:'¿Por qué casi todos los ataques empiezan con dos personas chocando sin tocar el balón?',
clave:'Atacar es crear una **ventaja pequeña** y hacerla crecer. El bloqueo directo obliga a dos defensores a decidir en un segundo. Si dudan, alguien queda libre. Los espacios hacen que la ayuda llegue tarde. La defensa elige qué tiro prefiere conceder.',
objetivos:['Explicar por qué separarse ayuda a quien ataca.','Describir el bloqueo directo y sus respuestas.','Comparar defensa individual y zona.','Elegir un buen tiro según su valor.'],
requiere:['02.01'],abre:['02.04','14.02'],
desarrollo:[
{t:'El espacio',p:['En una pista de quince metros de ancho hay diez personas.[^2] Si tus compañeros se quedan cerca, sus defensores también. Abrirse a **cuatro o cinco metros** unos de otros estira a la defensa.','La **esquina** es valiosa por dos motivos: el triple es allí más corto y el defensor que quiera ayudar cerca del aro tiene el camino más largo para volver.']},
{t:'El bloqueo directo',p:['Una persona se planta junto al defensor de quien lleva el balón. No puede moverse ni empujar. El que bota pasa rozándola y su defensor se queda atrás.[^1]',{pasos:[['Preparar','El que bota lleva a su defensor hacia el bloqueo.'],['Bloquear','Pies quietos y brazos pegados.'],['Leer','¿Quién ha salido? ¿Quién se ha quedado?'],['Decidir','Tirar, entrar o pasar.'],['Continuar','El bloqueador corre al aro o se abre para tirar.']]},'Con muy pocas pautas se crean **dos contra dos** y, si alguien ayuda, un tirador solo al otro lado.']},
{t:'Cómo se defiende',p:[{tabla:{cab:['Respuesta','Idea','Precio'],filas:[['Esperar atrás','El grande protege el aro','Tiro cómodo de media distancia'],['Cambiar','Se intercambian las parejas','Alguien pequeño contra alguien grande'],['Salir fuerte','Dos sobre el balón','Un atacante libre en otro sitio'],['Pasar por detrás','El defensor evita el bloqueo','Triple si el rival tira bien']]}},'No hay respuesta perfecta. Depende de **quién bota y quién bloquea**.']},
{t:'Qué tiro interesa',p:['Multiplica el acierto por los puntos. Un tiro cerca del aro con el 62 % da 1,24 puntos. Un triple con el 36 % da 1,08. Un tiro de dos lejano con el 42 % da **0,84**.','Por eso se ven menos tiros de media distancia. No están prohibidos: al final de la posesión, o si la defensa concede solo eso, un buen tirador los necesita.']},
{t:'Sin balón',p:['Quien no tiene el balón también ataca. **Cortar** hacia el aro cuando tu defensor mira a otro lado es la jugada más barata. Bloquear a un compañero lejos del balón libera tiradores. Quedarse quieto ayuda solo si estás en un sitio que preocupe a la defensa.']},
{t:'Individual y zona',p:['En la **individual** cada cual responde de una persona, pero todos ayudan. En la **zona**, de un espacio. La 2-3 protege el aro y sufre en las esquinas. La 3-2 cuida el triple y deja hueco dentro.','Contra una zona funciona **mover rápido el balón**, colocar a alguien en el centro, cerca de la línea de tiros libres, y atacar antes de que se forme.']},
{t:'La posesión larga',p:['El límite de 24 segundos lo estrenó la NBA en 1954 para acelerar el juego.[^3] Desde entonces, aguantar ese tiempo es un triunfo de la defensa. La ayuda, la rotación y el cierre del rebote son una cadena. Se puede defender muy bien veinte segundos y perderlo todo por no **bloquear el rebote**. Un rebote de ataque regala otra posesión contra una defensa descolocada.']}],
debate:{probado:['Un tiro vale su acierto multiplicado por sus puntos.','El bloqueador no puede moverse para chocar.','Dos defensores sobre el balón dejan a un atacante sin pareja.'],
discutido:[['¿Se tiran demasiados triples?',['Los números explican la moda, porque un triple normal rinde más que un tiro de dos lejano. Parte del público la encuentra repetitiva. Se han propuesto cambios en la línea o en su valor. También es verdad que la amenaza del triple abre la zona y ha hecho más fáciles las entradas.']],['¿Zona en categorías infantiles?',['Muchas federaciones la limitan en edades bajas. Sus críticos dicen que oculta defectos y castiga a quien aún no tiene fuerza para tirar de lejos. Otros creen que enseña a hablar y cooperar.']]]},
practica:{t:'Te cambian siempre',p:['El rival cambia en todos los bloqueos. Tu base, de 1,78, acaba siempre defendida por un pívot de 2,08.'],preguntas:[
['¿Dónde está la ventaja?',['Tienes dos. Tu base es más rápida que el pívot. Y tu pívot está ahora defendido por alguien pequeño **cerca del aro**.']],
['¿Cuál usas?',['Miraría primero dentro: un pase por encima a un jugador alto a dos metros del aro es casi canasta. Si llega ayuda, sale el pase a la esquina.','Si no se puede pasar, separo a todos y dejo a la base jugar uno contra uno desde lejos, para que el grande tenga que salir.']]]},
ejercicios:[
{p:'Un tirador acierta el 38 % de los triples. ¿Cuántos puntos da cada intento?',r:1.14,u:'puntos',tol:.01,pista:'Multiplica por 3.',sol:'0,38 × 3 = **1,14 puntos**.'},
{p:'¿Qué acierto en tiros de dos hace falta para igualarlo?',r:57,u:'%',tol:.1,pista:'Divide 1,14 entre 2.',sol:'1,14 / 2 = **57 %**.'},
{p:'Un equipo anota 84 puntos en 72 posesiones. ¿Cuántos puntos logra por cada cien?',r:116.7,u:'puntos',tol:.1,pista:'Divide y multiplica por cien.',sol:'84 / 72 × 100 = **116,7**.'}],
abierta:{p:'Diseña un ataque sencillo para un equipo de aficionados que entrena una vez por semana.',
rubrica:['Uso muy pocas normas.','Aseguro los espacios.','Cada persona sabe qué hacer sin balón.','Preveo una salida si falla.'],
modelo:'No les daría diez jugadas, porque el sábado no se acordarían de ninguna. Les daría cuatro normas. Primera: cuatro abiertos y uno que se mueve; nadie a menos de cuatro metros de un compañero. Segunda: quien pasa, corta al aro y sale por el lado contrario. Tercera: si nadie ha recibido cerca del aro en ocho segundos, el pívot sube a bloquear al que bota. Cuarta: tras el bloqueo, quien tiene el balón busca al que continúa, luego a la esquina y, si no hay nada, vuelve a empezar. En el entrenamiento lo haríamos primero sin defensa, después tres contra tres y al final cinco contra cinco, con un punto extra por cada pase tras corte. Para el final de la posesión pondría una palabra clave: cuando se oiga, la mejor manejando el balón juega y las demás se abren. Prefiero que hagan esto bien a que hagan mal lo que vieron en la tele. Y si meten una canasta por cortar en el momento justo, lo celebraría más que un triple.'},
resumen:['Separarse alarga las ayudas de la defensa.','El bloqueo directo crea un dos contra dos.','Cada defensa concede un tiro distinto.','El valor de un tiro es acierto por puntos.','Cortar sin balón es atacar.','El rebote cierra la buena defensa.'],
vocabulario:[['Bloqueo directo','Pantalla al defensor de quien lleva el balón.'],['Continuación','Carrera del bloqueador hacia el aro.'],['Ayuda','Dejar a tu pareja para frenar una entrada.'],['Rotación','Movimiento para cubrir a quien quedó libre.'],['Zona','Defensa por espacios.'],['Desequilibrio','Pareja en la que el atacante tiene ventaja clara.']],
test:[
['¿Qué da más puntos por intento?',['Un tiro de dos lejano con el 42 %','Un triple con el 36 %','Los dos igual'],1,'1,08 frente a 0,84.'],
['¿Qué riesgo tiene cambiar en los bloqueos?',['Que quede una pareja muy desigual','Que piten pasos','Que se pierda el rebote siempre'],0,'Alguien pequeño puede acabar con un pívot.'],
['¿Por qué es útil la esquina?',['Porque no se puede defender','Porque el tiro vale cuatro','Porque el triple es más corto y la ayuda queda lejos'],2,'En la NBA y en la FIBA la línea se acerca allí.'],
['¿Cómo atacas una zona 2-3?',['Botando mucho','Moviendo rápido el balón y poniendo a alguien en el centro','Esperando los 24 segundos'],1,'Así se mueven y dejan huecos.'],
['¿Qué debe hacer quien bloquea?',['Estar quieto en el contacto','Empujar con el hombro','Agarrar al defensor'],0,'Moverse es falta de ataque.'],
['Dos defensores salen sobre el balón. ¿Qué hay?',['Falta segura','Un tiempo muerto','Un compañero libre'],2,'Quedan cuatro atacantes contra tres.']],
fuentes:[
['Wikipedia. Bloqueo directo','https://en.wikipedia.org/wiki/Pick_and_roll'],
['Wikipedia. Baloncesto','https://en.wikipedia.org/wiki/Basketball'],
['Wikipedia. Reglas del baloncesto','https://en.wikipedia.org/wiki/Rules_of_basketball']]})

ampliar('02.03',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué el peor equipo de la NBA recibe un premio y el peor de la ACB baja de categoría?',
clave:'Hay dos modelos. La **NBA** es una liga cerrada: siempre los mismos equipos, reparto de talento y límites de gasto. La **ACB** tiene ascensos y descensos. La **Euroliga** queda en medio, con licencias largas y pocas plazas abiertas. Las selecciones siguen otro calendario, y ahí chocan los intereses.',
objetivos:['Comparar NBA, Euroliga y ACB.','Explicar el draft y sus efectos.','Entender el conflicto de calendario entre clubes y selecciones.','Conocer a los campeones actuales.'],
requiere:['02.01'],abre:['15.04','15.06'],
desarrollo:[
{t:'La NBA',p:['Nació de la unión de dos ligas en **1949**, aunque ella cuenta desde 1946. Tiene **30 equipos**, 29 de Estados Unidos y uno de Canadá, repartidos en dos conferencias. Cada equipo juega **82 partidos** y después hay eliminatorias al mejor de siete.[^1]','Nadie desciende. Para que no ganen siempre los mismos existen el **draft**, en el que los equipos eligen a los jóvenes y los peores tienen más opciones de escoger pronto, y un **límite salarial** con recargos.']},
{t:'La Euroliga',p:['La Copa de Europa empezó en **1958**. Desde 2000 la organiza una empresa ligada a los grandes clubes. En la actualidad compiten **20 equipos**, de los que 16 tienen licencias largas o invitaciones. Es, por tanto, **semicerrada**.[^2]','Todos juegan contra todos: 38 jornadas. Los ocho primeros pasan a eliminatorias y los cuatro mejores se juegan el título en un fin de semana, la **Final Four**.[^2] Un mal partido borra una temporada excelente.']},
{t:'La ACB',p:['La liga española se fundó en **1983**, cuando los clubes se separaron de la federación para organizarse. Tiene **18 equipos** y 34 jornadas. Los ocho primeros juegan por el título y los dos últimos **bajan**.[^3]','La **Copa del Rey** reúne a los ocho mejores de la primera vuelta en cuatro días y una sola ciudad. A un partido, casi nunca gana el favorito.']},
{t:'Dos veces por semana',p:['Un club español de Euroliga puede superar los **ochenta partidos** al año, con viajes de por medio. Por eso tiene plantillas largas, reparte minutos y a veces pierde el domingo contra un rival más descansado.',{tabla:{cab:['','NBA','Euroliga','ACB'],filas:[['Equipos','30','20','18'],['Fase regular','82','38','34'],['Minutos','48','40','40'],['Descensos','No','Casi cerrada','Dos']]}}]},
{t:'Baloncesto femenino',p:['La **WNBA** empezó a jugar en 1997 y sigue creciendo en equipos. La **Euroliga femenina** la organiza la FIBA. En España, la Liga Femenina la ganó en 2026 el Valencia por cuarta vez seguida.[^4]','Durante años, muchas jugadoras jugaban en Estados Unidos en verano y en Europa en invierno para reunir un buen sueldo. La mejora de los contratos en la WNBA está cambiando esa costumbre.']},
{t:'Las selecciones',p:['Los grandes torneos son los Juegos, el Mundial y las copas continentales. Para clasificarse hay **ventanas** durante la temporada. Las estrellas de la NBA y de la Euroliga casi nunca pueden acudir, porque sus ligas no paran. Muchos países se clasifican con jugadores que después no van al torneo.','España ganó el Mundial masculino en **2006 y 2019**. Alemania ganó el Mundial de 2023 y el Europeo de 2025.[^5][^6]']}],
debate:{probado:['En la NBA no hay descensos.','La Euroliga reserva la mayoría de sus plazas con licencias o invitaciones.','La ACB hace descender a dos equipos.'],
discutido:[['¿Premia el draft perder a propósito?',['Si el peor elige antes, a un equipo sin opciones le interesa perder. La NBA usa un sorteo para que no sea seguro. Aun así, la sospecha vuelve cada primavera.']],['¿Debería la Euroliga abrirse?',['Los clubes con licencia dicen que sin seguridad no se construyen pabellones. Los demás responden que ganar la liga nacional debería bastar para jugar la copa más importante. El baloncesto lleva desde el año 2000 con torneos y organismos enfrentados.']]]},
vigentes:[
{n:'Campeón de la NBA',v:'New York Knicks',d:'2026. Tercer título y primero desde 1973.',f:7,revisada:'2026-12-31'},
{n:'Club con más títulos de la NBA',v:'Boston Celtics, 18',d:'El último, en 2024.',f:1,revisada:'2026-12-31'},
{n:'Campeón de la Euroliga',v:'Olympiacos',d:'2026. Ganó 92-85 al Real Madrid en Atenas. Cuarto título.',f:8,revisada:'2026-12-31'},
{n:'Club con más Euroligas',v:'Real Madrid, 11',d:'Le siguen CSKA Moscú, con 8, y Panathinaikos, con 7.',f:2,revisada:'2026-12-31'},
{n:'Campeón de la ACB',v:'Valencia',d:'Temporada 2025-26. Ganó la final al Barcelona. Segundo título.',f:3,revisada:'2026-12-31'},
{n:'Campeón de la Copa del Rey',v:'Baskonia',d:'2026. Ganó la final al Real Madrid.',f:9,revisada:'2026-12-31'},
{n:'Campeona de la WNBA',v:'Golden State Valkyries',d:'2026. Ganaron a Atlanta en el séptimo partido.',f:10,revisada:'2026-12-31'}],
practica:{t:'Martes, jueves y domingo',p:['Diriges a un club de Euroliga. Martes en Estambul, jueves en Belgrado y domingo, partido de ACB en casa contra el penúltimo.'],preguntas:[
['¿Alineas a los mejores el domingo?',['Bajaría sus minutos, no a cero: 15 o 18 en vez de 28. El resto lo juegan quienes menos viajaron. Se avisa antes, para que no lo entiendan como un castigo.']],
['¿Y si pierdes?',['En una fase regular de 34 jornadas, una derrota se recupera. Una lesión muscular en febrero, no. Aun así, hay que respetar la competición: el rival se juega la categoría y los demás equipos también miran.']]]},
ejercicios:[
{p:'Un club juega 38 partidos de Euroliga, 34 de ACB, 3 de Copa y 10 de eliminatorias. ¿Cuántos suma?',r:85,u:'partidos',tol:.01,pista:'Suma.',sol:'**85 partidos**.'},
{p:'Un partido de la NBA tiene 48 minutos y uno de la FIBA, 40. Si alguien anota 24 puntos en la NBA en 36 minutos, ¿cuántos haría en 30 minutos al mismo ritmo?',r:20,u:'puntos',tol:.01,pista:'24 / 36 por 30.',sol:'**20 puntos**. Por eso conviene comparar por minuto.'},
{p:'Un equipo gana cada partido con el 60 %. ¿Qué probabilidad tiene de ganar una final a un solo partido?',r:60,u:'%',tol:.1,pista:'No hay que calcular nada.',sol:'**60 %**. Al mejor de siete subiría a un 71 %.'}],
abierta:{p:'¿Qué modelo preferirías para Europa: una liga cerrada como la NBA o una abierta con ascensos?',
rubrica:['Explico una ventaja de cada modelo.','Pienso en aficiones pequeñas y grandes.','Propongo una solución concreta.','Admito su punto débil.'],
modelo:'Preferiría una liga abierta con cierta protección. Entiendo a los clubes con licencia: nadie paga un pabellón de quince mil personas si un mal año le deja sin rivales de primera. En la NBA esa seguridad funciona, porque hay draft y límites de gasto que igualan. En Europa se ha copiado la parte cómoda, la plaza fija, sin copiar del todo el reparto. Y se pierde algo muy nuestro: que un club de una ciudad pequeña pueda soñar. Mi propuesta sería que doce equipos tuvieran plaza por varios años, pero revisada según resultados, pabellón y cuentas. Las otras ocho se ganarían en la pista: campeones de las ligas grandes y finalistas de la segunda competición. Con dos malos años seguidos, un club fijo pasaría a jugar una eliminatoria. El punto débil es que los más ricos podrían marcharse y montar su propio torneo, como ya ha pasado. Por eso habría que negociarlo con ellos y no imponerlo. Prefiero un acuerdo imperfecto a dos copas de Europa.'},
resumen:['La NBA es cerrada y reparte talento con el draft.','La Euroliga es semicerrada y acaba en una Final Four.','La ACB tiene dos descensos.','Los clubes europeos pueden pasar de 80 partidos.','Las ventanas de selecciones chocan con las ligas.','España ganó los Mundiales de 2006 y 2019.'],
vocabulario:[['Draft','Elección ordenada de jugadores jóvenes.'],['Límite salarial','Tope de gasto en sueldos.'],['Licencia','Derecho a jugar varios años sin clasificarse.'],['Final Four','Semifinales y final en una misma sede.'],['Ventana','Fechas reservadas a partidos de selecciones.'],['Fase regular','Parte de la liga anterior a las eliminatorias.']],
test:[
['¿Qué hace el draft?',['Desciende al peor','Reparte jóvenes entre los equipos','Decide el campeón'],1,'Los peores tienen más opciones de elegir pronto.'],
['¿Cuántos equipos bajan en la ACB?',['Dos','Tres','Ninguno'],0,'De dieciocho.'],
['¿Cómo se decide la Euroliga?',['Al mejor de siete','Por puntos en la liga','En una Final Four'],2,'Dos semifinales y una final.'],
['¿Por qué faltan estrellas en las ventanas?',['Por sanción','Porque sus ligas no paran','Porque no hay premios'],1,'NBA y Euroliga siguen su calendario.'],
['¿En qué años fue España campeona del mundo masculina?',['2006 y 2019','1984 y 2008','2002 y 2023'],0,'En 2023 ganó Alemania.'],
['¿Qué formato favorece más las sorpresas?',['Una liga de 82 partidos','Una serie al mejor de siete','Una copa a un partido'],2,'Con menos partidos pesa más el azar.']],
fuentes:[
['Wikipedia. NBA','https://en.wikipedia.org/wiki/National_Basketball_Association'],
['Wikipedia. Euroliga','https://en.wikipedia.org/wiki/EuroLeague'],
['Wikipedia. Liga ACB','https://en.wikipedia.org/wiki/Liga_ACB'],
['Valencia Basket (2026). Cuarta Liga Femenina seguida','https://www.valenciabasket.com/en/valencia-basket-wins-its-fourth-consecutive-lf-endesa-title-at-the-roig-arena-6867'],
['Wikipedia. Mundial de baloncesto','https://en.wikipedia.org/wiki/FIBA_Basketball_World_Cup'],
['Wikipedia. EuroBasket','https://en.wikipedia.org/wiki/EuroBasket'],
['Eurohoops (2026). Los Knicks, campeones','https://www.eurohoops.net/en/nba-news/1980344/victor-wembanyama-san-antonio-spurs-versus-new-york-knicks-game-5-nba-finals/'],
['WTOP (2026). Olympiacos gana la Euroliga','https://wtop.com/sports/2026/05/olympiakos-beats-real-madrid-92-85-to-win-euroleague-title/'],
['Real Madrid (2026). Final de la Copa del Rey','https://www.realmadrid.com/es-ES/noticias/baloncesto/primer-equipo/cronicas/cronica-real-madrid-baskonia-final-copa-22-02-2026'],
['KTVU (2026). Las Valkyries ganan la WNBA','https://www.ktvu.com/news/valkyries-clinch-wnba-title-game-7-vs-atlanta-dream']]})

ampliar('02.04',{
tipo:'deporte',minutos:40,
pregunta:'¿Cómo pasó un juego de parque a repartir medallas olímpicas?',
clave:'El 3x3 se juega con una sola canasta, tres contra tres y **sin pausas**. En cuanto metes, el rival saca bajo el aro y sigue el juego. Hay que lanzar en doce segundos y gana quien llega antes a **21 puntos** o quien va por delante a los diez minutos.',
objetivos:['Explicar cómo se gana un partido.','Comparar sus puntos y tiempos con los del baloncesto de cinco.','Decidir cuándo conviene tirar de lejos.','Conocer su camino hasta los Juegos.'],
requiere:['02.01'],abre:[],
origen:[
'El baloncesto de media pista se ha jugado siempre en patios y parques. En **1992** una marca deportiva lanzó un gran circuito de calle, y en Estados Unidos crecieron torneos populares que ayudaron a unificar las normas.[^1]',
'La FIBA, la federación internacional, hizo pruebas entre 2007 y 2008. El primer escaparate olímpico fueron los **Juegos de la Juventud de Singapur, en 2010**. Dos años después llegó el primer Mundial, en Atenas.[^1][^2]',
'Debutó en los Juegos Olímpicos de **Tokio**, disputados en 2021.[^1] El atractivo es claro: caben dos partidos en una hora, basta media pista y se puede montar en una plaza.'],
hitos:[[1992,'Nace un gran circuito de baloncesto de calle.'],[2010,'Estreno en los Juegos de la Juventud.'],[2012,'Primer Mundial, en Atenas.'],[2021,'Primeras medallas olímpicas, en los Juegos de Tokio 2020.'],[2024,'España gana la plata femenina en París.'],[2025,'España gana el Mundial masculino.']],
reglas:[
{t:'Equipo, pista y balón',p:['Cada equipo tiene **cuatro personas: tres en pista y una suplente**. La pista oficial mide 15 metros de ancho por 11 de largo. El balón tiene el tamaño del femenino, la talla 6, y el peso del masculino.[^1] Así es fácil de manejar y el viento lo mueve menos.','No hay entrenador dando órdenes desde la banda durante el partido. Los jugadores deciden solos.']},
{t:'Cómo se gana',p:[{lista:['Desde dentro del arco: **1 punto**.','Desde fuera del arco: **2 puntos**.','Tiro libre: **1 punto**.','Gana quien llega a **21** o quien va por delante a los **10 minutos**.']},'Si hay empate, se juega una prórroga sin reloj: gana el primero que sume **dos puntos**.[^1]']},
{t:'Posesión',p:['Hay **12 segundos** para lanzar, la mitad que en el baloncesto de cinco.[^1] Tras recibir canasta, tu equipo coge el balón bajo el aro y sale a jugar. No se saca de fondo.','Si recuperas el balón dentro del arco, por un rebote o un robo, tienes que **sacarlo fuera** antes de poder tirar.']},
{t:'Faltas',p:['Se cuentan por equipo, y no te eliminan por sumar faltas personales. De la séptima a la novena, el rival lanza **dos tiros libres**. Desde la décima, además conserva la posesión.[^1]']}],
tecnica:[
{t:'Tiro de dos',p:['Vale el doble que una canasta cercana. En el baloncesto de cinco, un triple vale solo una vez y media lo que una de dos. Por eso el tiro exterior pesa todavía más en 3x3.']},
{t:'Uno contra uno',p:['Con tres personas hay mucho espacio y pocas ayudas. Defender sin caer en el primer amago, con las manos altas y los pies activos, vale tanto como saber botar.']}],
tactica:[
{t:'Cambiar rápido de papel',p:['Tras una canasta en contra, el que saca corre fuera del arco y sus compañeros se abren. Los primeros **tres segundos** son los mejores para atacar: la defensa todavía se está girando.']},
{t:'Bloqueo y continuación',p:['Es la jugada básica. Uno bloquea al defensor del que lleva el balón y sigue hacia el aro o se abre para tirar. Muchos equipos responden **cambiando de pareja**, así que conviene que todos sepan defender a rivales altos y rápidos.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Torneos masculino y femenino, con muy pocas plazas.',c:'Cada cuatro años'},
{n:'Mundial',q:'Selecciones. El de 2026 fue en Varsovia.[^3]',c:'Casi todos los años'},
{n:'World Tour y Women’s Series',q:'Circuitos internacionales por ciudades.',c:'Cada año'},
{n:'Eurocopa',q:'Selecciones europeas, desde 2014.[^1]',c:'Casi todos los años'}],
cifras:[
{n:'Duración máxima',v:'10 min',d:'Puede acabar antes al llegar a 21.',f:1},
{n:'Posesión',v:'12 s',d:'Son 24 en el baloncesto de cinco de la FIBA.',f:1},
{n:'Pista',v:'15 × 11 m',d:'Con una canasta.',f:1},
{n:'Mundiales masculinos de Serbia',v:'6',d:'Es la gran dominadora.',f:2}],
vigentes:[
{n:'Campeona del mundo masculina',v:'Letonia',d:'2026, en Varsovia. Plata para Alemania.',f:3,revisada:'2026-12-31'},
{n:'Campeona del mundo femenina',v:'Estados Unidos',d:'2026, en Varsovia. Es su cuarto título.',f:2,revisada:'2026-12-31'},
{n:'Campeones olímpicos masculinos',v:'Países Bajos',d:'París 2024.',f:1,revisada:'2026-12-31'},
{n:'Campeonas olímpicas',v:'Alemania',d:'París 2024. Ganaron la final a España.',f:1,revisada:'2026-12-31'}],
practica:{t:'Dieciocho iguales',p:['Quedan 40 segundos. Tienes el balón y nueve faltas de equipo. El rival lleva cinco.'],preguntas:[
['¿Buscas un tiro de dos?',['Solo si es bueno. Un tiro de dos dejaría el 20-18, que obliga al rival a meter dos o más. Una canasta cercana da 19-18, y el rival puede empatar con una y ganar con un tiro de dos.']],
['¿Cómo defiendes después?',['**Sin falta**. Sería la décima: dos tiros libres y balón para ellos. Conviene defender lejos del cuerpo y forzar un tiro con la mano delante.']]]},
ejercicios:[
{p:'Aciertas el 35 % de los tiros de dos. ¿Cuántos puntos logras de media en cada intento?',r:.7,u:'puntos',tol:.01,pista:'Multiplica acierto por valor.',sol:'0,35 × 2 = **0,70 puntos**.'},
{p:'¿Qué porcentaje necesitas en tiros de un punto para igualar ese rendimiento?',r:70,u:'%',tol:.1,pista:'Cada canasta vale 1.',sol:'0,70 / 1 = **70 %**. Por eso compensa tirar de lejos.'},
{p:'Si cada posesión dura 9 segundos de media, ¿cuántas posesiones caben en 10 minutos, sumando los dos equipos?',r:66.7,u:'posesiones',tol:.1,pista:'600 segundos entre 9.',sol:'600 / 9 = **66,7 posesiones**.'}],
abierta:{p:'Un ayuntamiento quiere un torneo de barrio y duda entre 3x3 y baloncesto de cinco. Aconséjale.',
rubrica:['Comparo espacio, tiempo y número de personas.','Pienso en quién se queda fuera.','Incluyo seguridad.','Doy una recomendación clara.'],
modelo:'Recomendaría el 3x3 para la fiesta del barrio. Hace falta media pista, un balón y tres amigos, y en una mañana pueden jugar veinte equipos. Los partidos duran diez minutos y se entienden enseguida: el primero que llega a 21 gana. Además, todos participan, porque siendo tres nadie se esconde. Haría categorías por edad, una femenina, una mixta y otra para quien solo quiera divertirse, sin eliminar a nadie en el primer partido. Aseguraría cuatro encuentros por equipo. También miraría el suelo, que no resbale ni tenga agujeros, pondría sombra, agua y alguien con formación en primeros auxilios. A cambio, no serviría para aprender el juego colectivo completo ni para los más altos y pesados que disfrutan cerca del aro. Para eso ya está la liga municipal de cinco. Las dos cosas se ayudan: quien venga un sábado al 3x3 quizá se apunte en septiembre a un equipo.'},
resumen:['Se juega tres contra tres con una canasta.','Gana quien llega a 21 o va por delante a los diez minutos.','Hay doce segundos para tirar.','Los tiros valen uno y dos puntos.','La décima falta de equipo sale muy cara.','Es olímpico desde los Juegos de Tokio.'],
vocabulario:[['Arco','Línea que separa los tiros de uno y de dos.'],['Posesión','Tiempo en que un equipo tiene el balón.'],['Bloqueo','Pantalla legal que frena a un defensor.'],['Cambio defensivo','Intercambio de pareja entre dos defensores.'],['Falta de equipo','La que se suma a la cuenta común.']],
test:[
['¿Cuánto vale un tiro desde fuera del arco?',['Tres puntos','Dos puntos','Un punto'],1,'Los cercanos valen uno.'],
['¿Cuándo termina un partido antes de tiempo?',['Al llegar a 21 puntos','Con diez de ventaja','Tras diez faltas'],0,'Si nadie llega, se juegan diez minutos.'],
['¿Qué haces si coges un rebote defensivo?',['Tirar enseguida','Sacar de banda','Sacar el balón fuera del arco'],2,'Es obligatorio antes de atacar.'],
['¿Cómo se gana la prórroga?',['Con más puntos en cinco minutos','Sumando antes dos puntos','Con tiros libres'],1,'No tiene límite de tiempo.'],
['¿Qué ocurre en la décima falta de equipo?',['Dos tiros libres y posesión','Expulsión','Un punto directo'],0,'Es el castigo más duro.'],
['¿Quién ganó el Mundial masculino de 2025?',['Serbia','Letonia','España'],2,'Letonia ganó el de 2026.']],
fuentes:[
['Wikipedia. Baloncesto 3x3','https://en.wikipedia.org/wiki/3x3_basketball'],
['Wikipedia. Mundial de 3x3','https://en.wikipedia.org/wiki/FIBA_3x3_World_Cup'],
['Wikipedia. Mundial de 3x3 de 2026','https://en.wikipedia.org/wiki/2026_FIBA_3x3_World_Cup']]})

ampliar('02.05',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué en balonmano se salta dentro del área si está prohibido pisarla?',
clave:'Nadie salvo el portero puede **pisar** el área de seis metros. Pero el aire es libre mientras no la toques: por eso se salta desde fuera y se lanza antes de caer. Todo el juego gira alrededor de esa línea: unos buscan huecos para volar y otros los cierran.',
objetivos:['Explicar pasos, segundos, área y juego pasivo.','Distinguir las sanciones.','Nombrar los puestos y las defensas más usadas.','Situar las grandes competiciones.'],
requiere:[],abre:[],
origen:[
'Tiene varios padres del norte de Europa. El profesor danés **Holger Nielsen** publicó unas reglas en **1906**. En Berlín, en octubre de **1917**, se escribió un reglamento más parecido al moderno, y **Karl Schelenz** lo mejoró dos años después.[^1]',
'Al principio se jugaba **al aire libre, once contra once**. Así debutó en los Juegos de 1936. El frío del norte favoreció la versión en pabellón, con siete, que volvió a los Juegos en **1972**. Las mujeres entraron en 1976.[^1]',
'La federación internacional se fundó en 1946.[^1] España tiene una gran tradición: ganó los Mundiales masculinos de 2005 y 2013 y el Barcelona es el club con más Copas de Europa.'],
hitos:[[1906,'Holger Nielsen publica sus reglas.'],[1917,'Reglamento de Berlín.'],[1936,'Debut olímpico al aire libre.'],[1972,'Vuelve a los Juegos, en pabellón.'],[1976,'Primer torneo olímpico femenino.'],[2005,'España gana su primer Mundial.'],[2013,'España gana el segundo.']],
reglas:[
{t:'Pista, equipos y tiempo',p:['La pista mide **40 × 20 metros** y la portería, tres de ancho por dos de alto. Juegan **siete por equipo**, con cambios libres. Son dos partes de **30 minutos**.[^1]']},
{t:'Manejar el balón',p:['Con el balón en la mano puedes dar **tres pasos** y retenerlo **tres segundos**. Puedes botar todo lo que quieras, pero si paras, ya no puedes volver a botar.[^1] No se toca con la pierna por debajo de la rodilla.']},
{t:'El área',p:['Solo el portero puede estar dentro de los **seis metros**. Un atacante puede saltar por encima y lanzar **antes de caer**. A nueve metros hay otra línea, discontinua, desde la que se sacan las faltas cercanas.[^1]','Si se corta de forma ilegal una ocasión clara, se lanza un **siete metros**, parecido al penalti.']},
{t:'Juego pasivo',p:['No se puede mover el balón sin intención de atacar. El árbitro levanta un brazo como **aviso**. A partir de ahí hay que lanzar pronto, o se pierde la posesión.[^1]']},
{t:'Sanciones',p:[{tabla:{cab:['Castigo','Efecto'],filas:[['Amarilla','Aviso'],['Dos minutos','El equipo juega con uno menos'],['Roja','No vuelve y su equipo está dos minutos con uno menos'],['Azul','Roja con informe']]}},'Tres exclusiones de dos minutos suponen la roja.[^1] El contacto de frente, con brazos flexionados, es legal. Empujar a quien está **en el aire** es muy peligroso y se castiga con dureza.']}],
tecnica:[
{t:'Lanzar en suspensión',p:['Tres pasos, salto con la pierna contraria al brazo y codo alto. El brazo va hacia atrás mientras los ojos miran al portero. Cuanto más tiempo se espera en el aire, más información se tiene.']},
{t:'Pasar en carrera',p:['El pase va **delante del compañero**, a la altura del pecho. Quien recibe ya viene corriendo. Parado, es fácil de frenar.']},
{t:'La portería',p:['El portero para con manos, piernas y cuerpo. Sale un paso para tapar ángulo. Muchas paradas nacen de un acuerdo con la defensa: el bloqueo cubre un lado y él, el otro.']}],
tactica:[
{t:'Puestos',p:['Dos **extremos** en las esquinas, dos **laterales** que lanzan de lejos, un **central** que dirige y un **pivote** que se mueve entre los defensas, junto a los seis metros.']},
{t:'Defensas',p:['La **6-0** pone a todos en línea y cierra el centro. La **5-1** adelanta a uno para molestar al central. La **3-2-1** presiona más arriba y deja más espacio detrás. El primer número son los que están cerca del área.[^1]']},
{t:'Siete contra seis',p:['Un equipo puede cambiar al portero por otro jugador de campo. Gana superioridad en ataque. Si pierde el balón, su portería está vacía, y el rival puede marcar desde su propia área.']},
{t:'Contraataque',p:['Tras una parada, los extremos salen corriendo antes de saber si el balón llegará. En el alto nivel, una parte importante de los goles se hace antes de que la defensa se coloque.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Doce selecciones por torneo.',c:'Cada cuatro años'},
{n:'Mundial',q:'Selecciones.',c:'Cada dos años, los impares'},
{n:'Campeonato de Europa',q:'Selecciones europeas.',c:'Cada dos años, los pares'},
{n:'Liga de Campeones',q:'Clubes. La fase final masculina es en Colonia.',c:'Cada temporada'},
{n:'Liga Asobal y Liga Guerreras',q:'Primeras categorías españolas.',c:'Cada temporada'}],
cifras:[
{n:'Pista',v:'40 × 20 m',d:'Como la internacional de fútbol sala.',f:1},
{n:'Área',v:'6 m',d:'Solo puede pisarla el portero.',f:1},
{n:'Duración',v:'2 × 30 min',d:'Con diez o quince de descanso.',f:1},
{n:'Balón masculino',v:'58 a 60 cm',d:'De circunferencia. El femenino, de 54 a 56.',f:1},
{n:'Exclusión',v:'2 min',d:'El equipo se queda con uno menos.',f:1}],
vigentes:[
{n:'Campeona de Europa masculina',v:'Dinamarca',d:'2026. Primer título europeo en 14 años.',f:2,revisada:'2026-12-31'},
{n:'Campeona de Europa femenina',v:'Francia',d:'Diciembre de 2026. Ganó por diez goles a Alemania en Katowice.',f:3,revisada:'2026-12-31'},
{n:'Liga de Campeones masculina',v:'Barcelona',d:'2026. Ganó al Füchse Berlín. Duodécimo título.',f:4,revisada:'2026-12-31'}],
practica:{t:'Uno menos',p:['Ganas 26-25. Quedan 90 segundos, tienes el balón y te acaban de excluir a una jugadora. El árbitro levanta el brazo del pasivo.'],preguntas:[
['¿Puedes dejar correr el tiempo?',['No. Ya hay aviso: tienes unos pocos pases. Hay que preparar un **lanzamiento bueno**, no uno cualquiera.']],
['¿Cambias a la portera por una jugadora?',['Así atacas en igualdad, pero un robo sería gol casi seguro. Con un gol de ventaja y tan poco tiempo, yo mantendría a la portera y buscaría un lanzamiento desde el extremo o una falta que reinicie.','Y nada más lanzar, todas atrás.']]]},
ejercicios:[
{p:'Un portero recibe 38 lanzamientos y para 13. ¿Cuál es su porcentaje de paradas?',r:34.2,u:'%',tol:.1,pista:'Divide 13 entre 38.',sol:'13 / 38 = **34,2 %**. Es una buena actuación.'},
{p:'Un partido acaba 31-29. ¿Cada cuántos segundos hubo un gol de media?',r:60,u:'s',tol:.1,pista:'60 minutos son 3.600 segundos.',sol:'3.600 / 60 = **60 segundos**.'},
{p:'Un balón a 100 km/h desde 9 metros. ¿Cuántos segundos tarda en llegar?',r:.32,u:'s',tol:.01,pista:'100 / 3,6 = 27,8 m/s.',sol:'9 / 27,8 = **0,32 segundos**. Por eso el portero tiene que leer el brazo.'}],
abierta:{p:'¿Por qué el balonmano se ve menos que el fútbol o el baloncesto en muchos países? Da razones y una propuesta.',
rubrica:['Doy al menos dos razones distintas.','Evito decir que es peor deporte.','Reconozco dónde sí es muy popular.','La propuesta es realista.'],
modelo:'No creo que sea por falta de emoción: hay goles cada minuto y los finales suelen ser apretados. Una razón es histórica. En Dinamarca, Alemania, Francia o los Balcanes tiene pabellones llenos, pero no prendió en Estados Unidos ni en gran parte de Asia. Sin esos mercados hay menos televisión y menos patrocinadores. Otra es que las reglas de contacto cuestan de entender: el público nuevo ve un choque y no sabe si es falta. Y en España compite con otros deportes por los mismos pabellones y las mismas tardes. Mi propuesta sería sencilla: jugarlo más en los colegios. Con una pista de fútbol sala, que mide lo mismo, y un balón blando, se puede empezar mañana. Es fácil para quien no controla bien el balón con el pie, y enseña a pasar, saltar y cooperar. En las retransmisiones añadiría una explicación breve de cada sanción. Quien entiende por qué se levanta un brazo empieza a disfrutar.'},
resumen:['Nadie salvo el portero pisa los seis metros.','Se pueden dar tres pasos y retener tres segundos.','El juego pasivo obliga a atacar.','La exclusión de dos minutos deja al equipo con uno menos.','La 6-0 y la 5-1 son defensas muy comunes.','Se puede atacar con siete si se quita al portero.'],
vocabulario:[['Pivote','Atacante que juega entre los defensas.'],['Extremo','Atacante de la esquina.'],['Lateral','Lanzador de media y larga distancia.'],['Exclusión','Castigo de dos minutos fuera.'],['Siete metros','Lanzamiento directo tras cortar una ocasión clara.'],['Juego pasivo','Atacar sin intención de lanzar.']],
test:[
['¿Se puede lanzar mientras se vuela sobre el área?',['No, nunca','Sí, antes de caer','Solo el pivote'],1,'Cuenta dónde se pisa.'],
['¿Cuántos pasos se dan con el balón en la mano?',['Tres','Dos','Cuatro'],0,'Y tres segundos como máximo.'],
['¿Qué significa el brazo levantado del árbitro?',['Penalti','Tiempo muerto','Aviso de juego pasivo'],2,'Hay que lanzar pronto.'],
['¿Qué pasa tras tres exclusiones de la misma persona?',['Amarilla','Tarjeta roja','Nada especial'],1,'No puede volver al partido.'],
['¿Qué defensa pone a todos cerca del área?',['La 6-0','La 3-2-1','La 5-1'],0,'Cierra el centro.'],
['¿Cómo se jugó en los Juegos de 1936?',['En la playa','Siete contra siete','Al aire libre, once contra once'],2,'La versión de pabellón llegó en 1972.']],
fuentes:[
['Wikipedia. Balonmano','https://en.wikipedia.org/wiki/Handball'],
['EHF (2026). Dinamarca, campeona de Europa 14 años después','https://ehfcl.eurohandball.com/news/en/after-14-years-denmark-are-ehf-euro-champions-again/'],
['EWN (2026). Francia, campeona de Europa femenina','https://www.ewn.co.za/2026/12/21/10-goal-win-and-an-early-la28-ticket-france-rule-europe-again'],
['IHF (2026). El Barcelona gana la Liga de Campeones','https://www.ihf.info/media-center/news/kings-europe-once-again-barcelona-dominate-opponents-truckscout24-ehf-final4']]})

ampliar('02.06',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se ataca si no puedes agarrar la pelota?',
clave:'En voleibol nadie puede retener el balón. Un equipo tiene **tres toques** para devolverlo: recibir, colocar y rematar. Todo depende del primero. Si la recepción es buena, quien coloca puede elegir entre varios atacantes y el bloqueo rival llega tarde.',
objetivos:['Explicar los tres toques, la rotación y la puntuación.','Reconocer cada gesto técnico.','Entender el papel del colocador y del líbero.','Leer un sistema 5-1.'],
requiere:[],abre:['02.07'],
origen:[
'Lo creó **William G. Morgan** en **1895** en Holyoke, Massachusetts, muy cerca de donde había nacido el baloncesto. Quería algo menos físico para socios de mediana edad. Lo llamó *mintonette*. Un año después alguien observó que la pelota se golpeaba siempre en el aire, de volea, y le cambió el nombre.[^1]',
'La federación internacional es de 1947. Entró en los Juegos en **1964, para hombres y mujeres a la vez**.[^1] La selección japonesa femenina, campeona en aquella edición de Tokio, hizo famoso su juego de defensa.',
'Dos cambios recientes lo transformaron: el **líbero**, de 1998, y el punto por jugada, obligatorio desde **2000**.[^1]'],
hitos:[[1895,'Morgan inventa el mintonette.'],[1947,'Se funda la federación internacional.'],[1964,'Entra en los Juegos de Tokio.'],[1998,'Aparece el líbero.'],[2000,'Cada jugada da un punto.'],[2025,'Italia gana los dos Mundiales.']],
reglas:[
{t:'Pista, red y balón',p:['La pista mide **18 × 9 metros**. La red está a **2,43 metros** en categoría masculina y a **2,24** en la femenina. A tres metros de ella hay una línea que limita a los zagueros. El balón pesa entre 260 y 280 gramos.[^1]']},
{t:'Puntuación',p:['Se gana al mejor de **cinco sets**. Los cuatro primeros llegan a **25 puntos** y el quinto a **15**, siempre con dos de ventaja.[^1] Cada jugada da un punto, saque quien saque.']},
{t:'Toques',p:['Cada equipo tiene **tres**, y nadie puede tocar dos veces seguidas. El **bloqueo no cuenta** como toque. El balón puede darse con cualquier parte del cuerpo, pero no retenerse.','Son falta pisar por completo el campo contrario, tocar la red al jugar el balón y rematar un saque.']},
{t:'Rotación',p:['Cuando un equipo recupera el saque, sus seis jugadores **giran un puesto** en el sentido del reloj. Tres son delanteros y tres, zagueros. Un zaguero puede atacar si salta desde **detrás de la línea de tres metros**.[^1]','El **líbero** viste otro color, defiende y recibe, y no puede rematar por encima de la red ni bloquear.']}],
tecnica:[
{t:'Recepción de antebrazos',p:['Brazos rectos y juntos, piernas flexionadas. El balón rebota en los antebrazos y la dirección la da el ángulo, no un golpe. Lo más importante es **moverse antes** para que llegue de frente.']},
{t:'Colocación',p:['Con la yema de los dedos, sobre la frente, y un contacto muy corto. Una buena colocación tiene siempre el mismo aspecto, para que el bloqueo no adivine a quién va.']},
{t:'Remate y bloqueo',p:['El remate junta carrera, salto y brazo. Se golpea arriba y delante, y se cae con **los dos pies**. El bloqueo no salta a la vez que el atacante, sino un instante después.']},
{t:'Saque',p:['El **flotante** no gira y se mueve de forma imprevisible. El saque **en salto** busca potencia. Los dos arriesgan: un fallo es un punto para el rival.']}],
tactica:[
{t:'El 5-1',p:['Un solo **colocador** dirige siempre y hay cinco atacantes. Es el sistema más usado en el alto nivel. Con el colocador atrás hay tres atacantes delante; con él delante, solo dos.[^1]','Los otros puestos son dos receptores-atacantes, dos centrales, un opuesto y el líbero.']},
{t:'Engañar al bloqueo',p:['El central salta para un ataque rápido, reciba o no el balón. Si el bloqueador central rival salta con él, el remate por la banda encuentra un solo bloqueador. Sin una buena recepción, ese engaño desaparece. Por eso se saca fuerte al peor receptor.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Doce selecciones por torneo.',c:'Cada cuatro años'},
{n:'Mundial',q:'32 selecciones por torneo desde 2025.[^2]',c:'Cada dos años desde 2025'},
{n:'Liga de Naciones',q:'Las mejores selecciones, con una fase final.',c:'Cada verano'},
{n:'Liga de Campeones',q:'Clubes europeos.',c:'Cada temporada'},
{n:'Superliga',q:'Primera categoría española.',c:'Cada temporada'}],
cifras:[
{n:'Pista',v:'18 × 9 m',d:'Nueve por nueve para cada equipo.',f:1},
{n:'Red',v:'2,43 y 2,24 m',d:'Masculina y femenina.',f:1},
{n:'Sets',v:'25 puntos',d:'El quinto, a 15.',f:1},
{n:'Línea de ataque',v:'3 m',d:'Medidos desde la red.',f:1}],
vigentes:[
{n:'Campeona del mundo femenina',v:'Italia',d:'2025.',f:3,revisada:'2026-12-31'},
{n:'Campeona del mundo masculina',v:'Italia',d:'2025. Segundo título seguido.',f:2,revisada:'2026-12-31'},
{n:'Liga de Naciones femenina',v:'Turquía',d:'2026. Segundo título.',f:4,revisada:'2026-12-31'},
{n:'Liga de Naciones masculina',v:'Polonia',d:'2026. Ganó la final a Estados Unidos. Segundo año seguido.',f:5,revisada:'2026-12-31'}],
practica:{t:'Racha en contra',p:['Tu equipo pierde 14-19. El rival ha sacado seis veces seguidas a la misma receptora, que falla.'],preguntas:[
['¿Qué haces primero?',['Un **tiempo muerto**. Corta el ritmo del sacador y permite hablar. No para reñir a la receptora: ya sabe lo que pasa.']],
['¿Y si sigue sufriendo?',['Le daría menos pista. El líbero y otra compañera cubren más espacio y ella se queda con una franja. Si no basta, un cambio, explicado como ayuda y no como castigo.','También pediría recibir **alto y al centro**, sin buscar la perfección.']]]},
ejercicios:[
{p:'Una atacante hace 18 puntos y comete 5 errores en 40 remates. ¿Cuál es su eficacia en %?',r:32.5,u:'%',tol:.1,pista:'Resta errores antes de dividir.',sol:'(18 − 5) / 40 = **32,5 %**.'},
{p:'¿Cuántos puntos se juegan como mínimo en un partido que acaba 3-0?',r:75,u:'puntos',tol:.01,pista:'Tres sets a 25, sin puntos del rival.',sol:'3 × 25 = **75 puntos**.'},
{p:'Un saque a 108 km/h recorre 18 metros. ¿Cuántos segundos tarda, sin frenarse?',r:.6,u:'s',tol:.01,pista:'108 / 3,6 = 30 m/s.',sol:'18 / 30 = **0,6 segundos**.'}],
abierta:{p:'Explica por qué se dice que en voleibol el jugador más importante es el que menos puntos hace.',
rubrica:['Identifico al colocador.','Explico qué decide.','Reconozco la dependencia de la recepción.','Doy un ejemplo de partido.'],
modelo:'Porque el colocador toca casi todas las jugadas y casi nunca las termina. Recibe el segundo toque y en menos de un segundo tiene que elegir. ¿A la banda, donde está la mejor rematadora, pero la esperan dos bloqueadoras? ¿Al centro, rápido, aunque sea más arriesgado? ¿Atrás, para sorprender? Además debe esconder la decisión. Si gira los hombros un poco antes, el bloqueo llega. También gestiona a las personas: a quien ha fallado tres remates quizá le conviene una pelota fácil para recuperar confianza. Dicho esto, no trabaja sola. Si la recepción la obliga a correr hasta la banda, solo podrá mandar una pelota alta y previsible. Por eso los equipos sacan fuerte: no buscan solo el punto directo, sino quitarle opciones. En una estadística de puntos aparecerá con dos o tres. Pero mira cuántas veces sus compañeras rematan contra una sola bloqueadora. Ahí está su marca, aunque la foto se la lleve otra.'},
resumen:['Cada equipo tiene tres toques y nadie puede retener.','Se gana a tres sets, de 25 puntos, y el quinto a 15.','La rotación mezcla delanteros y zagueros.','La recepción decide cuántas opciones hay.','El 5-1 usa un solo colocador.','El líbero defiende y recibe.'],
vocabulario:[['Colocador','Quien da el segundo toque y organiza el ataque.'],['Líbero','Especialista en defensa y recepción.'],['Opuesto','Atacante que juega en diagonal al colocador.'],['Bloqueo','Salto en la red para frenar el remate.'],['Rotación','Giro de puestos al recuperar el saque.'],['Zaguero','Jugador de la fila de atrás.']],
test:[
['¿Cuenta el bloqueo como uno de los tres toques?',['Sí','No','Solo en el quinto set'],1,'En vóley playa sí cuenta.'],
['¿Cuándo rota un equipo?',['Al recuperar el saque','Después de cada punto','Al pedir tiempo'],0,'Mientras conserva el saque, no gira.'],
['¿A cuántos puntos se juega el quinto set?',['A 25','A 21','A 15'],2,'Con dos de ventaja.'],
['¿Qué no puede hacer el líbero?',['Recibir','Bloquear','Defender'],1,'Es un especialista de atrás.'],
['¿Por qué salta el central aunque no reciba el balón?',['Para retener al bloqueo','Para descansar','Porque lo exige la regla'],0,'Así la banda queda con menos bloqueadores.'],
['¿Desde cuándo es olímpico el voleibol femenino?',['1976','1996','1964'],2,'Entró a la vez que el masculino.']],
fuentes:[
['Wikipedia. Voleibol','https://en.wikipedia.org/wiki/Volleyball'],
['FIVB (2025). Italia repite título mundial','https://www.fivb.com/over-16000-fans-in-attendance-as-italy-clinch-back-to-back-world-titles/'],
['FIVB (2025). El gran año del voleibol femenino italiano','https://www.fivb.com/2025-in-review-great-season-for-italian-womens-volleyball-crowned-with-the-world-title/'],
['CEV (2026). Turquía gana su segunda Liga de Naciones','https://www.cev.eu/articles/volleyball/tuerkiye-claim-second-vnl-title-propelled-by-unstoppable-vargas/'],
['CEV (2026). Polonia repite en la Liga de Naciones','https://www.cev.eu/articles/volleyball/reigning-eurovolley-champions-poland-retain-vnl-crown/']]})

ampliar('02.07',{
tipo:'deporte',minutos:40,
pregunta:'¿Cómo cubren dos personas un campo de 64 metros cuadrados?',
clave:'En vóley playa no hay cambios ni especialistas: **dos personas hacen todo**. Se reparten el campo antes de cada saque con señales a la espalda. El viento, el sol y la arena forman parte del juego, y por eso se cambia de lado cada pocos puntos.',
objetivos:['Distinguir sus reglas de las del voleibol de pabellón.','Leer las señales de bloqueo.','Usar el viento a favor.','Conocer su historia y sus grandes torneos.'],
requiere:['02.06'],abre:[],
origen:[
'Probablemente se jugó por primera vez en **Waikiki**, en Hawái, hacia **1915**. La versión de dos contra dos creció en **Santa Mónica**, en California, donde se atribuye el primer partido por parejas a Paul Johnson, en 1930.[^1]',
'Durante décadas fue un juego de playa con premios pequeños. Se hizo profesional en los años ochenta y entró en los Juegos en **Atlanta 1996**, para hombres y mujeres.[^1]',
'Hoy se juega también lejos del mar, en pistas de arena cubiertas. Suecia, Noruega o Letonia, países fríos, han ganado los mayores títulos.'],
hitos:[[1915,'Partidos en Waikiki.'],[1930,'Primer partido por parejas, en Santa Mónica.'],[1996,'Entra en los Juegos de Atlanta.'],[2004,'Plata olímpica española de Bosma y Herrera.'],[2025,'Suecia y Letonia ganan los Mundiales de Adelaida.']],
reglas:[
{t:'Pista y red',p:['Mide **16 × 8 metros**, algo menos que la de pabellón. La red está a la misma altura: **2,43** en categoría masculina y **2,24** en la femenina.[^1] No hay línea de ataque. Se juega descalzo o con calcetines para la arena.']},
{t:'Puntuación',p:['Se gana al mejor de **tres sets**: dos a **21** y el tercero a **15**, siempre con dos de ventaja. Las parejas **cambian de campo** cada siete puntos, o cada cinco en el tercer set. Así el viento y el sol se reparten.[^1]']},
{t:'Toques',p:['Son tres, como en pabellón, pero aquí el **bloqueo sí cuenta** como el primero. Tras tocar el bloqueo, cualquiera de los dos puede dar el siguiente.[^1]','No se permite el **toque suave con la mano abierta** para colocarla. Se hace con los nudillos o con los dedos rígidos. La colocación de dedos debe ser muy limpia, sin que un contacto se adelante al otro.']},
{t:'Sin cambios ni rotación',p:['Los dos pueden estar en cualquier parte del campo. Solo se respeta el **orden de saque**. Si alguien se lesiona y no puede seguir, la pareja pierde.']}],
tecnica:[
{t:'Moverse en la arena',p:['El pie se hunde, así que hay que salir antes y con pasos cortos. Para rematar se salta **más vertical** que en pabellón. Quien se lanza demasiado hacia delante se queda corto.']},
{t:'Colocar con viento',p:['Con viento, la colocación es más **baja** y más cerca. Muchas parejas usan los antebrazos porque se controla mejor y hay menos riesgo de falta.']},
{t:'Rematar mirando',p:['El compañero grita dónde hay hueco: línea o diagonal. El atacante mira el balón, así que **oye** la defensa en vez de verla. Un toque corto bien puesto vale lo mismo que un remate a cien por hora.']}],
tactica:[
{t:'Señales a la espalda',p:['Antes del saque de su compañero, quien bloquea enseña una mano por cada atacante rival:',{lista:['**Un dedo:** bloqueo la línea.','**Dos dedos:** bloqueo la diagonal.','**Puño:** no bloqueo.','**Mano abierta:** decido sobre la marcha.']},'El otro ya sabe qué parte del campo le toca. Algunas parejas cambian el significado.[^1]']},
{t:'A quién sacar',p:['Quien recibe suele ser quien remata. Por eso se saca a **la persona más cansada o que peor ataca**, y se insiste. Es una prueba de cabeza además de física.']},
{t:'El viento',p:['Con el viento en contra puedes sacar fuerte: el balón cae antes. A favor, conviene un saque flotante y corto. Entre dos puntos, coge un puñado de arena y mira hacia dónde se va.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'24 parejas por torneo.',c:'Cada cuatro años'},
{n:'Mundial',q:'48 parejas. El último fue en Adelaida.[^2]',c:'Cada dos años'},
{n:'Beach Pro Tour',q:'Circuito internacional con pruebas de varios niveles.',c:'Cada temporada'},
{n:'Campeonato de Europa',q:'Parejas europeas.',c:'Cada año'}],
cifras:[
{n:'Pista',v:'16 × 8 m',d:'Ocho por ocho por pareja.',f:1},
{n:'Sets',v:'21, 21 y 15',d:'Al mejor de tres.',f:1},
{n:'Cambio de campo',v:'Cada 7 puntos',d:'En el tercer set, cada 5.',f:1},
{n:'Espacio libre alrededor',v:'3 m',d:'Como mínimo.',f:1}],
vigentes:[
{n:'Campeones del mundo',v:'David Åhman y Jonatan Hellvig',d:'Suecia. 2025, en Adelaida. También son campeones olímpicos.',f:3,revisada:'2026-12-31'},
{n:'Campeonas del mundo',v:'Tina Graudina y Anastasija Samoilova',d:'Letonia. 2025, en Adelaida.',f:4,revisada:'2026-12-31'}],
practica:{t:'Solo sacan a Inés',p:['Inés y Marta, inventadas, van 12-16. El rival saca siempre a Inés, que está agotada. Hace 34 grados.',{nota:'Con calor, usa los descansos para beber y buscar sombra. Mareo, escalofríos o confusión obligan a parar y a enfriar el cuerpo. La arena muy caliente quema: comprueba su temperatura antes de jugar descalzo.'}],preguntas:[
['¿Qué puede cambiar Marta?',['Colocarse un poco más al centro para recibir ella algunas pelotas. Aunque no lo consiga, obliga a sacar más ajustado.']],
['¿Y qué puede hacer Inés?',['Elegir golpes con menos coste: un toque alto a la esquina en lugar de rematar fuerte. También Marta puede atacar al **segundo toque** alguna vez, y así Inés no tiene que saltar.','El tiempo muerto se pide antes del 12-18, no después.']]]},
ejercicios:[
{p:'Cada pareja defiende 8 × 8 metros. ¿Cuántos metros cuadrados tocan a cada persona?',r:32,u:'m²',tol:.01,pista:'Divide 64 entre dos.',sol:'**32 metros cuadrados**. En pabellón son 13,5.'},
{p:'Van 21-19 y 21-18. ¿Cuántas veces cambiaron de campo durante los dos sets?',r:10,u:'veces',tol:.01,pista:'Se cambia cada 7 puntos sumados. 40 y 39 puntos.',sol:'En cada set hay **cinco** cambios: a los 7, 14, 21, 28 y 35. En total, **10**.'}],
abierta:{p:'Eres muy bueno en pabellón, donde juegas de central. ¿Qué tendrás que aprender en la playa?',
rubrica:['Nombro gestos que un central practica poco.','Hablo de la arena y del viento.','Incluyo la relación con mi pareja.','Reconozco qué ventaja llevo.'],
modelo:'Llevo dos ventajas: soy alto y sé bloquear. Con eso puedo defender la red. Lo demás casi todo es nuevo. En pabellón, un central recibe poco y suele salir del campo cuando va atrás, porque entra el líbero. En la playa me van a sacar a mí todas las pelotas en cuanto vean que dudo. Así que lo primero sería pasar horas recibiendo. Después, colocar: mi pareja depende de que yo le ponga una pelota decente, muchas veces corriendo y con viento. También tengo que cambiar el salto, porque mis remates rápidos de siempre no existen aquí y la arena se come el impulso. Y me tocaría aprender a jugar despacio, con toques a los huecos. Lo más difícil quizá sea lo personal. En pabellón, si fallo, hay cinco más y un banquillo. Aquí hay una persona que lo ve todo y nadie que nos cambie. Hablaríamos antes de qué necesita cada uno cuando el otro falla.'},
resumen:['Dos personas cubren todo el campo, sin cambios.','Se juega a dos sets de 21 y un tercero de 15.','El bloqueo cuenta como toque.','Se cambia de campo para repartir el viento.','Las señales reparten línea y diagonal.','Es olímpico desde 1996.'],
vocabulario:[['Línea','Remate paralelo a la banda.'],['Diagonal','Remate cruzado.'],['Saque flotante','El que no gira y se mueve de forma irregular.'],['Segundo toque','Ataque por sorpresa sin esperar a la colocación.'],['Bloqueo','Salto en la red con los brazos arriba.']],
test:[
['¿Cuenta el bloqueo como toque?',['No, igual que en pabellón','Sí','Solo si cae en tu campo'],1,'Quedan otros dos.'],
['¿Qué significa un dedo en la espalda?',['Bloqueo la línea','No bloqueo','Saca tú'],0,'Dos dedos son la diagonal.'],
['¿Por qué se cambia de campo?',['Para que descanse el árbitro','Por la televisión','Para repartir viento y sol'],2,'Cada siete puntos en los dos primeros sets.'],
['¿Qué ocurre si alguien se lesiona y no puede seguir?',['Entra un suplente','La pareja pierde','Juega solo'],1,'No hay cambios.'],
['¿Qué gesto está prohibido?',['Colocar suave con la mano abierta','Defender con el pie','Rematar desde el fondo'],0,'Se usan los nudillos.'],
['¿Dónde empezó el juego por parejas?',['En Río de Janeiro','En Sídney','En Santa Mónica'],2,'Se atribuye a Paul Johnson, en 1930.']],
fuentes:[
['Wikipedia. Vóley playa','https://en.wikipedia.org/wiki/Beach_volleyball'],
['Wikipedia. Mundiales de vóley playa de 2025','https://en.wikipedia.org/wiki/2025_Beach_Volleyball_World_Championships'],
['FIVB (2025). La final sueca de Adelaida','https://www.fivb.com/2025-in-review-swedens-dream-final-at-mens-world-champs-in-adelaide/'],
['FIVB (2025). Letonia, campeona del mundo','https://www.fivb.com/empowered-latvia-win-historic-world-championship-title-in-adelaide/']]})

ampliar('02.08',{
tipo:'deporte',minutos:50,
pregunta:'¿Cómo se avanza en un deporte en el que solo puedes pasar hacia atrás?',
clave:'En rugby el balón se lleva hacia delante **corriendo o pateando**, pero con la mano solo se pasa hacia atrás o en paralelo. Cada placaje abre una disputa por el balón. Los **delanteros** ganan esa pelea y los **tres cuartos** aprovechan el espacio que se crea.',
objetivos:['Explicar el pase, el placaje y el fuera de juego.','Distinguir ruck, maul, melé y touche.','Sumar los puntos de cada acción.','Reconocer una situación peligrosa para la cabeza o el cuello.'],
requiere:[],abre:['02.09'],
origen:[
'Nació en el **colegio de Rugby**, en Inglaterra, en la primera mitad del siglo XIX. Los alumnos escribieron sus primeras reglas en **1845**.[^1] La historia de William Webb Ellis, que habría cogido el balón con las manos en 1823, es una **leyenda** sin pruebas. Aun así, el trofeo del Mundial lleva su nombre.',
'En **1871** los clubes que querían placar y llevar el balón en la mano fundaron su propia federación. Ese mismo año, Escocia ganó a Inglaterra el primer partido internacional.[^1]',
'La federación mundial data de 1886. Durante un siglo prohibió pagar a los jugadores. En **agosto de 1995** el rugby a quince se hizo **profesional**.[^1]'],
hitos:[[1845,'Primeras reglas escritas en el colegio de Rugby.'],[1871,'Se funda la federación inglesa y se juega el primer partido internacional.'],[1886,'Nace la federación internacional.'],[1987,'Primer Mundial masculino, que gana Nueva Zelanda.'],[1991,'Primer Mundial femenino.'],[1995,'El rugby a quince se hace profesional.'],[2026,'Primer Campeonato de Naciones, que gana Francia.']],
reglas:[
{t:'Campo, equipos y tiempo',p:['Juegan **quince por equipo**: ocho delanteros y siete tres cuartos. El campo mide unos 100 metros de largo por 70 de ancho, sin contar las zonas de ensayo. Son dos partes de **40 minutos**.[^1] Cuando se agotan, el partido sigue hasta que el balón muere.']},
{t:'Puntos',p:[{tabla:{cab:['Acción','Puntos'],filas:[['Ensayo: apoyar el balón en la zona rival','5'],['Transformación tras el ensayo','2'],['Golpe de castigo a palos','3'],['Drop: patada tras un bote','3']]}},'Para el ensayo hay que **apoyar** el balón en el suelo.[^1] No basta con cruzar la línea.']},
{t:'Pase y fuera de juego',p:['Pasar con la mano hacia delante es infracción. Si se te cae hacia delante, también: se llama **adelantado**. Quien está por delante del compañero que lleva o patea el balón está en fuera de juego y no puede intervenir.']},
{t:'Después del placaje',p:['Quien ha sido placado debe **soltar** el balón, y quien placa debe soltar al jugador. Los compañeros llegan y empujan por encima: es un **ruck**, y ya no se puede coger el balón con las manos dentro.','Si el portador sigue de pie, agarrado, y se une un compañero, es un **maul**.']},
{t:'Melé y touche',p:['La **melé** reanuda tras faltas menores. Ocho contra ocho, en tres filas, se empujan según las órdenes del árbitro. La **touche** reanuda cuando el balón sale: se lanza recto entre dos filas y se puede levantar a un compañero.[^1]']},
{t:'Tarjetas',p:['La **amarilla** deja fuera **diez minutos**. La **roja** expulsa para todo el partido.[^1] Desde 2025, muchas competiciones prueban una roja que permite meter a **otro jugador a los veinte minutos**; para las acciones deliberadas y muy peligrosas sigue existiendo la roja permanente.[^2]']}],
tecnica:[
{t:'Placar bien',p:['La cabeza va **detrás o al lado** del rival, nunca delante. Se entra bajo, con el hombro, se abraza y se siguen moviendo las piernas. Placar **por encima de los hombros es ilegal**.[^1] Un buen placaje protege a los dos.']},
{t:'Pasar en carrera',p:['Se mira el objetivo, se llevan los brazos hacia él y el balón va **delante del compañero**, a la altura de las manos. Se corre recto antes de pasar para que el defensor se quede contigo.']},
{t:'Limpiar el ruck',p:['El primer apoyo llega bajo, con la espalda recta, y desplaza a quien quiere robar. Hay unos dos segundos. Después, el medio melé saca el balón.']}],
tactica:[
{t:'Dos contra uno',p:['Es la idea base. Quien lleva el balón **fija** al defensor corriendo hacia él y pasa cuando ya no puede girar. Si pasa demasiado pronto, el defensor se va con el compañero.']},
{t:'Patear para jugar en campo rival',p:['Muchos partidos se ganan con el pie. Desde tu campo, un error cuesta tres o cinco puntos. Una patada larga cambia el terreno y obliga al rival a salir desde atrás.']},
{t:'Buscar la superioridad',p:['Varias fases cortas por el centro atraen defensores. Luego se abre rápido a la banda, donde quedan menos. La defensa intenta no caer: deja a dos en el placaje y coloca al resto de pie.']}],
competiciones:[
{n:'Mundial',q:'Selecciones masculinas. En 2027 será en Australia.',c:'Cada cuatro años'},
{n:'Mundial femenino',q:'El de 2025 fue en Inglaterra.[^3]',c:'Cada cuatro años'},
{n:'Seis Naciones',q:'Inglaterra, Escocia, Gales, Irlanda, Francia e Italia.',c:'Cada invierno'},
{n:'Campeonato de Naciones',q:'Doce selecciones del norte y del sur. Empezó en 2026.[^4]',c:'Cada dos años'},
{n:'Copa de Campeones y División de Honor',q:'Clubes europeos y primera categoría española.',c:'Cada temporada'}],
cifras:[
{n:'Jugadores',v:'15 por equipo',d:'Ocho delanteros y siete tres cuartos.',f:1},
{n:'Duración',v:'2 × 40 min',d:'Con hasta 15 de descanso.',f:1},
{n:'Ensayo',v:'5 puntos',d:'Más dos si se transforma.',f:1},
{n:'Palos',v:'5,6 m',d:'De separación, con un travesaño a tres metros.',f:1},
{n:'Mundiales de Sudáfrica',v:'4',d:'1995, 2007, 2019 y 2023.',f:1}],
vigentes:[
{n:'Campeona del mundo masculina',v:'Sudáfrica',d:'2023. Ganó 12-11 a Nueva Zelanda.',f:1,revisada:'2026-12-31'},
{n:'Campeona del mundo femenina',v:'Inglaterra',d:'2025. Ganó 33-13 a Canadá en Twickenham.',f:3,revisada:'2026-12-31'},
{n:'Campeonato de Naciones',v:'Francia',d:'2026. Ganó 40-34 a Sudáfrica en Londres.',f:4,revisada:'2026-12-31'},
{n:'Seis Naciones masculino',v:'Francia',d:'2026.',f:5,revisada:'2026-12-31'},
{n:'Seis Naciones femenino',v:'Inglaterra',d:'2026. Octavo título seguido.',f:6,revisada:'2026-12-31'}],
practica:{t:'Golpe a cinco minutos del final',p:['Pierdes 17-19. Tienes un golpe de castigo a 32 metros, algo escorado. Tu pateadora acierta el 70 % desde ahí.',{nota:'Ante un golpe en la cabeza con dudas, la persona sale y no vuelve ese día. Si hay dolor de cuello, hormigueo o no puede moverse, no se la toca y se llama al 112.'}],preguntas:[
['¿Palos o touche?',['Yo tiraría a palos: tres puntos te ponen 20-19. El 70 % es mucho. Buscar el ensayo desde la touche puede dar siete, pero sale bien bastantes menos veces.']],
['¿Y si aciertas?',['Quedan casi cinco minutos y saca el rival. Hay que **recibir bien**, guardar el balón y no hacer faltas en campo propio. Un golpe en contra te devuelve la derrota.']]]},
ejercicios:[
{p:'Un equipo marca cuatro ensayos, transforma tres y mete dos golpes. ¿Cuántos puntos suma?',r:32,u:'puntos',tol:.01,pista:'20 + 6 + 6.',sol:'**32 puntos**.'},
{p:'Un golpe vale 3 puntos con el 70 % de acierto. ¿Cuánto esperas de media?',r:2.1,u:'puntos',tol:.01,pista:'Multiplica.',sol:'3 × 0,7 = **2,1 puntos**.'},
{p:'Buscar el ensayo da 7 puntos el 25 % de las veces. ¿Cuánto esperas de media?',r:1.75,u:'puntos',tol:.01,pista:'Multiplica.',sol:'7 × 0,25 = **1,75 puntos**, menos que el golpe.'}],
abierta:{p:'Una madre teme que su hija de doce años juegue al rugby. ¿Qué le dirías, sin ocultar nada?',
rubrica:['Reconozco que es un deporte de contacto.','Explico cómo se reduce el riesgo.','Digo qué debe exigir al club.','Respeto que decida la familia.'],
modelo:'Le diría que su miedo es razonable. Es un deporte de contacto y hay golpes, esguinces y, a veces, conmociones. Lo que se puede hacer es bajar mucho el riesgo. A esa edad se empieza sin placaje o con placaje bajo, en campos pequeños y con equipos reducidos. Durante semanas aprenderá a caer, a poner la cabeza a un lado y a entrar bajo antes de jugar un partido. Le aconsejaría ir a un entrenamiento y mirar tres cosas: si enseñan a placar despacio y por pasos, si separan por tamaño además de por edad, y qué hacen cuando alguien se golpea la cabeza. Si la respuesta no es que sale y no vuelve ese día, que busque otro club. También le contaría lo bueno: hay sitio para niñas altas, bajas, rápidas y fuertes, y se aprende a cuidar a quien juega contigo y contra ti. Puede empezar por el tag, que cambia el placaje por quitar una cinta. Y si después de verlo sigue sin estar tranquila, hay muchos deportes buenos.'},
resumen:['Con la mano solo se pasa hacia atrás o en paralelo.','El ensayo vale cinco puntos y se apoya en el suelo.','Tras el placaje se disputa el balón en el ruck.','Melé y touche reanudan el juego.','Placar por encima de los hombros es ilegal.','Se hizo profesional en 1995.'],
vocabulario:[['Ruck','Disputa del balón en el suelo, empujando por encima.'],['Maul','Disputa con el portador de pie.'],['Melé','Reanudación con ocho por lado empujando.'],['Touche','Saque de lateral entre dos filas.'],['Adelantado','Balón que se cae o se pasa hacia delante.'],['Drop','Patada a palos tras un bote.']],
test:[
['¿Cómo puede ir el balón hacia delante?',['Con un pase largo','Corriendo o pateando','Solo en la melé'],1,'Con la mano no se puede pasar adelante.'],
['¿Cuánto vale un ensayo transformado?',['Siete puntos','Cinco puntos','Ocho puntos'],0,'Cinco más dos.'],
['¿Qué debe hacer quien ha sido placado?',['Levantarse con el balón','Taparlo con el cuerpo','Soltar el balón'],2,'Si no, es golpe en contra.'],
['¿Dónde va la cabeza al placar?',['Delante de las rodillas','Detrás o al lado del rival','Contra el pecho'],1,'Reduce el riesgo para los dos.'],
['¿Qué prueba hay de la historia de Webb Ellis?',['Ninguna sólida','Un acta de 1823','Una carta suya'],0,'Es una leyenda que gustó mucho.'],
['¿Cuánto tiempo fuera supone una amarilla?',['Dos minutos','Todo el partido','Diez minutos'],2,'El equipo juega con catorce.']],
fuentes:[
['Wikipedia. Rugby a quince','https://en.wikipedia.org/wiki/Rugby_union'],
['World Rugby (2025). La tarjeta roja de 20 minutos, a prueba en todo el mundo','https://www.world.rugby/news/1000186/world-rugby-council-moves-20-minute-red-card-to-global-law-trial'],
['Sky Sports (2025). Inglaterra gana el Mundial femenino','https://www.skysports.com/rugby-union/news/12504/13439113/england-33-13-canada-red-roses-prove-clinical-in-history-making-womens-rugby-world-cup-final-at-twickenham'],
['France 24 (2026). Francia gana el primer Campeonato de Naciones','https://www.france24.com/en/sport/20261129-france-beat-sout-africa-to-win-rugby-s-inaugural-nations-championship'],
['Daily FT (2026). Francia gana el Seis Naciones','https://www.ft.lk/sports/France-clinch-2026-Guinness-Six-Nations-after-dramatic-final-round-victory/23-789582'],
['The Star (2026). Inglaterra gana el Seis Naciones femenino','https://www.thestar.com.my/sport/rugby/2026/05/18/rugby-england-beat-france-to-win-eighth-successive-women039s-six-nations-title']]})

ampliar('02.09',{
tipo:'deporte',minutos:45,
pregunta:'¿Qué pasa si a un partido de rugby le quitas a la mitad de los jugadores o la pelea por el balón?',
clave:'Son dos hijos del rugby con ideas opuestas. El **seven** conserva las reglas del rugby a quince y quita ocho jugadores: sobra campo y todo es velocidad. El **rugby a trece** cambió las reglas: cada equipo tiene **seis placajes** para avanzar y casi no se disputa el balón en el suelo.',
objetivos:['Distinguir las tres modalidades de rugby.','Explicar por qué se separaron la unión y la liga.','Leer la cuenta de seis placajes.','Entender la gestión del esfuerzo en el seven.'],
requiere:['02.08'],abre:[],
origen:[
'**Rugby a trece.** A finales del siglo XIX, los clubes del norte de Inglaterra tenían jugadores obreros que perdían el sueldo del sábado por jugar. Quisieron compensarlos y la federación se negó. En **1895**, reunidos en Huddersfield, fundaron su propia organización.[^1]',
'Al principio jugaban igual. Después cambiaron las normas para atraer público: quitaron la touche en 1897 y, en **1906**, pasaron de quince a **trece** jugadores. El límite de seis placajes es de 1972.[^1]',
'**Seven.** Nació en **1883** en Melrose, un pueblo escocés, como torneo para recaudar dinero. Lo propusieron dos carniceros, **Ned Haig y David Sanderson**.[^2] Ese mismo formato llegó a los Juegos Olímpicos en Río 2016.'],
hitos:[[1883,'Primer torneo de seven, en Melrose.'],[1895,'Los clubes del norte de Inglaterra se separan.'],[1906,'El rugby de la liga pasa a trece jugadores.'],[1954,'Primer Mundial de rugby a trece.'],[1972,'Se fijan seis placajes por ataque.'],[1993,'Primer Mundial de seven.'],[2016,'El seven entra en los Juegos.']],
reglas:[
{t:'Las tres modalidades',p:[{tabla:{cab:['Aspecto','Quince','Trece','Seven'],filas:[['Jugadores','15','13','7'],['Tiempo','2 × 40','2 × 40','2 × 7'],['Ensayo','5','4','5'],['Transformación','2','2','2'],['Tras el placaje','Ruck','Talonaje libre','Ruck']],pie:'Tiempo en minutos.'}}]},
{t:'Rugby a trece: seis placajes',p:['El equipo atacante puede ser placado **seis veces**. En cada una, el jugador se levanta, pone el balón en el suelo y lo pasa hacia atrás con el pie. La defensa se ha retirado unos metros.[^1]','Al llegar al **quinto placaje** suele patear, porque tras el sexto entrega el balón allí mismo. Se parece a la cuenta del fútbol americano.','El ensayo vale **cuatro** puntos, el golpe dos y el *drop*, uno en la mayoría de las competiciones.']},
{t:'Seven: catorce minutos',p:['Se juegan **dos partes de siete minutos** en un campo completo, con siete por equipo y cinco suplentes. Las melés son de **tres contra tres**.[^2]','La transformación se hace con **drop** y antes de treinta segundos. Una amarilla deja fuera **dos minutos**, que aquí son una eternidad.[^2] Quien marca es quien vuelve a sacar, al contrario que en otras modalidades.']}],
tecnica:[
{t:'Placar en espacio abierto',p:['En el seven casi todos los placajes son **uno contra uno**, con metros a los lados. Hay que acercarse deprisa, frenar con pasos cortos y mirar la cadera. Un fallo suele acabar en ensayo.']},
{t:'Correr contra una línea colocada',p:['En el trece la defensa está formada en cada placaje. El atacante corre con fuerza hacia **el hombro** de un defensor, no hacia el pecho, y busca caer rápido para jugar antes de que se recoloquen.']}],
tactica:[
{t:'La posesión en el seven',p:['No hay prisa por avanzar. Se puede ir hacia atrás para mover a la defensa y esperar un hueco. Cuando aparece, gana quien corre más. Un equipo puede pasar cuatro minutos sin tocar el balón, casi un tercio del partido.']},
{t:'El plan de cada seis',p:['Los tres primeros placajes ganan metros por el centro. El cuarto coloca al equipo donde quiere. El quinto es para decidir: patada alta, patada rasa detrás de la defensa o una jugada a la mano si hay ventaja.']},
{t:'Varios partidos al día',p:['Un torneo de seven se juega en dos o tres días, con dos o tres partidos cada uno. Comer, enfriarse y volver a calentar forman parte del plan tanto como las jugadas.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Seven masculino y femenino, desde 2016.',c:'Cada cuatro años'},
{n:'SVNS',q:'Circuito mundial de seven por sedes.',c:'Cada temporada'},
{n:'Mundial de rugby a trece',q:'Masculino desde 1954. El último fue en 2026.[^3]',c:'Cada cuatro años, con cambios'},
{n:'NRL y Super League',q:'Grandes ligas de trece: Australia y Nueva Zelanda, e Inglaterra y Francia.',c:'Cada temporada'}],
cifras:[
{n:'Seven, duración',v:'2 × 7 min',d:'Con dos minutos de descanso, como máximo.',f:2},
{n:'Ensayo en el trece',v:'4 puntos',d:'Uno menos que en el quince.',f:1},
{n:'Placajes por ataque',v:'6',d:'En el rugby a trece.',f:1},
{n:'Amarilla en el seven',v:'2 min',d:'Son diez en el quince.',f:2}],
vigentes:[
{n:'Campeones olímpicos de seven',v:'Francia',d:'París 2024. Ganó 28-7 a Fiyi.',f:4,revisada:'2026-12-31'},
{n:'Campeonas olímpicas de seven',v:'Nueva Zelanda',d:'París 2024. Ganó 19-12 a Canadá.',f:4,revisada:'2026-12-31'},
{n:'Campeonato mundial SVNS masculino',v:'Sudáfrica',d:'2026.',f:5,revisada:'2026-12-31'},
{n:'Campeonato mundial SVNS femenino',v:'Australia',d:'2026.',f:6,revisada:'2026-12-31'},
{n:'Mundial de rugby a trece masculino',v:'Australia',d:'2026. Ganó 32-12 a Nueva Zelanda.',f:3,revisada:'2026-12-31'},
{n:'Mundial de rugby a trece femenino',v:'Australia',d:'2026. Ganó 34-10 a Nueva Zelanda.',f:3,revisada:'2026-12-31'}],
practica:{t:'Quinto placaje',p:['Rugby a trece. Empatas a 12, quedan tres minutos y estás en el quinto placaje, a 25 metros de la línea rival, centrado.'],preguntas:[
['¿Qué opciones tienes?',['Un **drop**, que vale un punto y te pone por delante. Una patada rasa para que el rival salga desde su línea. O jugarla a la mano y arriesgarte a entregarla ahí.']],
['¿Cuál eliges?',['El drop desde 25 metros y centrado es buena opción si tengo a alguien que lo domine. Si falla, el rival saca desde cerca de su línea y le quedan menos de tres minutos.','En el quince pensaría distinto: podría conservar el balón fase tras fase sin límite.']]]},
ejercicios:[
{p:'En rugby a trece, un equipo marca cinco ensayos, transforma cuatro y mete un drop de un punto. ¿Cuántos puntos suma?',r:29,u:'puntos',tol:.01,pista:'20 + 8 + 1.',sol:'**29 puntos**.'},
{p:'Un campo de 100 × 70 metros. ¿Cuántos metros cuadrados hay por jugador en el seven?',r:500,u:'m²',tol:.1,pista:'Hay catorce personas.',sol:'7.000 / 14 = **500 metros cuadrados**. En el quince son 233.'},
{p:'¿Qué porcentaje del partido de seven dura una amarilla?',r:14.3,u:'%',tol:.1,pista:'2 de 14 minutos.',sol:'2 / 14 = **14,3 %**. En el quince, diez de ochenta son el 12,5 %.'}],
abierta:{p:'¿Por qué los Juegos eligieron el seven y no el rugby a quince? Razona con argumentos deportivos y prácticos.',
rubrica:['Hablo de la recuperación entre partidos.','Hablo del número de deportistas.','Hablo de países que pueden competir.','Reconozco lo que se pierde.'],
modelo:'La primera razón es el cuerpo. Después de un partido de quince hacen falta varios días para recuperarse, y unos Juegos duran poco más de dos semanas. Con seven se juega un torneo entero en tres días. La segunda es la cuenta de personas: el Comité Olímpico limita cuántos deportistas viajan, y una selección de seven lleva doce, no más de treinta. La tercera es quién puede ganar. En el quince mandan casi siempre los mismos países, que tienen ligas grandes y muchos jugadores pesados. En el seven, Fiyi ganó en Río la primera medalla de su historia, y Kenia, Estados Unidos o España pueden dar sorpresas. También ayuda la televisión, porque un partido cabe en un descanso. ¿Qué se pierde? La melé de verdad, los rucks largos y el sitio para cuerpos muy distintos, que es quizá lo más bonito del rugby. Por eso creo que el seven no sustituye al quince. Es otra puerta, y quizá la mejor para países que empiezan.'},
resumen:['El rugby a trece se separó en 1895 por los pagos a jugadores.','Tiene seis placajes por ataque.','Su ensayo vale cuatro puntos.','El seven nació en Melrose en 1883.','Se juega en dos partes de siete minutos.','El seven es la modalidad olímpica.'],
vocabulario:[['Unión','Nombre inglés del rugby a quince.'],['Liga','Nombre inglés del rugby a trece.'],['Talonaje','Pasar el balón hacia atrás con el pie desde el suelo.'],['Drop','Patada tras un bote.'],['Contacto','Momento en que se encuentran atacante y defensor.']],
test:[
['¿Por qué se separaron los clubes del norte en 1895?',['Por el tamaño del campo','Por compensar el sueldo perdido','Por el balón'],1,'La federación defendía que nadie cobrara.'],
['¿Cuántos placajes tiene un ataque en el rugby a trece?',['Seis','Cuatro','Sin límite'],0,'Después entrega el balón.'],
['¿Cuánto dura un partido de seven?',['Veinte minutos','Ochenta minutos','Catorce minutos'],2,'Dos partes de siete.'],
['¿Cómo se transforma un ensayo en el seven?',['Con el balón en un soporte','Con un drop','No se transforma'],1,'Y en menos de treinta segundos.'],
['¿Cuánto vale un ensayo en el rugby a trece?',['Cuatro puntos','Cinco puntos','Seis puntos'],0,'Seis si se suma la transformación.'],
['¿Dónde nació el seven?',['En Suva','En Huddersfield','En Melrose'],2,'Era un torneo para recaudar dinero.']],
fuentes:[
['Wikipedia. Rugby a trece','https://en.wikipedia.org/wiki/Rugby_league'],
['Wikipedia. Rugby a siete','https://en.wikipedia.org/wiki/Rugby_sevens'],
['Gobierno de Australia (2026). Balance del Mundial de rugby a trece','https://www.infrastructure.gov.au/department/media/news/australian-teams-shine-rugby-league-world-cup-wraps'],
['Wikipedia. Rugby a siete en los Juegos','https://en.wikipedia.org/wiki/Rugby_sevens_at_the_Summer_Olympics'],
['RugbyPass (2026). Sudáfrica gana el campeonato mundial SVNS','https://www.rugbypass.com/news/blitzboks-crowned-svns-world-championship-winners-after-bordeaux-drama/'],
['RugbyPass (2026). Australia gana el campeonato mundial SVNS','https://www.rugbypass.com/news/australia-crowned-svns-world-championship-winners-on-dramatic-final-day/']]})

ampliar('02.10',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué se para tanto un partido que dura una hora de reloj?',
clave:'El fútbol americano es una **conquista de terreno por turnos**. El ataque tiene cuatro intentos para avanzar diez yardas. Si lo logra, recibe otros cuatro. Entre jugada y jugada hay una pausa para decidir, así que se parece a una partida de ajedrez con choques.',
objetivos:['Seguir la cuenta de intentos y yardas.','Reconocer las formas de sumar puntos.','Identificar los puestos principales.','Hablar con claridad del riesgo de golpes en la cabeza.'],
requiere:[],abre:['02.11'],
origen:[
'Salió de las universidades de Estados Unidos. El primer partido que se recuerda enfrentó a **Rutgers y Princeton en 1869**. Se parecía más al fútbol que al juego actual y Rutgers ganó 6-4.[^1]',
'El gran reformador fue **Walter Camp**. En 1880 redujo los equipos de 15 a **11 jugadores** e introdujo el saque desde la línea. En 1882 añadió la obligación de avanzar en un número limitado de intentos. Con eso el juego se separó del rugby.[^1]',
'Era muy violento, y en **1906** se legalizó el **pase adelantado**, que abrió el campo. La norma actual de cuatro intentos es de 1912. La liga profesional que hoy conocemos como **NFL** nació en 1920.[^1]'],
hitos:[[1869,'Rutgers gana a Princeton en el primer partido.'],[1880,'Walter Camp fija once jugadores y el saque desde la línea.'],[1906,'Se legaliza el pase adelantado.'],[1912,'Se fijan cuatro intentos.'],[1920,'Se funda la futura NFL.'],[1967,'Primera Super Bowl.'],[2028,'El flag se estrena en los Juegos de Los Ángeles.']],
reglas:[
{t:'Campo y tiempo',p:['El campo mide **120 yardas** de largo, unos 110 metros, y 53 de ancho, casi 49 metros. Las diez yardas de cada extremo son la **zona de anotación**. Se juegan **cuatro cuartos de 15 minutos** en la liga profesional.[^1]','El reloj se detiene en muchas jugadas, así que un partido suele pasar de las tres horas.']},
{t:'Los intentos',p:['El ataque tiene **cuatro intentos**, llamados *downs*, para ganar **diez yardas**. «Tercero y siete» significa que es el tercer intento y faltan siete yardas.','En el cuarto hay que elegir: **jugársela**, patear a los palos o alejar el balón con un despeje, el *punt*. Si se falla, el rival empieza ahí mismo.']},
{t:'Cómo se puntúa',p:[{tabla:{cab:['Acción','Puntos'],filas:[['Touchdown: llegar a la zona de anotación','6'],['Punto extra con el pie','1'],['Conversión con otra jugada','2'],['Gol de campo','3'],['Safety: placar al rival en su zona','2']],pie:'Valores de la liga profesional.'}}]},
{t:'Pases y pérdidas',p:['Solo se permite **un pase hacia delante** por jugada, y desde detrás de la línea. Hacia atrás se puede pasar siempre. Si el balón cae al suelo sin que nadie lo atrape, el pase es incompleto.','La defensa puede **interceptarlo** o recuperar un balón suelto, un *fumble*. Esas pérdidas cambian partidos.']}],
tecnica:[
{t:'Placar con seguridad',p:['La cabeza queda **arriba y a un lado**. Se entra con el hombro, se abraza y se empuja con las piernas. Bajar la cabeza y golpear con el casco es ilegal y pone en riesgo el cuello.']},
{t:'Lanzar y recibir',p:['El balón sale girando sobre sí mismo para cortar el aire. El quarterback lanza al lugar donde el receptor **estará**. El receptor mira el balón hasta las manos y lo guarda enseguida pegado al cuerpo.']}],
tactica:[
{t:'Tres equipos en uno',p:[{lista:['**Ataque:** quarterback, línea ofensiva, corredores y receptores.','**Defensa:** línea, apoyadores y defensas profundos.','**Equipos especiales:** entran para patear.']},'Los cambios son libres entre jugadas, por eso cada puesto está tan especializado. El juego por dentro se explica en [[02.11]].']},
{t:'La línea manda',p:['Los cinco jugadores de la línea ofensiva apenas tocan el balón. Aun así, si ellos no aguantan dos o tres segundos, el mejor quarterback no tiene tiempo de mirar.']}],
competiciones:[
{n:'NFL y Super Bowl',q:'32 equipos profesionales de Estados Unidos. La final es en febrero.',c:'Cada temporada'},
{n:'Fútbol universitario',q:'Cientos de equipos y estadios enormes.',c:'Cada otoño'},
{n:'Ligas europeas',q:'Semiprofesionales y nacionales, también en España.',c:'Cada temporada'},
{n:'Flag en los Juegos',q:'Sin placajes, cinco contra cinco. Se estrena en 2028.[^1]',c:'Programa de cada edición'}],
cifras:[
{n:'Campo',v:'120 yd',d:'Contando las dos zonas de anotación.',f:1},
{n:'Tiempo de juego',v:'4 × 15 min',d:'En la liga profesional.',f:1},
{n:'Jugadores en el campo',v:'11 por equipo',d:'La plantilla profesional tiene 53.',f:1},
{n:'Touchdown',v:'6 puntos',d:'Más un intento de uno o dos.',f:1}],
vigentes:[
{n:'Campeón de la Super Bowl',v:'Seattle Seahawks',d:'Febrero de 2026. Ganaron a los New England Patriots.',f:2,revisada:'2026-12-31'},
{n:'Mejor jugador de esa final',v:'Kenneth Walker III',d:'Corredor de Seattle.',f:3,revisada:'2026-12-31'}],
practica:{t:'Un golpe en la cabeza',p:['Leo, inventado, tiene 15 años. Tras un placaje se levanta despacio, dice que está bien y mira al banquillo equivocado.',{nota:'Ante la sospecha de una conmoción, se sale y no se vuelve ese día, aunque los síntomas desaparezcan. Vómitos, dolor que aumenta, somnolencia, convulsiones o dolor de cuello exigen llamar al 112 y no mover a la persona si puede haber lesión de cuello.'}],preguntas:[
['¿Puede seguir si quiere?',['No. La decisión no es suya. Quien tiene una conmoción puede no darse cuenta.']],
['¿Qué se sabe de los daños a largo plazo?',['Los golpes repetidos se relacionan con mayor riesgo de una enfermedad cerebral llamada encefalopatía traumática crónica, demencia y depresión.[^1] No significa que vaya a pasarle a todos, pero sí que hay que **reducir los golpes**: menos contacto en los entrenamientos, técnica y flag para los pequeños.']]]},
ejercicios:[
{p:'Diez yardas son 9,14 metros. ¿Cuántos metros mide el campo completo de 120 yardas?',r:109.7,u:'m',tol:.2,pista:'Una yarda son 0,9144 metros.',sol:'120 × 0,9144 = **109,7 metros**.'},
{p:'Un equipo logra tres touchdowns, dos puntos extra con el pie, una conversión de dos y un gol de campo. ¿Cuántos puntos suma?',r:25,u:'puntos',tol:.01,pista:'18 + 2 + 2 + 3.',sol:'**25 puntos**.'},
{p:'Es primero y diez. Ganas 3 yardas, pierdes 2 y ganas 6. ¿Cuántas faltan en el cuarto intento?',r:3,u:'yardas',tol:.01,pista:'Suma el avance: 3 − 2 + 6.',sol:'Has avanzado 7. Faltan **3 yardas**.'}],
abierta:{p:'Tu sobrino de nueve años quiere jugar al fútbol americano. ¿Qué le dices a su familia?',
rubrica:['Reconozco el atractivo del deporte.','Explico el riesgo sin exagerar.','Propongo el flag como primer paso.','Digo qué mirar en un club.'],
modelo:'Les diría que buscaran un equipo de flag. Se juega con las mismas ideas: intentos, rutas, pases y defensa. La diferencia es que en vez de derribar al rival se le quita una cinta de la cintura. Corren, piensan y se divierten, y se evitan muchos golpes. Con nueve años el cerebro y el cuello todavía están creciendo, y no necesita chocar para aprender. Más adelante, si le apasiona, ya decidirán con calma sobre el contacto. Al club le preguntaría qué hacen cuando un niño se golpea la cabeza. La única respuesta buena es que sale, no vuelve ese día y lo ve un médico. También miraría si el entrenador grita o enseña, cuántos niños hay por monitor y si todos juegan. No quiero que lo vivan con miedo: es un deporte precioso, muy de equipo, en el que hay sitio para cuerpos distintos. Solo hay que elegir bien la puerta de entrada.'},
resumen:['El ataque tiene cuatro intentos para diez yardas.','Un touchdown vale seis puntos y un gol de campo, tres.','Solo hay un pase adelantado por jugada.','Los cambios libres crean especialistas.','Un golpe sospechoso en la cabeza obliga a salir.','El flag quita los placajes y será olímpico en 2028.'],
vocabulario:[['Down','Cada uno de los cuatro intentos.'],['Yarda','Medida de 91,44 centímetros.'],['Quarterback','Jugador que dirige el ataque y lanza.'],['Punt','Patada de despeje para alejar el balón.'],['Fumble','Balón que se le cae a quien lo lleva.'],['Flag','Modalidad sin placajes, en la que se quita una cinta.']],
test:[
['¿Qué significa «segundo y cuatro»?',['Van perdiendo de cuatro','Es el segundo intento y faltan cuatro yardas','Es el minuto cuatro del segundo cuarto'],1,'Primero el intento, luego la distancia.'],
['¿Cuánto vale un gol de campo?',['Tres puntos','Seis puntos','Un punto'],0,'El uno es el punto extra.'],
['¿Quién introdujo los once jugadores y el saque desde la línea?',['La NFL','Los Princeton Tigers','Walter Camp'],2,'Lo hizo en 1880.'],
['¿Cuántos pases hacia delante se permiten en cada jugada?',['Los que quieran','Uno','Dos'],1,'Y desde detrás de la línea.'],
['Un jugador parece confuso tras un golpe. ¿Qué haces?',['Lo retiro ese día','Espero dos jugadas','Le pregunto si quiere seguir'],0,'La duda basta para retirarlo.'],
['¿Qué es un safety?',['Un despeje largo','Un tiempo muerto','Placar al rival en su propia zona de anotación'],2,'Da dos puntos. También se llama así un puesto de la defensa.']],
fuentes:[
['Wikipedia. Fútbol americano','https://en.wikipedia.org/wiki/American_football'],
['Al Jazeera (2026). Seattle gana la Super Bowl','https://www.aljazeera.com/sports/2026/2/9/super-bowl-2026-seahawks-ride-defence-walker-to-super-bowl-lx-win'],
['Fox News (2026). Kenneth Walker III, mejor jugador','https://www.foxnews.com/sports/seahawks-kenneth-walker-iii-earns-super-bowl-mvp-honors-after-dominant-rushing-performance']]})

ampliar('02.11',{
tipo:'tema',minutos:45,
pregunta:'¿Qué mira un quarterback en los tres segundos que dura una jugada?',
clave:'Cada jugada es un **plan de once personas** contra otro plan oculto. El ataque sabe cuándo sale el balón y la defensa no. Antes de empezar, ambos se colocan y se engañan. Después, el marcador y el **reloj** deciden cuánto riesgo conviene.',
objetivos:['Reconocer formaciones básicas de ataque y defensa.','Distinguir defensa individual y en zona.','Explicar una jugada de carrera y otra de pase.','Usar el reloj cuando se gana y cuando se pierde.'],
requiere:['02.10'],abre:[],
desarrollo:[
{t:'Antes del saque',p:['El ataque debe tener al menos **siete jugadores en la línea**. Cinco son la línea ofensiva: centro, dos guardias y dos *tackles*. Los otros se reparten entre receptores, corredores y alas cerradas.[^1]',{tabla:{cab:['Formación','Para qué'],filas:[['Bajo centro','Correr y engañar con una entrega falsa'],['Shotgun','Ver mejor y pasar rápido'],['Tres receptores a un lado','Cargar una zona'],['Línea de gol','Ganar una o dos yardas']]}},'En **shotgun** el quarterback espera unos metros atrás. Pierde algo en la carrera y gana tiempo.']},
{t:'Defensas',p:['El nombre suele contar la primera línea: **4-3** son cuatro en la línea y tres apoyadores; **3-4**, al revés. Contra tres receptores entra un quinto defensa y se habla de *nickel*.[^3]','Detrás hay dos ideas: **individual**, cada uno con su rival, y **zona**, cada uno con un espacio. Muchas defensas las mezclan y las disfrazan hasta el último segundo.','Un ***blitz*** envía más gente a presionar. Puede acabar en desastre para el ataque o dejar a un receptor solo.']},
{t:'Una jugada de carrera',p:['El quarterback entrega el balón al corredor. La línea abre un hueco. En los esquemas de **zona**, todos empujan en la misma dirección y el corredor elige por dónde cortar. En los de **fuerza**, un guardia se desplaza para bloquear en un punto elegido.']},
{t:'Una jugada de pase',p:['Los receptores corren **rutas** dibujadas: corta, cruzada, profunda. El quarterback las mira en orden: si la primera está tapada, pasa a la segunda. Dispone de unos **tres segundos**.','Una combinación clásica pone a un solo defensor de zona ante dos receptores, uno corto y otro largo. Vaya donde vaya, deja libre a alguien. La **entrega falsa** detiene un instante a los apoyadores y abre hueco a su espalda.']},
{t:'El reloj',p:['El reloj **sigue** tras una carrera que acaba dentro y se **para** con un pase incompleto o, en los momentos finales, si el jugador sale por la banda. Cada equipo tiene tres tiempos muertos por parte.[^2]',{lista:['**Si ganas:** corre, no salgas del campo y apura los segundos antes de sacar.','**Si pierdes:** pasa hacia las bandas y ahorra los tiempos muertos.','**Al final:** el quarterback puede **arrodillarse** para gastar tiempo sin riesgo.']}]},
{t:'Cuarto intento',p:['Durante décadas casi siempre se pateaba. El análisis de datos mostró que, con pocas yardas por ganar, **jugársela** compensa a menudo, porque conservar el balón vale mucho. Hoy se intenta más que antes. Aun así, el dato es una media: importan el rival, el viento y la línea que tienes.']}],
debate:{probado:['El ataque conoce el momento del saque y la defensa no.','Un pase incompleto detiene el reloj.','Con más defensores presionando quedan menos cubriendo.'],
discutido:[['¿Sirve correr para «preparar» el pase?',['Mucha gente cree que hace falta correr bien para que funcione la entrega falsa. Varios análisis no ven tanta relación: los apoyadores reaccionan igual. Otros insisten en el desgaste físico, más difícil de medir.']],['¿Quién merece el mérito?',['Un buen quarterback mejora a todos. Pero también depende de su línea, sus receptores y quien diseña las jugadas. Separar esas partes sigue siendo un problema abierto en el análisis.']]]},
practica:{t:'Dos minutos',p:['Pierdes por cuatro puntos. Tienes el balón en tu yarda 30, quedan 1:50 y te queda un tiempo muerto.'],preguntas:[
['¿Te vale un gol de campo?',['No. Son tres puntos y pierdes por cuatro. Necesitas un **touchdown**, así que hay que recorrer 70 yardas.']],
['¿Qué tipo de jugadas eliges?',['Pases de 10 a 15 yardas **cerca de la banda**, para salir y parar el reloj. Guardaría el tiempo muerto para cuando alguien caiga dentro.','Tener dos jugadas ya decididas evita perder veinte segundos hablando.']]]},
ejercicios:[
{p:'Hay que recorrer 70 yardas en 110 segundos. Si cada jugada gasta 11 segundos, ¿cuántas caben?',r:10,u:'jugadas',tol:.01,pista:'Divide.',sol:'110 / 11 = **10 jugadas**. Hacen falta 7 yardas de media.'},
{p:'Un equipo que gana gasta 40 segundos por jugada arrodillándose tres veces. ¿Cuántos segundos consume?',r:120,u:'s',tol:.01,pista:'Multiplica.',sol:'3 × 40 = **120 segundos**, si el rival no puede pararlo.'},
{p:'Jugártela en cuarto intento sale bien el 60 % de las veces. Si aciertas esperas 4 puntos y, si fallas, el rival gana 1,5. ¿Qué saldo medio tiene?',r:1.8,u:'puntos',tol:.01,pista:'0,6 × 4 − 0,4 × 1,5.',sol:'2,4 − 0,6 = **1,8 puntos** a favor.'}],
abierta:{p:'Cuarto intento y dos yardas en el centro del campo. Vas ganando por tres y quedan cuatro minutos. ¿Despejas o te la juegas?',
rubrica:['Calculo qué pasa si sale bien y si sale mal.','Uso el tiempo restante.','Valoro a mi equipo y al rival.','Decido sin esconderme.'],
modelo:'Me la jugaría, con una condición: que mi línea esté dominando. Si lo consigo, el rival tendrá que gastar sus tiempos muertos y puede que no vuelva a tocar el balón. Si fallo, ellos empiezan en el centro del campo con cuatro minutos. Con 20 o 25 yardas ya pueden empatar con una patada, así que el riesgo es serio. Si despejo, empezarían quizá en su yarda 15 y tendrían que recorrer más del doble. Entonces, ¿por qué me la juego? Porque dos yardas se consiguen más de la mitad de las veces, y porque cuatro minutos son suficientes para recorrer el campo entero de todas formas. Prefiero tener el balón yo. Elegiría una jugada con dos salidas: el quarterback puede correr o soltarla corta. Si mi corredor principal está lesionado o llevamos tres intentos sin mover a nadie, cambio de idea y despejo. Decidir bien no garantiza que salga bien, y eso también hay que explicárselo al equipo.'},
resumen:['El ataque conoce el momento del saque.','El shotgun da tiempo para pasar.','La defensa puede ser individual, en zona o mixta.','El blitz presiona a cambio de dejar espacio.','Un pase incompleto para el reloj.','En cuarto y corto, jugársela compensa más de lo que se creía.'],
vocabulario:[['Shotgun','Formación con el quarterback separado del centro.'],['Blitz','Envío de defensores extra a presionar.'],['Ruta','Camino que recorre un receptor.'],['Nickel','Defensa con cinco jugadores en la cobertura.'],['Entrega falsa','Engaño en que se simula dar el balón al corredor.'],['Arrodillarse','Acabar la jugada a propósito para gastar tiempo.']],
test:[
['¿Qué ventaja tiene el ataque antes del saque?',['Juega con uno más','Sabe cuándo empieza la jugada','Puede moverse sin límites'],1,'La defensa solo reacciona.'],
['Vas ganando y queda un minuto. ¿Qué evitas?',['Un pase incompleto','Correr por el centro','Arrodillarte'],0,'Detendría el reloj.'],
['¿Qué arriesga una defensa con el blitz?',['Una falta segura','Perder un tiempo muerto','Dejar menos gente en cobertura'],2,'Puede quedar un receptor libre.'],
['¿Cuántos defensas atrás tiene una nickel?',['Cuatro','Cinco','Siete'],1,'Se usa contra tres receptores.'],
['¿Para qué sirve la entrega falsa?',['Para retener a los apoyadores','Para parar el reloj','Para ganar un intento'],0,'Se abre un hueco detrás.'],
['Pierdes por cuatro y quedan segundos. ¿Qué necesitas?',['Un gol de campo','Un safety','Un touchdown'],2,'Tres puntos no bastan.']],
fuentes:[
['Wikipedia. Fútbol americano','https://en.wikipedia.org/wiki/American_football'],
['Wikipedia. Reglas del fútbol americano','https://en.wikipedia.org/wiki/American_football_rules'],
['Wikipedia. Estrategia en el fútbol americano','https://en.wikipedia.org/wiki/American_football_strategy']]})

ampliar('02.12',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué es la defensa quien tiene el balón en béisbol?',
clave:'En béisbol y sófbol la defensa lanza y el ataque espera con un bate. No hay reloj: el partido avanza por **eliminaciones**. Cada equipo batea hasta que le eliminan a tres, y así una entrada tras otra. Mientras quede una eliminación, se puede remontar.',
objetivos:['Seguir la cuenta de bolas, strikes y eliminados.','Explicar cómo se anota una carrera.','Comparar béisbol y sófbol.','Conocer la historia de su segregación racial.'],
requiere:[],abre:[],
origen:[
'Viene de juegos ingleses de bate y pelota. La primera mención conocida es de **1744**, en un libro británico. En Nueva York, el club **Knickerbocker** escribió en **1845** unas reglas muy influyentes.[^1] La historia de que lo inventó Abner Doubleday en un pueblo es un mito.',
'La Liga Nacional nació en 1876 y la Americana, en 1901. Durante décadas las grandes ligas **no admitieron a jugadores negros**, que crearon sus propias ligas. **Jackie Robinson** rompió esa barrera en **1947** con los Brooklyn Dodgers.[^1]',
'El **sófbol** nació en Chicago en **1887**, a cubierto, el Día de Acción de Gracias.[^2] Creció como deporte propio, sobre todo femenino. El béisbol se extendió por el Caribe, Venezuela, Japón y Corea.'],
hitos:[[1845,'El club Knickerbocker escribe sus reglas.'],[1876,'Se funda la Liga Nacional.'],[1887,'Primer partido de sófbol, en Chicago.'],[1947,'Jackie Robinson debuta en las grandes ligas.'],[1992,'El béisbol entra oficialmente en los Juegos.'],[1996,'Entra el sófbol femenino.'],[2006,'Primer Clásico Mundial.'],[2028,'Los dos vuelven a los Juegos, en Los Ángeles.']],
reglas:[
{t:'Entradas y eliminados',p:['Hay **nueve jugadores** por equipo y **nueve entradas** en béisbol; en sófbol suelen ser **siete**.[^1][^2] En cada entrada batean los dos equipos. **Tres eliminados** y se cambia. Si hay empate, se juegan entradas extra.']},
{t:'El duelo con el lanzador',p:[{lista:['**Strike:** el bateador falla el golpe, o la pelota pasa por la zona buena y no la intenta golpear.','**Bola:** lanzamiento malo que el bateador deja pasar.','**Tres strikes:** eliminado.','**Cuatro bolas:** va gratis a la primera base.']},'Si la envía fuera de las líneas, es un **foul**, que cuenta como strike, salvo que ya tenga dos. La cuenta se dice «dos y uno»: dos bolas y un strike.']},
{t:'Correr las bases',p:['Hay cuatro, formando un cuadrado inclinado. Se anota una **carrera** al recorrerlas todas y tocar el *home*. Si la pelota sale del campo por el aire dentro de las líneas, es un ***home run***: anotan quien batea y todos los que estaban en base.']},
{t:'Cómo te eliminan',p:[{lista:['Tres strikes.','Atrapan tu golpe en el aire.','La pelota llega a la base antes que tú y estás obligado a ir.','Te tocan con la pelota fuera de la base.']}]},
{t:'En qué cambia el sófbol',p:[{tabla:{cab:['Aspecto','Béisbol','Sófbol'],filas:[['Lanzamiento','Por encima','Por debajo'],['Distancia','18,44 m','Unos 13 m'],['Entre bases','27,43 m','Unos 18 m'],['Entradas','9','7']],pie:'Sófbol rápido de adultas.'}},'El balón de sófbol es mayor. El lanzamiento es más lento en kilómetros por hora, pero sale de más cerca, así que el tiempo para reaccionar es parecido.']}],
tecnica:[
{t:'Batear',p:['Empieza en las piernas. Se carga el peso atrás, se da un paso corto, gira la cadera y el bate llega al final. La decisión de golpear se toma en unas **dos décimas de segundo**.']},
{t:'Lanzar',p:['El agarre cambia el giro y el giro cambia la trayectoria. La **recta** parece mantenerse arriba. La **curva** cae. El **cambio** se lanza con el mismo gesto y menos velocidad para engañar.']},
{t:'Cuidar el brazo',p:['Lanzar muchas veces cansado lesiona codo y hombro, sobre todo en jóvenes. Las ligas infantiles limitan lanzamientos y obligan a descansar. El dolor del codo en un niño no se entrena: se para y se consulta.']}],
tactica:[
{t:'Llegar a base',p:['Durante mucho tiempo se admiraba solo a quien bateaba. El análisis de datos demostró que **no ser eliminado** vale oro, aunque sea recibiendo cuatro bolas malas. Se cuenta en [[14.01]].']},
{t:'Doble eliminación',p:['Con un corredor en primera, un golpe por el suelo puede eliminar a dos en pocos segundos. La defensa busca lanzamientos **bajos** para que el bateador golpee hacia abajo.']},
{t:'Cambiar de lanzador',p:['Uno empieza y otros relevan. El entrenador mira cansancio, si el bateador es zurdo o diestro y el marcador. En las grandes ligas, quien sale ya no puede volver.']}],
competiciones:[
{n:'Grandes Ligas y Serie Mundial',q:'30 equipos de Estados Unidos y Canadá.',c:'Cada temporada'},
{n:'Clásico Mundial',q:'Selecciones con figuras profesionales. Nació en 2006.[^1]',c:'Cada tres o cuatro años'},
{n:'Mundial femenino de sófbol',q:'Selecciones. Es el gran torneo entre Juegos.[^3]',c:'Ciclo de varios años'},
{n:'Ligas de Japón, Corea y el Caribe',q:'Profesionales, con enorme afición.',c:'Cada temporada'}],
cifras:[
{n:'Entradas',v:'9 y 7',d:'Béisbol y sófbol.',f:2},
{n:'Lanzador a bateador',v:'18,44 m',d:'Fijada en 1893.',f:1},
{n:'Eliminados por turno',v:'3',d:'Después se cambia.',f:1},
{n:'Bases del sófbol',v:'18 m',d:'De una a otra, aproximadamente.',f:2}],
vigentes:[
{n:'Campeón de la Serie Mundial',v:'Milwaukee Brewers',d:'2026. Ganó a los Tampa Bay Rays en cinco partidos. Primer título.',f:4,revisada:'2026-12-31'},
{n:'Clásico Mundial',v:'Venezuela',d:'2026. Ganó 3-2 a Estados Unidos. Primer título.',f:5,revisada:'2026-12-31'},
{n:'Campeona del mundo de sófbol',v:'Japón',d:'2024. También ganó el oro olímpico en Tokio.',f:3,revisada:'2026-12-31'}],
practica:{t:'Bases llenas',p:['Novena entrada. Pierdes por una. Tienes bases llenas y un eliminado. La cuenta es de tres bolas y un strike.'],preguntas:[
['¿Golpeas el siguiente lanzamiento?',['Solo si es claramente bueno. Si es **bola**, caminas y entra la carrera del empate sin arriesgar.']],
['¿Qué es lo peor que puede pasar?',['Un golpe flojo por el suelo que acabe en **doble eliminación** y termine el partido. Mejor buscar una pelota alta: aunque la atrapen lejos, la corredora de tercera puede salir y anotar.']]]},
ejercicios:[
{p:'Una bateadora consigue 27 golpes buenos en 90 turnos oficiales. ¿Cuál es su promedio?',r:.3,u:'de promedio',tol:.001,pista:'Divide.',sol:'27 / 90 = **0,300**. Es muy bueno.'},
{p:'Una recta a 150 km/h recorre 17 metros. ¿Cuántos segundos tarda?',r:.41,u:'s',tol:.01,pista:'150 / 3,6 = 41,7 m/s.',sol:'17 / 41,7 = **0,41 segundos**.'},
{p:'En sófbol, una bola a 105 km/h recorre 11,5 metros. ¿Cuántos segundos tarda?',r:.39,u:'s',tol:.01,pista:'105 / 3,6 = 29,2 m/s.',sol:'11,5 / 29,2 = **0,39 segundos**: parecido al béisbol.'}],
abierta:{p:'¿Es aburrido un deporte sin reloj? Defiende el béisbol ante alguien acostumbrado al fútbol.',
rubrica:['Admito que tiene pausas.','Explico qué pasa en ellas.','Uso el argumento de la remontada.','Recomiendo una forma de mirarlo.'],
modelo:'Tiene muchas pausas, es verdad, y si esperas que pase algo cada segundo te vas a desesperar. Pero esas pausas están llenas de preguntas. ¿Qué va a lanzar ahora, si con la anterior casi le engaña? ¿Va a intentar robar la base el que está en primera? El público que entiende está jugando también. Y luego está lo del reloj. En fútbol, si ganas por dos a falta de cinco minutos, puedes esconder el balón en el córner. Aquí no existe esa trampa. Aunque ganes por seis, tienes que conseguir las tres últimas eliminaciones lanzando buenas pelotas, porque si lanzas malas regalas las bases. Siempre queda una oportunidad real. Mi consejo es que no mires el campo entero. Elige un duelo, el lanzador contra una bateadora, y sigue la cuenta: tres bolas y dos strikes, todo depende de la próxima. Con unas palomitas y alguien que te explique dos cosas, a la cuarta entrada ya estarás discutiendo con el árbitro.'},
resumen:['Se batea hasta sumar tres eliminados.','Tres strikes eliminan y cuatro bolas dan la base.','Una carrera exige recorrer las cuatro bases.','En sófbol se lanza por debajo y desde más cerca.','No hay reloj, así que siempre se puede remontar.','Jackie Robinson rompió la barrera racial en 1947.'],
vocabulario:[['Strike','Lanzamiento bueno que el bateador no aprovecha.'],['Home run','Golpe que saca la pelota del campo y permite anotar.'],['Foul','Golpe que sale fuera de las líneas.'],['Receptor','Defensor agachado detrás del bateador.'],['Relevista','Lanzador que entra durante el partido.'],['Entrada','Turno de bateo de los dos equipos.']],
test:[
['¿Qué pasa con cuatro bolas malas?',['El bateador queda eliminado','El bateador va a la primera base','Se repite el turno'],1,'Avanza gratis.'],
['¿Cómo se lanza en sófbol?',['Por debajo','Por encima','Como se quiera'],0,'Con un giro completo del brazo en el rápido.'],
['¿Cuántas entradas tiene un partido de béisbol?',['Siete','Cuatro','Nueve'],2,'Siete son las del sófbol.'],
['Atrapan tu golpe en el aire. ¿Qué ocurre?',['Vuelves a batear','Quedas eliminado','Avanzas una base'],1,'Es una de las formas más comunes.'],
['¿Por qué puede reaccionar igual de mal una bateadora de sófbol?',['Porque la lanzadora está más cerca','Porque la pelota pesa menos','Porque el campo es mayor'],0,'La distancia compensa la menor velocidad.'],
['¿Qué cambió en 1947?',['Nació el sófbol','Se fundó la Liga Nacional','Un jugador negro volvió a las grandes ligas'],2,'Fue Jackie Robinson.']],
fuentes:[
['Wikipedia. Béisbol','https://en.wikipedia.org/wiki/Baseball'],
['Wikipedia. Sófbol','https://en.wikipedia.org/wiki/Softball'],
['WBSC (2024). Japón une el título mundial y el olímpico','https://wbsc.org/en/news/wbsc-womens-softball-world-cup-finals-japan-hold-world-champion-and-olympic-titles-together-for-first-time'],
['MLB (2026). Milwaukee gana su primera Serie Mundial','https://www.mlb.com/brewers/news/brewers-beat-rays-game-5-win-2026-world-series'],
['NPR (2026). Venezuela gana el Clásico Mundial','https://www.npr.org/2026/03/18/g-s1-114247/venezuela-beats-u-s-3-2-wins-first-world-baseball-classic-title']]})

ampliar('02.13',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo puede un equipo ir ganando sin saber todavía cuántas carreras hará el otro?',
clave:'En críquet un equipo batea y **acumula carreras** mientras el otro lanza e intenta **eliminar** a sus bateadores. Después se cambian. El bateador defiende tres palos, los *stumps*, y puede quedarse horas si no falla. Entender carreras, *wickets* y *overs* es entender el marcador.',
objetivos:['Leer un marcador de críquet.','Explicar cómo se suman carreras.','Nombrar las eliminaciones más frecuentes.','Distinguir a lanzadores rápidos y de efecto.'],
requiere:[],abre:['02.14'],
origen:[
'Nació en el sudeste de Inglaterra, seguramente como juego de niños. La primera referencia segura es de finales del siglo XVI: un testigo contó en un juicio que lo jugaba en la escuela hacia **1550**.[^1]',
'El código de reglas más antiguo que se conoce es de **1744**. En 1787 se fundó en Londres el **MCC**, el club que sigue cuidando las reglas.[^1]',
'El Imperio británico lo llevó a la India, Australia, el Caribe y África del Sur. Aun así, el primer partido internacional, en **1844**, fue entre Estados Unidos y Canadá. El primer **test** se jugó en Melbourne en 1877, entre Australia e Inglaterra.[^1]'],
hitos:[[1744,'Código de reglas más antiguo conocido.'],[1787,'Se funda el Marylebone Cricket Club.'],[1844,'Estados Unidos y Canadá juegan el primer partido internacional.'],[1877,'Primer test, en Melbourne.'],[1973,'Primer Mundial femenino.'],[1975,'Primer Mundial masculino.'],[2003,'Se estrena el formato T20.']],
reglas:[
{t:'El campo',p:['Juegan **once contra once** en un campo ovalado, sin medida única. En el centro hay una franja de 20 metros con un **wicket** en cada extremo: tres palos y dos piezas pequeñas encima.[^1]','Siempre hay **dos bateadores** en el campo, uno en cada lado, y los once del equipo que lanza.']},
{t:'Hacer carreras',p:[{lista:['Los dos bateadores se cruzan corriendo: **1** cada vez.','El balón llega al borde tras botar: **4**.','Lo cruza por el aire: **6**.','Lanzamientos demasiado abiertos o ilegales: carreras extra.']},'No es obligatorio correr. Si el golpe es malo, se quedan en su sitio.']},
{t:'Eliminar',p:[{lista:['***Bowled*:** el balón derriba los palos.','***Caught*:** alguien atrapa el golpe antes de que bote.','***Leg before wicket*:** la pierna para un balón que iba a los palos.','***Run out*:** derriban los palos mientras corren.','***Stumped*:** el receptor los derriba con el bateador fuera de su zona.']},'Son las cinco más comunes.[^1] Quien queda eliminado sale y entra otro. Cuando caen **diez**, se acaba la entrada, porque el último no tiene pareja.']},
{t:'Overs',p:['El lanzador hace **seis lanzamientos**: un *over*. Después lanza otra persona desde el lado contrario.[^1] En los formatos cortos hay un número máximo de overs. Se explica en [[02.14]].']}],
tecnica:[
{t:'Lanzar',p:['El brazo debe ir **extendido**: no se puede lanzar doblando y estirando el codo como en béisbol. Normalmente la bola **bota** antes de llegar.','Los **rápidos** toman carrera y buscan velocidad y rebote. Los de **efecto** lanzan más despacio y hacen girar la bola para que cambie de dirección al botar.']},
{t:'Batear',p:['El bateador decide en menos de medio segundo entre defender, dejar pasar o golpear. Puede enviar la bola en **cualquier dirección**, también hacia atrás. Usa casco, guantes y espinilleras.']}],
tactica:[
{t:'Leer el marcador',p:['«184/5» significa 184 carreras con cinco eliminados. No es bueno ni malo por sí solo: depende de los overs que falten y de quién quede por batear. En Australia se escribe al revés: 5/184.']},
{t:'Colocar la defensa',p:['Con pocos jugadores para un campo enorme, el capitán elige dónde deja huecos. Cerca del bateador, para cazar errores; lejos, para evitar cuatros. Cada lanzador pide una colocación distinta.']}],
competiciones:[
{n:'Mundial de un día',q:'Selecciones, a 50 overs.[^2]',c:'Cada cuatro años'},
{n:'Mundial T20',q:'Selecciones, a 20 overs.',c:'Cada dos años'},
{n:'The Ashes',q:'Serie de tests entre Inglaterra y Australia.',c:'Cada dos años, más o menos'},
{n:'Liga Premier de la India',q:'Clubes, en formato T20. Es la liga más rica.',c:'Cada primavera'}],
cifras:[
{n:'Distancia entre los wickets',v:'20,12 m',d:'Son 22 yardas.',f:1},
{n:'Jugadores',v:'11 por equipo',d:'Solo dos batean a la vez.',f:1},
{n:'Un over',v:'6 bolas',d:'Lanzadas por la misma persona.',f:1},
{n:'Eliminados por entrada',v:'10',d:'El undécimo se queda sin pareja.',f:1}],
vigentes:[
{n:'Mundial T20 masculino',v:'India',d:'2026. Ganó la final a Nueva Zelanda por 96 carreras.',f:3,revisada:'2026-12-31'},
{n:'Mundial T20 femenino',v:'Australia',d:'2026. Ganó la final a Inglaterra. Séptimo título.',f:4,revisada:'2026-12-31'}],
practica:{t:'Persecución',p:['El Norte, inventado, hizo 160 carreras en 20 overs. El Sur lleva 100/3 tras 14 overs.'],preguntas:[
['¿Cuántas necesita por over?',['Para ganar hacen falta 161. Le quedan 61 carreras en 6 overs: unas **10,2 por over**.']],
['¿Va ganando el Norte?',['El ritmo pedido es alto, porque hasta ahora el Sur hacía 7,1 por over. Pero le quedan **siete eliminaciones**, así que puede arriesgar. Diría que está algo peor, no perdido.']]]},
ejercicios:[
{p:'Una bateadora hace 5 cuatros, 2 seises y 11 carreras corriendo. ¿Cuántas suma?',r:43,u:'carreras',tol:.01,pista:'20 + 12 + 11.',sol:'**43 carreras**.'},
{p:'Un equipo hace 138 carreras en 20 overs. ¿Cuál es su media por over?',r:6.9,u:'por over',tol:.01,pista:'Divide.',sol:'138 / 20 = **6,9 carreras por over**.'},
{p:'Una bola a 140 km/h recorre 18 metros hasta el bateador. ¿Cuántos segundos tarda?',r:.46,u:'s',tol:.01,pista:'Pasa a metros por segundo: 140 / 3,6 = 38,9.',sol:'18 / 38,9 = **0,46 segundos**. En realidad algo más, porque el bote la frena.'}],
abierta:{p:'Explica el críquet a alguien que solo conoce el béisbol. ¿En qué se parecen y en qué engañan las semejanzas?',
rubrica:['Señalo dos semejanzas.','Señalo tres diferencias reales.','Explico el valor de no ser eliminado.','Uso un ejemplo concreto.'],
modelo:'Se parecen en lo básico: una persona lanza, otra golpea con un bate, y se corre para anotar. También hay entradas y atrapar la bola en el aire elimina. A partir de ahí conviene olvidar el béisbol. No hay zona de strike ni un límite de fallos: puedes fallar veinte veces y seguir, mientras la bola no toque los palos. No estás obligado a correr cuando golpeas. Y puedes mandar la bola hacia atrás, porque el campo es un óvalo y tú estás en el medio. La gran diferencia es el valor de seguir vivo. Un bateador de béisbol tiene cuatro o cinco turnos por partido. En críquet, si te eliminan, se acabó para ti en esa entrada. Por eso alguien puede pasar una hora defendiendo y hacer un gran trabajo. Imagina a una jugadora que hace 100 carreras ella sola en una tarde. En béisbol sería absurdo, y aquí es una gran actuación que se celebra levantando el bate.'},
resumen:['Un equipo batea y el otro intenta eliminar.','Se puntúa corriendo o llegando al borde: cuatro o seis.','Diez eliminaciones cierran la entrada.','Un over son seis lanzamientos.','El brazo del lanzador va extendido.','El marcador muestra carreras y eliminados.'],
vocabulario:[['Wicket','Los tres palos y, por extensión, cada eliminación.'],['Over','Seis lanzamientos seguidos.'],['Bail','Pieza pequeña apoyada sobre los palos.'],['Entrada','Turno de bateo de un equipo.'],['Lanzador de efecto','El que hace girar la bola para que cambie al botar.'],['Test','Partido internacional de hasta cinco días.']],
test:[
['¿Qué significa 210/4?',['Han ganado 210 a 4','Llevan 210 carreras y 4 eliminados','Quedan 4 overs'],1,'Primero carreras, después eliminados.'],
['La bola cruza el borde sin botar. ¿Cuántas carreras son?',['Seis','Cuatro','Una'],0,'Si bota antes, son cuatro.'],
['¿Está obligado a correr quien golpea?',['Sí, siempre','Solo en los formatos cortos','No'],2,'Decide con su pareja.'],
['¿Dónde se jugó el primer test?',['En Londres','En Melbourne','En Bombay'],1,'Australia e Inglaterra, en 1877.'],
['¿Cuándo se acaba una entrada por eliminaciones?',['Con diez','Con tres','Con once'],0,'El último bateador se queda sin pareja.'],
['¿Cómo debe ir el brazo del lanzador?',['Por debajo de la cintura','Como quiera','Extendido, sin estirar el codo al soltar'],2,'Si no, el lanzamiento es ilegal.']],
fuentes:[
['Wikipedia. Críquet','https://en.wikipedia.org/wiki/Cricket'],
['Wikipedia. Mundial de críquet','https://en.wikipedia.org/wiki/Cricket_World_Cup'],
['Sky Sports (2026). India gana el Mundial T20','https://www.skysports.com/cricket/news/12344/13502048/mens-t20-world-cup-2026-fixtures-england-india-pakistan-australia-scotland-ireland-west-indies-and-more'],
['ICC (2026). Australia, campeona del Mundial T20 femenino','https://icc-cricket.com/tournaments/womens-t20-worldcup-2026/news/england-australia-final-womens-t20-world-cup-2026']]})

ampliar('02.14',{
tipo:'tema',minutos:40,
pregunta:'¿Cómo puede el mismo deporte durar tres horas o cinco días?',
clave:'Las reglas básicas son iguales. Cambia **qué se acaba primero**. En el test sobran bolas y faltan bateadores, así que no perder eliminaciones es oro. En el T20 faltan bolas, así que conviene arriesgar. Cada formato premia una habilidad distinta.',
objetivos:['Comparar los tres formatos.','Explicar cómo cambia el riesgo.','Calcular el ritmo necesario en una persecución.','Entender por qué existe el empate en los tests.'],
requiere:['02.13'],abre:[],
desarrollo:[
{t:'Tres maneras de jugar',p:[{tabla:{cab:['Formato','Entradas','Duración'],filas:[['Test','Dos por equipo','Hasta 5 días'],['Un día','Una, de 50 overs','Unas 8 horas'],['T20','Una, de 20 overs','Unas 3 horas']],pie:'Un over son seis lanzamientos.'}},'También hay formatos aún más cortos, de cien bolas o de diez overs por equipo.[^1]']},
{t:'El test: resistir',p:['Cada equipo batea **dos veces** y no hay límite de overs por entrada. Para ganar no basta con hacer más carreras: hay que **eliminar dos veces a los diez rivales**. Si se acaban los cinco días antes, es un **empate**, aunque uno lleve mucha ventaja.','Por eso un capitán puede **cerrar su entrada** antes de tiempo. Renuncia a carreras para tener horas con las que eliminar al rival.','El campo también juega. Con los días la franja se seca y se agrieta. La bola bota de forma irregular y los lanzadores de efecto se vuelven peligrosos.']},
{t:'Un día: administrar',p:['Cada equipo tiene **300 bolas**. Los primeros Mundiales masculinos fueron a 60 overs; desde 1987 son a 50.[^2] La entrada suele tener tres fases: aprovechar el inicio, construir en el medio y acelerar al final.','Hay periodos en que se limita cuántos defensores pueden estar lejos. Eso invita a golpear por el aire.']},
{t:'T20: arriesgar',p:['Nació en Inglaterra en **2003** para llenar los campos después del trabajo. Con **120 bolas** y diez eliminaciones disponibles, perder una duele menos. Un bateador que hace 30 en 15 bolas y cae ha ayudado mucho.','Los lanzadores responden con variaciones de velocidad y bolas a los pies. Una **bola sin carrera** vale casi como un pequeño triunfo.']},
{t:'El mismo golpe, distinto valor',p:['Imagina un golpe que da seis carreras cuatro de cada diez veces, y elimina una de cada diez. En T20 casi siempre compensa. En un test, repetirlo hunde a tu equipo en una hora.','Por eso hay jugadores especialistas. Quienes brillan en los tres formatos son raros.']},
{t:'¿Y si llueve?',p:['En los formatos limitados se recorta el número de overs y se calcula un nuevo objetivo con un método estadístico, el **DLS**. Tiene en cuenta los overs que quedan y las eliminaciones disponibles. Son los dos recursos de un equipo.']},
{t:'Dinero y calendario',p:['Las ligas de T20, con la de la India a la cabeza, pagan muy bien por pocas semanas. Eso ha cambiado las carreras de los jugadores y aprieta el calendario. El T20 es además el formato elegido para **volver a los Juegos en 2028**.']}],
debate:{probado:['En el test hay que eliminar al rival dos veces para ganar.','En los formatos cortos el riesgo compensa más.','El Mundial masculino pasó de 60 a 50 overs en 1987.'],
discutido:[['¿Está en peligro el test?',['Las grandes series entre Australia, India e Inglaterra llenan estadios. En otros países cuesta dinero organizarlo y las figuras prefieren las ligas cortas. Se ha creado un campeonato mundial de tests para darle sentido, pero el reparto de ingresos sigue siendo muy desigual.']],['¿Aprenden peor los jóvenes con el T20?',['Algunos entrenadores dicen que se pierde la paciencia. Otros responden que se han inventado golpes nuevos y que los tests actuales son más rápidos y atractivos.']]]},
vigentes:[
{n:'Campeona del mundo de un día masculina',v:'Australia',d:'2023. Sexto título. El próximo Mundial es en 2027.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo T20 masculina',v:'India',d:'2026. Ganó a Nueva Zelanda en la final.',f:3,revisada:'2026-12-31'}],
practica:{t:'¿Cerrar la entrada?',p:['Es el cuarto día de un test. Tu equipo lleva 340 carreras de ventaja y quedan 110 overs. La franja empieza a romperse.'],preguntas:[
['¿Cierras?',['Yo sí. El rival necesitaría 341 carreras en 110 overs, unas 3,1 por over, en un campo cada vez peor. Tengo tiempo para eliminar a los diez.']],
['¿Qué riesgo asumes?',['Que alguien haga una entrada memorable y pierda. Pero si sigo bateando un día más, casi aseguro el empate. En test, **el tiempo es un recurso** igual que las carreras.']]]},
ejercicios:[
{p:'Necesitas 84 carreras en 8 overs. ¿Cuántas por over?',r:10.5,u:'por over',tol:.01,pista:'Divide.',sol:'84 / 8 = **10,5 carreras por over**.'},
{p:'Un bateador hace 48 carreras en 30 bolas. ¿Cuántas haría en 100 a ese ritmo?',r:160,u:'carreras',tol:.1,pista:'Divide entre 30 y multiplica por 100.',sol:'48 / 30 × 100 = **160**. Ese dato se llama ritmo de anotación.'},
{p:'Un equipo tiene 50 overs y diez eliminaciones. ¿Cuántas bolas hay de media por cada eliminación?',r:30,u:'bolas',tol:.01,pista:'300 bolas.',sol:'300 / 10 = **30 bolas**. En T20 son 12.'}],
abierta:{p:'Un amigo dice que un deporte que dura cinco días y puede acabar en empate no tiene sentido. Respóndele.',
rubrica:['Reconozco lo que tiene de razón.','Explico qué hace interesante el tiempo largo.','Doy un ejemplo de empate emocionante.','Sugiero cómo empezar.'],
modelo:'Tienes razón en que nadie puede sentarse cinco días seguidos a mirar. Pero casi nadie lo hace: se sigue como una serie, a ratos, con la radio puesta o mirando el marcador. Lo que engancha es que la situación cambia despacio y de verdad. Un equipo puede hundirse el martes y salvarse el jueves. Cambian el suelo, el cansancio y hasta las nubes, y con todo eso hay que decidir. El empate, además, no siempre es aburrido. Imagina que quedan diez minutos, faltan una eliminación y dos bateadores malísimos que solo tienen que resistir. Hay nueve jugadores rodeándolos y todo el estadio en pie. No meten ni una carrera y sin embargo es de lo más tenso que he visto. Si quieres probar, no empieces por ahí. Ve primero una final de T20, que en tres horas se entiende. Y cuando sepas por qué se arriesga tanto, mira la última tarde de un test igualado. Verás lo mismo al revés.'},
resumen:['Un test tiene dos entradas por equipo y hasta cinco días.','Para ganarlo hay que eliminar dos veces al rival.','El partido de un día es a 50 overs.','El T20 tiene 120 bolas por equipo y premia el riesgo.','Overs y eliminaciones son los dos recursos.','La lluvia obliga a recalcular el objetivo.'],
vocabulario:[['Test','Partido entre selecciones de hasta cinco días.'],['T20','Formato de veinte overs por equipo.'],['Declarar','Cerrar la propia entrada antes de tiempo.'],['Persecución','Batear en segundo lugar con un objetivo conocido.'],['Ritmo de anotación','Carreras por cada cien bolas.'],['DLS','Método para recalcular el objetivo si llueve.']],
test:[
['¿Qué hace falta para ganar un test?',['Ir por delante al quinto día','Eliminar dos veces al rival','Hacer 500 carreras'],1,'Si no da tiempo, es empate.'],
['¿Por qué se arriesga más en T20?',['Porque hay pocas bolas para diez eliminaciones','Porque el campo es menor','Porque la bola es blanda'],0,'Perder a un bateador cuesta menos.'],
['¿Cuántas bolas tiene un equipo en un partido de un día?',['120','600','300'],2,'Son 50 overs de seis.'],
['¿Para qué cierra su entrada un capitán?',['Para descansar','Para tener tiempo de eliminar al rival','Porque va perdiendo'],1,'Cambia carreras por horas.'],
['¿Qué ocurre con la franja en un test?',['Se desgasta y ayuda a la bola con efecto','Se cambia cada día','Se vuelve más rápida cada hora'],0,'Los botes son menos previsibles.'],
['¿Qué recursos mira el método DLS?',['Público y viento','Faltas y tarjetas','Overs restantes y eliminaciones disponibles'],2,'Con ellos calcula un objetivo justo.']],
fuentes:[
['Wikipedia. Críquet','https://en.wikipedia.org/wiki/Cricket'],
['Wikipedia. Mundial de críquet','https://en.wikipedia.org/wiki/Cricket_World_Cup'],
['Sky Sports (2026). India gana el Mundial T20','https://www.skysports.com/cricket/news/12344/13502048/mens-t20-world-cup-2026-fixtures-england-india-pakistan-australia-scotland-ireland-west-indies-and-more']]})

ampliar('02.15',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se lanza con fuerza sin apoyar los pies?',
clave:'En waterpolo no se puede tocar el fondo ni, salvo el portero, coger el balón con las dos manos. La fuerza sale de las **piernas en batidora**, que levantan el cuerpo. El equipo que ataca busca una **exclusión**: 18 segundos con uno más deciden muchos partidos.',
objetivos:['Explicar las reglas de tiempo, faltas y exclusiones.','Describir la batidora y el lanzamiento.','Entender el papel de la boya y su defensor.','Preparar un ataque en superioridad.'],
requiere:['08.13'],abre:[],
origen:[
'Surgió en **Gran Bretaña** a mediados del siglo XIX, en exhibiciones de natación. Al principio se parecía a un rugby en el agua, con luchas para sumergir al rival. Al escocés **William Wilson** se le atribuye haber ordenado las reglas en la década de 1870.[^1]',
'Fue uno de los primeros deportes de equipo de los Juegos, en **1900**. Hungría es el país con más oros masculinos: **nueve**.[^2]',
'Las mujeres jugaban desde hacía décadas, pero no entraron en los Juegos hasta **Sídney 2000**, después de las protestas de las australianas, que ganaron aquel oro.[^1] España fue campeona olímpica masculina en 1996 y femenina en 2024.'],
hitos:[[1900,'Entra en los Juegos, en París.'],[1986,'Primer torneo femenino en unos Mundiales.'],[1996,'España gana el oro masculino en Atlanta.'],[2000,'Primer torneo olímpico femenino, en Sídney.'],[2013,'España gana su primer Mundial femenino.'],[2024,'España gana el oro femenino en París.'],[2025,'El campo masculino pasa a 25 metros.']],
reglas:[
{t:'Campo, equipos y tiempo',p:['Desde 2025 el campo mide **25 × 20 metros para hombres y mujeres**. Antes el masculino era de treinta. El agua tiene al menos 1,80 de profundidad. La portería mide tres metros de ancho y noventa centímetros de alto.[^3][^4]','Juegan **siete por equipo**, uno de ellos portero, y puede haber hasta catorce convocados. Son **cuatro periodos de ocho minutos** a reloj parado.[^4]']},
{t:'Posesión',p:['Hay **28 segundos** para lanzar. Tras un rebote de ataque, un córner o una exclusión, el reloj vuelve a **18**.[^3]']},
{t:'Jugar el balón',p:['Los jugadores de campo solo pueden usar **una mano**. No se puede hundir el balón cuando te atacan. Nadie, salvo el portero cerca de su portería, puede apoyarse en el fondo.']},
{t:'Faltas',p:[{tabla:{cab:['Falta','Ejemplo','Castigo'],filas:[['Ordinaria','Tocar a quien no tiene el balón','Tiro libre'],['Exclusión','Agarrar, hundir o frenar','18 segundos fuera'],['Penalti','Cortar un gol probable','Tiro a 5 metros'],['Brutalidad','Golpear','Roja y 4 minutos con uno menos']]}},'Con **tres faltas personales**, sean exclusiones o penaltis, se deja el partido.[^4]','Si la falta es **fuera de los seis metros**, se puede tirar directamente a portería.[^4]']}],
tecnica:[
{t:'La batidora',p:['Las piernas giran una detrás de otra, hacia dentro, como un batidor de huevos. Las rodillas van abiertas y la espalda, recta. Mantiene el cuerpo alto **sin parar** y deja las manos libres. Es la base de todo.']},
{t:'Lanzar',p:['Primero un impulso fuerte de piernas para sacar el pecho. La mano libre estabiliza en el agua. Gira el tronco y el brazo sale por encima del hombro. Quien lanza sentado en el agua lanza flojo.']},
{t:'Nadar con la cabeza fuera',p:['Se nada crol corto y alto, con el balón entre los brazos, empujado por la ola del cuerpo. Se mira el juego todo el tiempo.']}],
tactica:[
{t:'La boya',p:['Es quien se coloca de espaldas a la portería, a dos o tres metros. Recibe, aguanta y gira o provoca una exclusión. Detrás tiene a su defensor, el **cubreboya**. Ese duelo es el más duro de la piscina.']},
{t:'Seis contra cinco',p:['En superioridad se forma un **4-2**: cuatro cerca de la portería y dos detrás. El balón corre más que los brazos. La defensa levanta las manos y elige qué tiro concede al portero.']},
{t:'Contraataque',p:['Quien defiende arranca a nadar cuando ve que el lanzamiento sale. Un metro de ventaja en la salida se conserva hasta el otro lado. Desde 2025, con el campo más corto, esas carreras son más breves.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'En 2028, doce equipos masculinos y doce femeninos.[^2]',c:'Cada cuatro años'},
{n:'Mundial',q:'Dentro de los campeonatos de deportes acuáticos.',c:'Cada dos años'},
{n:'Campeonato de Europa',q:'Selecciones europeas.',c:'Cada dos años'},
{n:'Liga de Campeones',q:'Clubes europeos.',c:'Cada temporada'},
{n:'División de Honor',q:'Primera categoría española.',c:'Cada temporada'}],
cifras:[
{n:'Campo',v:'25 × 20 m',d:'Igual en ambas categorías desde 2025.',f:3},
{n:'Posesión',v:'28 s',d:'Y 18 en las segundas.',f:3},
{n:'Exclusión',v:'18 s',d:'Antes eran veinte.',f:3},
{n:'Portería',v:'3 × 0,9 m',d:'Medida sobre el agua.',f:4},
{n:'Balón',v:'400 a 450 g',d:'El masculino es algo mayor.',f:4}],
vigentes:[
{n:'Campeones del mundo masculinos',v:'España',d:'2025, en Singapur. Ganó la final a Hungría.',f:5,revisada:'2026-12-31'},
{n:'Campeonas del mundo',v:'Grecia',d:'2025, en Singapur.',f:5,revisada:'2026-12-31'},
{n:'Campeones olímpicos',v:'Serbia',d:'París 2024. Ganó 13-11 a Croacia.',f:2,revisada:'2026-12-31'},
{n:'Campeonas olímpicas',v:'España',d:'París 2024. Ganó 11-9 a Australia.',f:2,revisada:'2026-12-31'},
{n:'Campeones de Europa',v:'Serbia',d:'2026, en Belgrado. Ganó 10-7 a Hungría.',f:6,revisada:'2026-12-31'},
{n:'Campeonas de Europa',v:'Países Bajos',d:'2026, en Funchal. Ganó a Hungría en los penaltis.',f:7,revisada:'2026-12-31'}],
practica:{t:'Una exclusión a favor',p:['Empate a 9. Quedan 50 segundos y te conceden una exclusión. Tienes un tiempo muerto.'],preguntas:[
['¿Lo pides?',['Sí. Permite descansar, colocar el 4-2 y elegir a las mejores lanzadoras. La superioridad dura **18 segundos** de juego, así que no se pierde nada.']],
['¿Cuándo lanzas?',['No en el primer pase. Tres o cuatro pases rápidos mueven los brazos de la defensa. Buscaría el tiro cuando falten unos **seis segundos** de superioridad, con opción de rebote.','Si marcas, quedan unos 35 segundos para defender. Hay que hablar también de eso en el tiempo muerto.']]]},
ejercicios:[
{p:'Un equipo tiene 12 superioridades y marca 7. ¿Cuál es su acierto?',r:58.3,u:'%',tol:.1,pista:'Divide 7 entre 12.',sol:'7 / 12 = **58,3 %**.'},
{p:'¿Cuántas posesiones de 28 segundos caben, como mínimo, en 32 minutos?',r:68.6,u:'posesiones',tol:.2,pista:'32 minutos son 1.920 segundos.',sol:'1.920 / 28 = **68,6**, sumando los dos equipos.'},
{p:'Un lanzamiento a 72 km/h desde 6 metros. ¿Cuántos segundos tarda en llegar?',r:.3,u:'s',tol:.01,pista:'72 km/h son 20 m/s.',sol:'6 / 20 = **0,3 segundos**.'}],
abierta:{p:'Un nadador rapidísimo quiere pasarse al waterpolo. ¿Qué trae de ventaja y qué tendrá que aprender desde cero?',
rubrica:['Reconozco su ventaja en carrera.','Explico la batidora y el contacto.','Hablo de decidir en grupo.','Propongo un orden de aprendizaje.'],
modelo:'Trae lo que a muchos les cuesta años: se mueve en el agua como en casa y en un contraataque dejará atrás a casi todos. Pero el partido se juega en vertical la mayor parte del tiempo, y ahí empieza de cero. Yo le tendría el primer mes haciendo batidora: primero con las manos en el agua, luego fuera, luego con un balón. Sus piernas están hechas para empujar hacia atrás, no hacia arriba, y le dolerán las ingles si corremos demasiado. Después trabajaría recibir con una mano y lanzar. Y aprender a nadar mal: con la cabeza alta y brazadas cortas, porque si mete la cara no ve nada. Lo más duro quizá sea el contacto. En su calle nadie le tocaba. Aquí le van a agarrar, a apoyar un codo y a hundir, y tiene que saber qué está permitido y no responder. Por último, decidir con otros seis. Un nadador compite contra un reloj. Un waterpolista mira, engaña y espera. Si le gusta eso, será muy bueno.'},
resumen:['No se toca el fondo y el balón se juega con una mano.','La batidora sostiene todo el juego.','Desde 2025 el campo es de 25 × 20 metros.','Hay 28 segundos de posesión y 18 de exclusión.','La boya busca girar o provocar la exclusión.','España ganó en 2024 el oro olímpico femenino.'],
vocabulario:[['Batidora','Movimiento circular de piernas para mantenerse alto.'],['Boya','Atacante que juega de espaldas a la portería.'],['Cubreboya','Quien defiende a la boya.'],['Exclusión','Falta que deja fuera 18 segundos.'],['Superioridad','Ataque con uno más.'],['Brutalidad','Agresión que supone expulsión y cuatro minutos con uno menos.']],
test:[
['¿Qué movimiento mantiene alto el cuerpo?',['La patada de crol','La batidora','La braza'],1,'Es continua y deja libres las manos.'],
['¿Cuánto dura una exclusión normal?',['18 segundos','Un minuto','Todo el periodo'],0,'O menos, si su equipo recupera el balón.'],
['¿Quién puede usar las dos manos?',['Todos','La boya','El portero'],2,'Dentro de su zona.'],
['¿Cuándo puedes tirar directamente tras una falta?',['Siempre','Si ha sido fuera de los seis metros','Nunca'],1,'Más cerca hay que pasar antes.'],
['¿Desde cuándo hay waterpolo femenino en los Juegos?',['Desde 2000','Desde 1900','Desde 1996'],0,'Se estrenó en Sídney.'],
['¿Cómo se coloca un ataque con uno más?',['En línea, a ocho metros','Todos en el centro','Cuatro cerca y dos detrás'],2,'Es el 4-2.']],
fuentes:[
['Wikipedia. Waterpolo','https://en.wikipedia.org/wiki/Water_polo'],
['Wikipedia. Waterpolo en los Juegos','https://en.wikipedia.org/wiki/Water_polo_at_the_Summer_Olympics'],
['World Aquatics (2025). Resumen de los cambios de reglas de junio de 2025','https://d1s9j44aio5gjs.cloudfront.net/2024/08/World-Aquatics-Water-Polo-rule-changes-June-2025-Summary-of-Changes.pdf'],
['Federación Francesa de Natación (2025). Reglamento de waterpolo','https://www.ffnatation.fr/sites/default/files/2025-09/R%C3%A8glement%20WP%20maj%2025%20septembre%202025.pdf'],
['Wikipedia. Waterpolo en los Mundiales de 2025','https://en.wikipedia.org/wiki/Water_polo_at_the_2025_World_Aquatics_Championships'],
['Wikipedia. Final del Europeo masculino de 2026','https://en.wikipedia.org/wiki/2026_Men%27s_European_Water_Polo_Championship_final'],
['Wikipedia. Europeo femenino de 2026','https://en.wikipedia.org/wiki/2026_Women%27s_European_Water_Polo_Championship']]})

ampliar('02.16',{
tipo:'tema',minutos:45,
pregunta:'¿Qué puede aprender una entrenadora de balonmano viendo waterpolo?',
clave:'Los deportes de equipo se parecen más de lo que muestran sus reglas. Todos plantean las mismas preguntas: **dónde hay espacio, cuánto tiempo queda, quién tiene superioridad y cuánto riesgo permite el marcador**. Si sabes hacerlas, entiendes un deporte nuevo en media hora.',
objetivos:['Clasificar deportes según cómo se disputan el espacio y el balón.','Buscar superioridades en cualquier juego.','Explicar cómo el marcador cambia el riesgo.','Valorar cuánto pesa el azar en cada deporte.'],
requiere:['01.04','02.01'],abre:['14.03'],
desarrollo:[
{t:'Cuatro familias',p:[{tabla:{cab:['Familia','Idea','Ejemplos'],filas:[['Invasión','Entrar en campo rival','Fútbol, baloncesto, balonmano'],['Red','Que no puedan devolverla','Voleibol, vóley playa'],['Bate y campo','Golpear lejos de la defensa','Béisbol, críquet'],['Conquista','Ganar terreno por turnos','Fútbol americano, rugby a trece']]}},'Algunos mezclan. El rugby a quince es invasión y conquista a la vez.']},
{t:'El espacio',p:['Atacar es **ensanchar**; defender es **encoger**. En fútbol lo hacen los extremos, en baloncesto los tiradores y en balonmano los que juegan en las esquinas. La consecuencia es la misma: cuanto más separados están los atacantes, más camino tiene la ayuda.','El reglamento crea espacios valiosos. El área de seis metros, la línea de tres o el fuera de juego obligan a jugar de una forma. Si quieres entender un deporte, busca **qué línea molesta más**.']},
{t:'La superioridad',p:['Casi todas las jugadas buscan lo mismo: **dos contra uno**. A veces basta con fijar a un rival corriendo hacia él. Otras, con mover el balón más rápido que las piernas.',{lista:['En balonmano y waterpolo, por una exclusión.','En baloncesto, con un bloqueo directo.','En rugby, llevando defensores al placaje.','En fútbol, con un tercero que llega libre.']},'Varios deportes han llegado a la misma idea extrema: **quitar al portero** para atacar con uno más. Pasa en fútbol sala, balonmano, hockey sobre hielo y waterpolo.']},
{t:'El tiempo',p:['Hay deportes con **reloj de posesión**: baloncesto, 24 segundos; waterpolo, 28. Otros lo controla el árbitro, como el pasivo del balonmano. En fútbol no hay límite, y por eso quien gana puede esconder el balón.','En béisbol y voleibol **no hay reloj**. Hay que conseguir la última eliminación o el último punto. Ninguna ventaja es definitiva.']},
{t:'El marcador manda',p:['Quien pierde debe aceptar **más riesgo** cuando se acaba el tiempo, porque perder por uno o por tres suele costar lo mismo. Quien gana prefiere que pasen pocas cosas. En baloncesto, el que pierde hace falta a propósito para parar el reloj. En fútbol, sube a sus centrales.','Tener claro **cuándo** cambiar evita decidir con prisa. Muchos equipos lo acuerdan antes.']},
{t:'Cuánto pesa el azar',p:['Un estudio comparó las grandes ligas norteamericanas. En campo neutral, el mejor equipo de la NBA ganaría a uno medio alrededor del **67 %** de las veces; en béisbol, el **56 %**.[^1]',{barras:{partes:['Gana el mejor','Gana el medio'],filas:[['NBA',[67,33]],['NFL',[64,36]],['NHL',[57,43]],['Béisbol',[56,44]]],pie:'Probabilidad mediana en campo neutral, en %.'}},'Influyen dos cosas: cuánta diferencia hay entre equipos y **cuántas ocasiones** tiene cada partido. Con cien posesiones, la suerte se reparte. Con tres goles, no.']},
{t:'Jugar en casa',p:['En ese mismo estudio, entre equipos iguales, el local ganaba el **62 %** en la NBA y el **54 %** en béisbol.[^1] Es la liga estudiada con más diferencia entre equipos y con más ventaja de campo.[^2] Se discute cuánto se debe al público, a los viajes, a la costumbre y a los árbitros.']}],
debate:{probado:['La ventaja de jugar en casa cambia de un deporte a otro.','Más ocasiones por partido reducen el peso del azar.','Quien va perdiendo al final gana poco siendo prudente.'],
discutido:[['¿Se transfiere lo aprendido de un deporte a otro?',['Parece que sí en cosas generales, como leer espacios o anticipar. Mucho menos en gestos concretos: tirar bien a canasta no enseña a rematar de cabeza. Practicar varios deportes de pequeño tiene además ventajas de motivación y de variedad de esfuerzos.']],['¿Es mejor el deporte en que gana siempre el favorito?',['Depende de lo que busques. Más justicia significa menos sorpresa. El público suele querer las dos cosas: que ganen los buenos y que no se sepa quiénes ganarán.']]]},
practica:{t:'Mira un deporte que no conoces',p:['Elige un partido de un deporte que no entiendas. Quita el sonido y mira diez minutos.',{pasos:[['Espacio','¿Dónde se amontonan? ¿Dónde no hay nadie?'],['Líneas','¿Cuál evitan o buscan?'],['Tiempo','¿Hay cuenta atrás? ¿Quién tiene prisa?'],['Superioridad','¿Cómo la consiguen?'],['Riesgo','¿Qué cambia cuando alguien va perdiendo?']]}],preguntas:[
['¿Por qué sin sonido?',['Porque los comentaristas te dicen dónde mirar, casi siempre al balón. Lo interesante suele pasar **lejos de él**.']],
['¿Qué haces después?',['Escribo tres suposiciones sobre las reglas y las compruebo. Equivocarse ayuda a recordarlas.','Si acierto dos, ya puedo disfrutar del siguiente partido.']]]},
ejercicios:[
{p:'Un equipo gana cada punto de voleibol con el 52 %. En 50 puntos jugados, ¿cuántos esperas que gane?',r:26,u:'puntos',tol:.01,pista:'Multiplica.',sol:'50 × 0,52 = **26**. Una ventaja mínima por punto pesa mucho en un set.'},
{p:'Dos equipos juegan un tres contra dos en 12 ocasiones y marcan 9. ¿Qué porcentaje aciertan?',r:75,u:'%',tol:.1,pista:'Divide.',sol:'9 / 12 = **75 %**.'},
{p:'Si el local gana el 62 % entre equipos iguales, ¿cuántos partidos gana de 41 en casa?',r:25.4,u:'partidos',tol:.1,pista:'Multiplica 41 por 0,62.',sol:'41 × 0,62 = **25,4 partidos**.'}],
abierta:{p:'Elige dos deportes de equipo muy distintos y explica una idea que uno podría copiar del otro.',
rubrica:['Describo bien la idea original.','Explico qué problema resolvería.','Digo qué habría que adaptar.','Preveo un inconveniente.'],
modelo:'Elegiría el baloncesto y el balonmano. En baloncesto, el bloqueo directo se prepara con mucho detalle: se decide el ángulo, quién continúa hacia el aro y quién se queda en la esquina para castigar la ayuda. En balonmano también existen los bloqueos del pivote, pero en muchos equipos de base se hacen por instinto. Copiaría la forma de entrenarlo. Haría un dos contra dos en un pasillo del campo: la lateral corre hacia el bloqueo de la pivote, y las dos aprenden a leer si la defensa cambia, sale o espera. Después añadiría a la extremo, que sería como el tirador de la esquina. Habría que adaptar una cosa importante: en balonmano solo se dan tres pasos con el balón y no se puede pisar el área, así que la carrera tiene que empezar ya en movimiento. El inconveniente es que el contacto permitido es distinto. Un bloqueo con los brazos abiertos sería falta. Copiar está bien, siempre que se copie la idea y no el dibujo.'},
resumen:['Los deportes de equipo se agrupan por cómo se disputa el espacio.','Atacar ensancha y defender encoge.','Casi todo busca un dos contra uno.','El reloj y el marcador cambian el riesgo.','Con más ocasiones pesa menos el azar.','Jugar en casa ayuda más en unos deportes que en otros.'],
vocabulario:[['Deporte de invasión','Aquel en que se entra en el campo rival para marcar.'],['Superioridad','Tener más jugadores en una zona.'],['Fijar','Atraer a un defensor antes de soltar el balón.'],['Posesión','Periodo en que un equipo controla el balón.'],['Azar','Parte del resultado que no depende del nivel.'],['Transferencia','Uso en un deporte de lo aprendido en otro.']],
test:[
['¿Qué busca casi todo ataque?',['Un empate','Una superioridad','Una falta'],1,'El dos contra uno aparece en todos.'],
['¿Dónde pesa más el azar en un solo partido?',['Donde se anota poco','Donde se anota mucho','Pesa igual en todos'],0,'Un rebote decide un 1-0, no un 95-80.'],
['¿Qué consigue un equipo al abrirse?',['Defender mejor','Descansar','Alargar el camino de las ayudas'],2,'Lo hacen extremos y tiradores.'],
['¿Qué deporte no tiene reloj de juego?',['El waterpolo','El voleibol','El balonmano'],1,'Se juega hasta llegar a los puntos.'],
['Pierdes por uno y queda un minuto. ¿Qué te conviene?',['Aceptar más riesgo','Bajar el ritmo','Esperar un fallo'],0,'Perder por dos cuesta lo mismo que por uno.'],
['¿Qué idea comparten fútbol sala y balonmano?',['El fuera de juego','El saque de banda con la mano','Quitar al portero para atacar con uno más'],2,'El riesgo también es el mismo: la portería vacía.']],
fuentes:[
['Lopez, Matthews y Baumer (2018). ¿Con qué frecuencia gana el mejor equipo?','https://projecteuclid.org/download/pdfview_1/euclid.aoas/1542078053'],
['Lopez, Matthews y Baumer. Resumen del mismo estudio en arXiv','https://arxiv.org/abs/1701.05976v3']]})

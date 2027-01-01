// Bloque 04 · Raqueta, pala y pelota
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('04.01',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué se puede ganar un partido de tenis con menos puntos que el rival?',
clave:'El tenis no suma puntos: los **agrupa**. Con puntos se ganan juegos, con juegos se ganan sets y con sets, el partido. Por eso no todos pesan lo mismo, y saber jugar los importantes es parte del deporte.',
objetivos:['Contar un juego, un set y un tie-break.','Reconocer la pista y las reglas del saque.','Distinguir los golpes básicos.','Conocer a los campeones vigentes.'],
requiere:[],abre:['04.02','04.03'],
origen:[
'Desciende del *jeu de paume* francés, que se jugaba a cubierto. El tenis al aire libre lo ordenó el británico **Walter Wingfield**, que registró su juego en la década de 1870.[^1] El primer torneo de **Wimbledon** se jugó en 1877.',
'El tenis estuvo en los primeros Juegos, salió tras **1924** y volvió con medallas en 1988. El **desempate** o *tie-break* llegó en los años setenta para acabar con los sets interminables.[^1] En 1968 empezó la **era abierta**, cuando los torneos grandes admitieron profesionales.'],
hitos:[[1877,'Primer torneo de Wimbledon.'],[1900,'Primera Copa Davis.'],[1924,'Último torneo olímpico en más de sesenta años.'],[1968,'Empieza la era abierta.'],[1988,'Vuelve a los Juegos con medallas.'],[2006,'Revisión electrónica en torneos profesionales.'],[2026,'Alexander Zverev gana sus dos primeros grandes.']],
reglas:[
{t:'La pista',p:['Mide **23,77 metros de largo**. De ancho, 8,23 en individuales y 10,97 en dobles.[^1] La red tiene 91,4 centímetros en el centro. La línea es buena: basta con que la pelota la toque.']},
{t:'El juego',p:['Los puntos se cantan 15, 30, 40 y juego. Con empate a 40 hay **iguales** (*deuce*): hacen falta dos puntos seguidos, ventaja y juego. Algunos torneos de dobles deciden con un solo punto.']},
{t:'El set y el partido',p:['Un set se gana con **seis juegos y dos de diferencia**. Con 6-6 se juega un desempate a siete puntos, también con dos de diferencia. Casi todos los partidos son al mejor de tres sets. En los cuatro grandes, los hombres juegan **al mejor de cinco**.[^1]']},
{t:'El saque',p:['Se saca por detrás de la línea de fondo, en **diagonal**. Hay dos intentos. Si fallas ambos, es doble falta y pierdes el punto. Si la pelota toca la red y cae bien, se repite.[^1]']},
{t:'Cuándo se pierde el punto',p:['Si la pelota bota dos veces, sale fuera o no pasa la red. También si tocas la red o la golpeas antes de que pase a tu campo.']}],
tecnica:[
{t:'Derecha y revés',p:['En los dos golpes se repite lo mismo: girar el cuerpo pronto, pisar, golpear **delante** y terminar el gesto. El revés se hace a una o dos manos. Con dos es más fácil controlar pelotas altas; con una se llega más lejos.']},
{t:'Efectos',p:[{lista:['**Liftado:** la pelota gira hacia delante. Pasa alta, cae pronto y bota hacia arriba.','**Cortado:** gira hacia atrás. Flota y bota bajo.','**Plano:** casi sin giro. Rápido y con poco margen.']},'La física está en [[04.13]].']},
{t:'Saque y volea',p:['En el saque se lanza la pelota un poco delante y se golpea arriba. La potencia viene de las piernas y el giro, no solo del brazo. En la volea, el gesto es corto: se bloquea.']}],
tactica:[
{t:'Cruzado por defecto',p:['La red es más baja en el centro y la diagonal es más larga. El tiro **cruzado** tiene más margen. El paralelo se usa para cambiar el ritmo o rematar una pelota corta.']},
{t:'Jugar el marcador',p:['Con 40-0 puedes arriesgar. Con **30-40** en contra, meter el primer saque vale más que buscar un saque ganador. Un juego ganado al resto se llama *break* o rotura, y suele decidir el set.']}],
competiciones:[
{n:'Cuatro grandes',q:'Australia, Roland Garros, Wimbledon y Estados Unidos. Véase [[04.03]].',c:'Cada año'},
{n:'Circuitos ATP y WTA',q:'Torneos semanales para hombres y mujeres.',c:'De enero a noviembre'},
{n:'Copa Davis y Copa Billie Jean King',q:'Selecciones nacionales.',c:'Cada año'},
{n:'Juegos Olímpicos',q:'Individuales, dobles y mixtos.',c:'Cada cuatro años'}],
cifras:[
{n:'Pista',v:'23,77 m',d:'De largo.',f:1},
{n:'Pelota',v:'56 a 59,4 g',d:'Y entre 6,54 y 6,86 cm de diámetro.',f:2},
{n:'Set',v:'6 juegos',d:'Con dos de diferencia o desempate.',f:1},
{n:'Grandes de Novak Djokovic',v:'24',d:'El máximo masculino en individuales.',f:3}],
vigentes:[
{n:'Número uno de la ATP al acabar el año',v:'Alexander Zverev',d:'2026. Primera vez.',f:4,revisada:'2026-12-31'},
{n:'Número uno de la WTA al acabar el año',v:'Elena Rybakina',d:'2026.',f:4,revisada:'2026-12-31'}],
practica:{t:'Ganar perdiendo',p:['Un partido acaba 7-6, 0-6, 7-6. Quien gana ha hecho 82 puntos y quien pierde, 95.'],preguntas:[
['¿Cómo es posible?',['El set perdido por 0-6 cuesta muchos puntos, pero solo vale **un set**. Los otros dos se decidieron por muy poco.']],
['¿Qué enseña a quien pierde?',['Que dominó a ratos y falló en los desempates. Revisaría qué saque eligió y si cambió su juego en esos puntos.','No diría que «tuvo mala suerte» sin mirarlo antes.']]]},
ejercicios:[
{p:'Un jugador mete 54 de 88 primeros saques. ¿Qué porcentaje es?',r:61.4,u:'%',tol:.1,pista:'Divide.',sol:'54 / 88 = **61,4 %**.'},
{p:'Un set acaba 6-4. ¿Cuántos juegos se han jugado?',r:10,u:'juegos',tol:0,pista:'Suma.',sol:'**10 juegos**. Cada uno ha sacado en cinco.'},
{p:'Con 6-6 el desempate acaba 11-9. ¿Cuántos puntos tuvo?',r:20,u:'puntos',tol:0,pista:'Suma.',sol:'**20 puntos**. Se alargó porque no había dos de diferencia.'}],
abierta:{p:'Explica a una niña de diez años cómo se cuenta en tenis, sin que se aburra.',
rubrica:['Empiezo por una imagen sencilla.','Separo punto, juego y set.','Explico la ventaja de dos.','Uso frases cortas.'],
modelo:'Imagina una escalera con tres tipos de caja. Las cajas pequeñas son los puntos. Si juntas cuatro antes que yo, y me sacas al menos dos, tienes una caja mediana, que se llama juego. Ahora viene lo raro: en vez de contar uno, dos y tres, decimos quince, treinta y cuarenta. Es una costumbre muy antigua, y nadie está seguro del todo de dónde sale. Cuando juntas seis cajas medianas, tienes una grande, que es un set. Y quien consigue dos grandes gana el partido. ¿Por qué hay que ganar siempre de dos? Para que no se decida por una sola pelota con suerte. Si vamos cuarenta iguales, hace falta ganar dos puntos seguidos. Al primero lo llamamos ventaja, que es como tener un pie dentro de la casa. Si luego fallas, vuelves a la puerta. Lo mejor es que siempre puedes remontar. Aunque hayas perdido la primera caja grande, en la segunda empezamos otra vez de cero. ¿Jugamos una caja mediana y me cantas tú los puntos?'},
resumen:['Los puntos forman juegos, los juegos sets y los sets el partido.','Un set se gana con seis juegos y dos de diferencia.','Con 6-6 suele haber desempate.','El saque va en diagonal y tiene dos intentos.','El tiro cruzado ofrece más margen.','No todos los puntos pesan lo mismo.'],
vocabulario:[['Iguales','Empate a 40 en un juego.'],['Rotura','Juego ganado cuando saca el rival.'],['Desempate','Juego especial con 6-6.'],['Liftado','Golpe con giro hacia delante.'],['Saque directo','El que el rival no llega a tocar.'],['Resto','Devolución del saque.']],
test:[
['¿Con cuántos juegos se gana un set normal?',['Con cinco','Con seis y dos de diferencia','Con ocho'],1,'Con 6-6 suele haber desempate.'],
['El saque toca la red y cae bien. ¿Qué pasa?',['Se repite','Es falta','Es punto'],0,'Es un *let*.'],
['¿Hacia dónde se saca?',['Recto','Donde se quiera','En diagonal'],2,'Al cuadro contrario.'],
['¿Qué hace el liftado?',['Flotar y botar bajo','Caer antes y botar hacia arriba','Ir recto'],1,'Gira hacia delante.'],
['¿Qué es una rotura?',['Ganar el juego en que saca el rival','Romper una cuerda','Parar el partido'],0,'Suele decidir el set.'],
['¿Cuándo juegan los hombres al mejor de cinco sets?',['Siempre','En los Juegos','En los cuatro grandes'],2,'El resto es al mejor de tres.']],
fuentes:[
['Wikipedia. Tenis','https://en.wikipedia.org/wiki/Tennis'],
['Wikipedia. La pelota de tenis','https://en.wikipedia.org/wiki/Tennis_ball'],
['RallyHub. Ganadores de los grandes por año','https://rallyhub.au/blog/grand-slam-winners-by-year'],
['ESPN (2026). Los mejores tenistas del año','https://www.espn.com/tennis/story/_/id/50574609/zverev-rybakina-alcaraz-andreeva-top-tennis-players-2026']]})

ampliar('04.02',{
tipo:'tema',minutos:45,
pregunta:'¿Cuánto dura un punto de tenis en realidad?',
clave:'Se recuerdan los peloteos largos, pero la mayoría de los puntos acaban **antes del quinto golpe**. Por eso el saque, el resto y el golpe siguiente mandan. La superficie cambia el bote y, con él, cuánto pesa cada uno.',
objetivos:['Explicar qué hace rápida o lenta una pista.','Interpretar datos de saque y duración.','Distinguir tres tipos de saque.','Construir un patrón de juego sencillo.'],
requiere:['04.01'],abre:['04.13'],
desarrollo:[
{t:'El bote según el suelo',p:['En **tierra batida** la pelota se hunde un poco, roza mucho y sale más alta y lenta. En **hierba** roza menos y el suelo blando devuelve menos altura: sale baja. La **pista dura** queda en medio y es la más regular.','Un artículo de *Physics Today* da números. El rozamiento al deslizar es de 0,5 a 0,6 en hierba y llega a 0,9 en tierra. La pelota conserva un 85 % de su velocidad vertical en tierra, un 75 % en cemento y entre un 60 y un 75 % en hierba.[^1]']},
{t:'Puntos cortos en todas partes',p:['Un estudio analizó 4.669 puntos masculinos desde cuartos de final en tres grandes de 2021.[^2]',{barras:{partes:['0 a 4 golpes','5 a 8','9 o más'],filas:[['Tierra',[65,22,13]],['Dura',[69,18,13]],['Hierba',[77,16,7]]],pie:'Duración de los puntos, en porcentaje redondeado. Fuente: [^2].'}},'Hasta en tierra, casi dos de cada tres puntos acabaron en cuatro golpes o menos.']},
{t:'Lo que vale el primer saque',p:['En ese estudio, con el **primer saque** dentro se ganó el 69 % de los puntos en tierra y el 75 % en hierba y dura. Con el **segundo**, alrededor del 55 % en todas.[^2]','Y otra idea útil: si el punto pasa de cuatro golpes, la ventaja de quien saca **casi desaparece**.[^2] Otro trabajo, con más de setecientos partidos de Wimbledon, también relaciona ganar los puntos cortos con ganar el partido, en hombres y en mujeres.[^3]']},
{t:'Tres saques',p:[{lista:['**Plano:** el más rápido y el que menos margen tiene.','**Cortado:** se va hacia un lado y bota bajo. Saca al rival de la pista.','**Liftado:** pasa alto sobre la red, cae y salta. Es el segundo saque más seguro.']},'La descripción completa está en [^4]. Variar el lugar importa tanto como la velocidad. Si el rival acierta la dirección, hasta un saque muy rápido vuelve.']},
{t:'Patrones: saque más uno',p:['Un **patrón** es una secuencia prevista. El más común es el *saque más uno*: sacar abierto y atacar con la derecha al hueco. Otro, en tierra: cruzado alto al revés hasta que llegue una pelota corta.',{pasos:[['Elige','un lugar para el saque'],['Prevé','la devolución más probable'],['Decide','tu segundo golpe antes de sacar'],['Cambia','si el rival se adelanta']]}]},
{t:'La pista también cansa',p:['En tierra se **desliza** para frenar y los partidos se alargan. En dura los apoyos son más bruscos. En hierba se juega con las rodillas muy dobladas.',{nota:'Cambiar de superficie de un día para otro aumenta la carga en tobillos, rodillas y espalda. Dedica unos días a adaptarte y usa zapatillas con la suela adecuada.'}]}],
debate:{probado:['La mayoría de los puntos de élite duran cuatro golpes o menos.','Con primer saque se ganan más puntos que con segundo.','La tierra roza más y bota más alto que la hierba.'],
discutido:[['¿Se están pareciendo demasiado las superficies?',['Muchos jugadores lo dicen: la hierba sería más lenta que hace veinte años. Otros factores también cuentan, como las cuerdas, las pelotas y el estilo desde el fondo. Separar cada causa es difícil.']],['¿Hay que sacar dos primeros saques?',['Con cuentas simples, a algunos les convendría arriesgar en el segundo. Pero las dobles faltas pesan en la cabeza y el rival se adapta. Como sorpresa suele funcionar mejor que como costumbre.']]]},
practica:{t:'Un plan para tierra',p:['Tu rival tiene un gran saque plano y se mueve mal hacia atrás. Jugáis en tierra.'],preguntas:[
['¿Dónde restas?',['Dos pasos más atrás de lo normal. El bote alto te da **tiempo**, así que buscaría una devolución profunda al centro.']],
['¿Y después?',['Pelotas altas y liftadas a su revés, para que golpee por encima del hombro y retroceda. Cuando acorte, dejada o ataque al otro lado.','Su arma es acabar pronto. La mía, llegar al quinto golpe.']]]},
ejercicios:[
{p:'Metes el 60 % de primeros saques y ganas el 70 % de ellos. Con el segundo ganas el 50 %. ¿Qué porcentaje de puntos ganas al saque?',r:62,u:'%',tol:.1,pista:'0,6 × 70 + 0,4 × 50.',sol:'42 + 20 = **62 %**.'},
{p:'Si subes al 70 % de primeros saques con el mismo acierto, ¿cuánto ganas?',r:64,u:'%',tol:.1,pista:'0,7 × 70 + 0,3 × 50.',sol:'49 + 15 = **64 %**.'},
{p:'Un saque va a 200 km/h de media durante 18 metros. ¿Cuántos segundos tarda?',r:.324,u:'s',tol:.005,pista:'200 / 3,6 = 55,6 m/s.',sol:'18 / 55,6 = **0,32 segundos**. En la realidad se frena y tarda más.'}],
abierta:{p:'Diseña una hora de entrenamiento para un aficionado, basada en que los puntos son cortos.',
rubrica:['Dedico tiempo al saque y al resto.','Incluyo el golpe siguiente.','Mantengo algo de peloteo.','Explico cómo medir el progreso.'],
modelo:'Lo que suele hacerse es calentar y pelotear cincuenta minutos, y sacar diez veces antes de irse. Yo le daría la vuelta. Diez minutos de calentamiento con movilidad y mini-tenis. Después, quince de saque, pero no a lo loco: dos zonas marcadas con conos y series de ocho, la mitad primeros y la mitad segundos, apuntando cuántos entran. Los quince siguientes, resto. Un compañero saca desde la línea de servicio, para que llegue antes, y yo solo intento devolver profundo al centro. Luego quince minutos de puntos a cuatro golpes como máximo: si al cuarto nadie ha ganado, se para y se repite. Así se entrena el saque más uno y el resto más uno. Los últimos cinco, peloteo libre, porque también hay puntos largos y porque divierte. Cada semana apuntaría tres números: porcentaje de primeros, dobles faltas y restos dentro. Si en un mes suben, el partido lo notará más que una derecha bonita. No quitaría el peloteo del todo: con mala técnica, los puntos cortos solo serían errores rápidos.'},
resumen:['La tierra frena más y bota más alto.','La mayoría de los puntos acaban antes del quinto golpe.','El primer saque da ventaja clara; el segundo, poca.','Con puntos largos esa ventaja casi desaparece.','Un patrón prevé los dos primeros golpes.','Cambiar de suelo exige adaptación física.'],
vocabulario:[['Superficie','Material de la pista.'],['Saque liftado','Saque con giro que salta al botar.'],['Saque más uno','Saque y golpe siguiente ya previstos.'],['Patrón','Secuencia de golpes preparada.'],['Rozamiento','Fuerza que frena la pelota al tocar el suelo.']],
test:[
['¿Cuántos puntos acaban en cuatro golpes o menos, también en tierra?',['Uno de cada diez','Más de la mitad','Ninguno'],1,'Cerca de dos de cada tres en el estudio.'],
['¿Dónde bota más alta la pelota?',['En tierra','En hierba','En todas igual'],0,'Roza más y sale hacia arriba.'],
['¿Qué saque se usa más como segundo?',['El plano','El de cuchara','El liftado'],2,'Pasa con margen y cae.'],
['¿Qué pasa con la ventaja del saque en puntos largos?',['Aumenta','Casi desaparece','Se dobla'],1,'El punto se iguala.'],
['¿Qué es un «saque más uno»?',['El saque y el golpe siguiente ya pensados','Dos saques seguidos','Un punto extra'],0,'Aprovecha la devolución débil.'],
['¿Qué porcentaje se ganó con segundo saque?',['Un 20 %','Un 90 %','Un 55 %, más o menos'],2,'Similar en todas las superficies.']],
fuentes:[
['Physics Today. Física del tenis','https://physicstoday.aip.org/quick-study/tennis-physics-anyone'],
['Prieto-Lage y otros (2023). Análisis de partidos masculinos de élite','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10538650/'],
['Fitzpatrick y otros (2024). Cómo se ganan los partidos en Wimbledon','https://pmc.ncbi.nlm.nih.gov/articles/PMC11235650'],
['Wikipedia. El saque en tenis','https://en.wikipedia.org/wiki/Serve_(tennis)']]})

ampliar('04.03',{
tipo:'tema',minutos:45,
pregunta:'¿Puede bajar en la clasificación alguien que acaba de ganar un torneo?',
clave:'Sí. La clasificación suma los puntos de **las últimas 52 semanas**. Cada semana entran unos y caducan los del año anterior. Quien ganó un torneo grande el año pasado tiene que **defender** esos puntos, y a veces ganar uno pequeño no basta.',
objetivos:['Explicar la clasificación de 52 semanas.','Situar los cuatro grandes en el año.','Ordenar las categorías de torneos.','Conocer a los campeones de 2026.'],
requiere:['04.01'],abre:[],
desarrollo:[
{t:'Los cuatro grandes',p:[{tabla:{cab:['Torneo','Fechas','Superficie'],filas:[['Australia','Enero','Dura'],['Roland Garros','Mayo y junio','Tierra'],['Wimbledon','Junio y julio','Hierba'],['Estados Unidos','Agosto y septiembre','Dura']],pie:'Los cuatro torneos grandes, [^1].'}},'Duran dos semanas y tienen cuadros de **128 jugadores**. Hay que ganar **siete partidos**. Ganar los cuatro el mismo año es el *Grand Slam* en sentido estricto, aunque hoy el nombre se usa para cada torneo.']},
{t:'Dos circuitos',p:['La **ATP** organiza el circuito masculino y la **WTA** el femenino. Los grandes no son de ninguna de las dos, pero dan puntos en ambas.[^1]','El nombre de las categorías masculinas indica los puntos para quien gana: **1000, 500 y 250**. Un grande da **2000**. En el circuito femenino la escala es parecida.']},
{t:'Las 52 semanas',p:['En la ATP cuentan hasta veinte torneos, y los puntos de cada uno se van a las **52 semanas**.[^2] Hay una lista paralela, la **carrera**, que empieza de cero en enero y decide quién va al torneo final.',{pasos:[['Enero de un año','ganas un torneo de 500 puntos'],['Durante el año','esos puntos cuentan'],['Enero del siguiente','caducan'],['Resultado','si solo llegas a semifinales, bajas']]}]},
{t:'Para qué sirve',p:['La clasificación decide quién **entra directo** a cada torneo y quién es **cabeza de serie**. Los cabezas de serie se reparten por el cuadro para no cruzarse pronto. Por eso estar entre los 32 primeros en un grande cambia mucho el camino.']},
{t:'El torneo final y las selecciones',p:['Ocho jugadores disputan las **Finales** de cada circuito, primero en grupos. Por países, existen la **Copa Davis**, desde 1900, y la **Copa Billie Jean King**, desde 1963.']},
{t:'La vida fuera del top 100',p:['Por debajo del circuito principal están los torneos *Challenger* y los de la federación internacional. Dan pocos puntos y poco dinero, y los viajes cuestan igual. Muchos tenistas profesionales **no cubren gastos**. Se habla mucho del número uno y poco de quién ocupa el 250.']}],
debate:{probado:['Los puntos de un torneo caducan a las 52 semanas.','Los cuatro grandes dan más puntos que cualquier otro torneo.','Djokovic tiene 24 grandes individuales.'],
discutido:[['¿Quién es el mejor de la historia?',['Contar grandes favorece a quien juega en una época con vuelos rápidos, tres superficies estables y carreras largas. Rod Laver ganó los cuatro en 1969, cuando tres se jugaban en hierba. Comparar épocas pide más de un número.']],['¿Deben las mujeres jugar a cinco sets?',['Ya cobran lo mismo en los grandes. Unos piden igualar el formato a cinco; otros, que todos jueguen a tres en las primeras rondas para cuidar la salud y los horarios.']]]},
practica:{t:'Defender puntos',p:['Una jugadora inventada tiene 3.200 puntos. La semana que viene caducan 500 del año pasado. Puede jugar ese mismo torneo o descansar por una molestia en el hombro.',{nota:'Un dolor de hombro que dura más de una o dos semanas o que molesta por la noche merece una consulta. Jugar por los puntos puede costar meses.'}],preguntas:[
['¿Qué pasa si descansa?',['Baja a **2.700**. Perderá algunos puestos, y quizá la condición de cabeza de serie en el siguiente torneo.']],
['¿Qué le aconsejas?',['Escuchar primero al equipo médico. Si descansa dos semanas y llega bien al siguiente grande, puede recuperar más de lo que pierde.','Jugar con dolor para salvar 500 puntos es apostar mucho por poco.']]]},
ejercicios:[
{p:'Un jugador tiene 4.150 puntos, pierde 1.000 que caducan y suma 400. ¿Cuántos tiene?',r:3550,u:'puntos',tol:0,pista:'Resta y suma.',sol:'4.150 - 1.000 + 400 = **3.550 puntos**.'},
{p:'En un cuadro de 128, ¿cuántos partidos se juegan hasta tener campeón?',r:127,u:'partidos',tol:0,pista:'Cada partido elimina a alguien.',sol:'Hay que eliminar a 127, así que son **127 partidos**.'},
{p:'Un jugador ganó 60 partidos y perdió 15. ¿Qué porcentaje ganó?',r:80,u:'%',tol:.1,pista:'60 entre 75.',sol:'**80 %**.'}],
abierta:{p:'Propón una mejora para que vivan del tenis más de los cien primeros. Señala quién la pagaría.',
rubrica:['Describo el problema con claridad.','La propuesta es concreta.','Digo quién paga.','Reconozco un efecto no deseado.'],
modelo:'El problema no es que los mejores ganen mucho, sino que el número 250 del mundo es buenísimo en su trabajo y puede acabar el año en números rojos. Paga sus vuelos, su hotel y, si puede, un entrenador. Mi propuesta es un ingreso mínimo garantizado para los 250 primeros de cada circuito, ligado a jugar un número razonable de torneos. Si alguien gana menos que esa cantidad en premios, el sistema le completa la diferencia. Lo pagarían sobre todo los cuatro grandes, que son los que más ingresan y los que necesitan que haya jugadores en la fase previa, con una parte pequeña de lo que dan al campeón. Nadie ve peor una final porque el premio baje un poco. Habría también un seguro para quien se lesiona más de dos meses. El efecto que me preocupa es que algunos se quedasen cómodos en el puesto 240. Por eso lo limitaría a unos años por jugador. Y revisaría las cuentas en público cada temporada, porque un fondo que nadie mira suele acabar mal.'},
resumen:['La clasificación suma las últimas 52 semanas.','Los puntos del año pasado hay que defenderlos.','Los grandes dan 2.000 puntos y exigen siete victorias.','La ATP y la WTA son circuitos distintos.','Ser cabeza de serie retrasa los cruces difíciles.','Fuera de los primeros puestos es difícil vivir del tenis.'],
vocabulario:[['Cabeza de serie','Jugador colocado en el cuadro por su clasificación.'],['Defender puntos','Intentar no perder los del año anterior.'],['Carrera','Lista de puntos solo del año en curso.'],['Challenger','Categoría por debajo del circuito principal.'],['Fase previa','Torneo para ganarse un sitio en el cuadro.']],
vigentes:[
{n:'Abierto de Australia 2026',v:'Alcaraz y Rybakina',d:'Campeones individuales.',f:3,revisada:'2026-12-31'},
{n:'Roland Garros 2026',v:'Zverev y Andreeva',d:'Campeones individuales.',f:3,revisada:'2026-12-31'},
{n:'Wimbledon 2026',v:'Sinner y Noskova',d:'Campeones individuales.',f:3,revisada:'2026-12-31'},
{n:'Abierto de Estados Unidos 2026',v:'Zverev y Rybakina',d:'Campeones individuales.',f:3,revisada:'2026-12-31'},
{n:'Números uno al acabar el año',v:'Zverev y Rybakina',d:'2026. ATP y WTA.',f:4,revisada:'2026-12-31'}],
test:[
['¿Cuánto duran los puntos de un torneo?',['Un mes','52 semanas','Para siempre'],1,'Después caducan.'],
['¿Cuántas victorias hacen falta en un grande?',['Siete','Cinco','Diez'],0,'El cuadro tiene 128 jugadores.'],
['¿Qué grande se juega en hierba?',['Roland Garros','Australia','Wimbledon'],2,'Siempre ha sido así.'],
['¿Para qué sirve ser cabeza de serie?',['Para elegir pista','Para no cruzarse pronto con los mejores','Para sacar antes'],1,'Se reparten por el cuadro.'],
['¿Qué es la «carrera»?',['Los puntos del año en curso','Una prueba física','La lista de toda la vida'],0,'Decide quién va a las Finales.'],
['¿Cuántos puntos da ganar un grande?',['500','1.000','2.000'],2,'Es el máximo de un torneo.']],
fuentes:[
['Wikipedia. Los torneos de Grand Slam','https://en.wikipedia.org/wiki/Grand_Slam_(tennis)'],
['Wikipedia. Clasificación de la ATP','https://en.wikipedia.org/wiki/ATP_rankings'],
['RallyHub. Ganadores de los grandes por año','https://rallyhub.au/blog/grand-slam-winners-by-year'],
['ESPN (2026). Los mejores tenistas del año','https://www.espn.com/tennis/story/_/id/50574609/zverev-rybakina-alcaraz-andreeva-top-tennis-players-2026']]})

ampliar('04.04',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué en pádel una pelota que te ha pasado todavía no está perdida?',
clave:'En pádel las **paredes juegan**. Si la pelota bota en tu campo y luego toca el cristal, aún puedes devolverla. Eso alarga los puntos, permite disfrutar desde el primer día y convierte la paciencia en una habilidad.',
objetivos:['Saber qué botes y rebotes son válidos.','Explicar el saque y la nueva forma de decidir los iguales.','Usar los golpes básicos.','Conocer su historia y a sus campeones.'],
requiere:[],abre:['04.05'],
origen:[
'Lo inventó el mexicano **Enrique Corcuera** en los años sesenta. Adaptó un frontón de su casa: añadió paredes, una valla y una red en medio. La pista medía ya **20 × 10 metros**.[^1]',
'Su amigo **Alfonso de Hohenlohe** lo llevó a Marbella en **1974**.[^1] De allí saltó a Argentina, donde se volvió un fenómeno. En España creció sin parar desde los años noventa. El circuito profesional se unificó en 2024 bajo el nombre de **Premier Padel**.[^2]'],
hitos:[[1969,'Pista de Acapulco, considerada a menudo la primera formal.'],[1974,'Llega a Marbella.'],[1991,'Nace la federación internacional.'],[1992,'Primer Mundial de selecciones.'],[2013,'Empieza el World Padel Tour.'],[2024,'Un solo circuito mundial: Premier Padel.'],[2026,'España gana los dos Mundiales en Doha.']],
reglas:[
{t:'La pista',p:['Mide **20 × 10 metros** y está cerrada por cristal y malla. La red tiene 88 centímetros en el centro. Las líneas de saque están a **6,95 metros** de la red.[^1] Se juega casi siempre **por parejas**.']},
{t:'Qué vale y qué no',p:['La pelota debe botar **primero en el suelo** del campo contrario. Después puede tocar cualquier pared. Si golpea el cristal o la malla rival sin haber botado, es fallo.[^2]','En tu campo puedes jugarla al vuelo, tras un bote o tras bote y pared. También puedes lanzarla contra **tu propio cristal** para que pase al otro lado, pero no contra tu malla.']},
{t:'El saque',p:['Se bota la pelota y se golpea **a la altura de la cintura o por debajo**, en diagonal. Hay dos intentos. Si después de botar toca la malla, es falta; si toca el cristal, vale.[^2]']},
{t:'Puntuación',p:['Cuenta como en tenis. La novedad de **2026** está en los iguales: se pueden jugar hasta **dos ventajas** y, si sigue el empate, un **punto decisivo**. Se llama *star point*.[^3] En muchos clubes todavía se usa el punto de oro directo a 40-40 o la ventaja clásica. Acordadlo antes.']}],
tecnica:[
{t:'La pala y la empuñadura',p:['La pala es maciza, con agujeros y sin cuerdas. El **cordón** en la muñeca es obligatorio. La empuñadura más útil es la **continental**, como al coger un martillo, porque sirve para casi todo sin cambiar la mano.']},
{t:'Golpes desde el fondo',p:['El **globo** es el golpe más importante para empezar: manda atrás a la pareja rival y te deja subir. En la **salida de pared** hay que girarse, acompañar a la pelota y golpear cuando vuelve, no cuando llega.']},
{t:'Golpes en la red',p:[{lista:['**Volea:** gesto corto, sin llevar la pala atrás.','**Bandeja:** golpe alto y controlado para conservar la red.','**Víbora:** como la bandeja, con más efecto lateral.','**Remate:** para acabar el punto o sacar la bola de la pista.']}]}],
tactica:[
{t:'La red manda',p:['Quien está arriba tiene más ángulos. Casi todo el plan consiste en **llegar a la red y quedarse**. Se sube detrás de un globo profundo o de una bola baja, no detrás de cualquier tiro.']},
{t:'Moverse como dos personas atadas',p:['La pareja sube, baja y va a los lados **a la vez**, con tres o cuatro metros entre ambos. Si uno sube solo, deja medio campo libre. Más en [[04.05]].']}],
competiciones:[
{n:'Premier Padel',q:'Circuito mundial. En 2026, cuatro Majors y las Finales de Barcelona.[^4]',c:'De febrero a diciembre'},
{n:'Mundial de selecciones',q:'16 países por categoría.',c:'Cada dos años'},
{n:'Campeonato de España',q:'Absoluto y por edades.',c:'Cada año'}],
cifras:[
{n:'Pista',v:'20 × 10 m',d:'Medida interior.',f:1},
{n:'Red',v:'88 cm',d:'En el centro; 92 en los lados.',f:1},
{n:'Iguales',v:'2 ventajas',d:'Y luego punto decisivo, desde 2026.',f:3},
{n:'Jugadores',v:'35 millones',d:'Estimación de la propia federación, 2025.',f:2}],
vigentes:[
{n:'Números uno masculinos',v:'Coello y Tapia',d:'Al acabar 2026.',f:4,revisada:'2026-12-31'},
{n:'Números uno femeninas',v:'Triay y Brea',d:'Al acabar 2026.',f:4,revisada:'2026-12-31'},
{n:'Campeones de las Finales masculinas',v:'Lebrón y Augsburger',d:'Diciembre de 2026, en Barcelona.',f:4,revisada:'2026-12-31'},
{n:'Campeonas de las Finales femeninas',v:'González y Josemaría',d:'Diciembre de 2026, en Barcelona.',f:4,revisada:'2026-12-31'},
{n:'Campeona del mundo, ambas categorías',v:'España',d:'2026, en Doha. Ganó las dos finales a Argentina.',f:5,revisada:'2026-12-31'}],
practica:{t:'Primera clase',p:['Un grupo de cuatro personas de cincuenta años quiere empezar. Una viene del tenis y remata todo.',{nota:'Las lesiones típicas al empezar son de codo, gemelo y espalda. Calienta diez minutos, no juegues dos días seguidos las primeras semanas y revisa el grosor del puño.'}],preguntas:[
['¿Qué enseñarías primero?',['A dejar pasar la pelota hasta la pared y devolver un **globo**. Con eso ya se puede jugar un punto de verdad.']],
['¿Y a quien viene del tenis?',['Que su remate vuelve: rebota en el cristal y regala el punto. Le pediría bandejas durante toda la clase.','Es difícil al principio, porque tiene que renunciar a su mejor golpe.']]]},
ejercicios:[
{p:'La pista mide 20 × 10 metros y juegan cuatro. ¿Cuántos metros cuadrados tocan a cada uno?',r:50,u:'m²',tol:0,pista:'200 entre 4.',sol:'**50 metros cuadrados**. En tenis individual son unos 98.'},
{p:'Una pelota botó 1,20 metros tras caer de 2. ¿Qué porcentaje de altura recuperó?',r:60,u:'%',tol:0,pista:'1,2 entre 2.',sol:'**60 %**. Con el uso, baja.'},
{p:'Una pista se alquila a 24 euros hora y media entre cuatro. ¿Cuánto paga cada uno por hora?',r:4,u:'€',tol:0,pista:'Divide entre personas y luego entre 1,5.',sol:'24 / 4 / 1,5 = **4 euros**.'}],
abierta:{p:'¿Por qué el pádel ha crecido tanto en España? Separa lo que sabes de lo que supones.',
rubrica:['Doy al menos tres razones.','Distingo dato de opinión.','Menciono algún inconveniente.','Evito una causa única.'],
modelo:'Sé algunas cosas. Llegó a Marbella en 1974, la pista ocupa bastante menos que una de tenis y se juega entre cuatro. Lo demás son suposiciones, aunque me parecen buenas. La primera es que se aprende rápido: el primer día hay peloteos, mientras que en tenis muchos se pasan un mes recogiendo bolas. La segunda es social. Jugar cuatro en poco espacio permite hablar, y la reserva obliga a quedar. La tercera es de negocio: en el terreno de una pista de tenis caben varias de pádel, así que el club gana más por metro. Seguramente también ha ayudado el clima y que hubiera profesionales españoles ganando torneos. No sabría decir cuánto pesa cada razón, y desconfiaría de quien lo diga con seguridad. También hay una cara mala: ruido para los vecinos, pistas abiertas con prisas y gente que empieza a los cincuenta jugando cuatro veces por semana sin haber calentado nunca. En Suecia se construyeron demasiadas y muchas cerraron. Crecer deprisa no es lo mismo que quedarse.'},
resumen:['La pelota debe botar en el suelo antes de tocar la pared rival.','Tras botar, puede aprovecharse la pared propia.','Se saca por debajo de la cintura.','Desde 2026 los iguales tienen dos ventajas y punto decisivo.','El globo abre el camino a la red.','La pareja se mueve junta.'],
vocabulario:[['Globo','Pelota alta que pasa por encima de los rivales.'],['Bandeja','Golpe alto de control para no perder la red.'],['Víbora','Golpe alto con efecto lateral.'],['Salida de pared','Devolver la pelota tras rebotar en el cristal.'],['Star point','Punto decisivo tras dos ventajas sin desempate.'],['Malla','Parte metálica del cierre de la pista.']],
test:[
['¿Qué debe tocar primero tu pelota en el campo rival?',['El cristal','El suelo','La malla'],1,'Después puede ir a la pared.'],
['¿A qué altura se golpea el saque?',['A la cintura o por debajo','Por encima de la cabeza','Al pecho'],0,'Después de botar la pelota.'],
['¿Qué cambió en 2026 con los iguales?',['Nada','Se repite el juego','Hay dos ventajas y punto decisivo'],2,'Es el *star point*.'],
['¿Qué golpe te ayuda a subir a la red?',['El remate','Un globo profundo','Una dejada corta'],1,'Manda a los rivales atrás.'],
['¿Quién inventó el pádel?',['Enrique Corcuera','Manolo Santana','Un club argentino'],0,'En México.'],
['¿Puedes devolver la pelota tras rebotar en tu cristal?',['No','Solo en el saque','Sí, si antes botó en el suelo'],2,'Es lo que alarga los puntos.']],
fuentes:[
['Wikipedia en español. Pádel','https://es.wikipedia.org/wiki/P%C3%A1del'],
['Wikipedia. Pádel','https://en.wikipedia.org/wiki/Padel'],
['Padel Addict (2026). Cambios del reglamento de la federación','https://www.padeladdict.com/nuevas-normas-padel-2026-reglamento-fip/'],
['StudyPadel (2026). Resumen de la temporada','https://www.studypadel.com/articles/premier-padel-2026-season-review'],
['StudyPadel (2026). Mundial de Doha','https://www.studypadel.com/tournaments/2026/fip-world-cup-2026']]})

ampliar('04.05',{
tipo:'tema',minutos:40,
pregunta:'¿Por qué la pareja que pega más flojo gana tantos partidos de pádel?',
clave:'Porque el pádel premia **la posición**. La pareja de la red controla el punto y la del fondo intenta echarla con globos y bolas a los pies. Las paredes devuelven los golpes fuertes, así que muchas veces **colocar** vale más que pegar.',
objetivos:['Leer el rebote en pared.','Decidir cuándo subir y cuándo defender.','Elegir entre bandeja, víbora y remate.','Comunicarse con la pareja.'],
requiere:['04.04'],abre:[],
desarrollo:[
{t:'Cómo rebota la pared',p:['Los fondos miden tres metros de pared, más la malla.[^2] El rebote se parece al de una bola de billar: sale con un ángulo similar al de entrada, aunque el **efecto** lo cambia. Con mucho efecto hacia abajo, la pelota cae pegada al cristal.','La regla para aprender: **gírate de lado, deja sitio y espera**. El error común es pegarse a la pared y encontrarse la pelota encima.']},
{t:'Doble pared',p:['Si entra en la esquina, toca dos paredes y vuelve hacia el centro. Acompaña girando el cuerpo en el mismo sentido que la bola. Al principio ayuda devolver siempre un globo, sin inventar.']},
{t:'El fondo: defender para subir',p:['Un punto profesional dura de media **9,4 segundos**, según un estudio de 1.527 puntos masculinos.[^1] Hay tiempo para construir. Desde el fondo hay tres opciones buenas: **globo** profundo, bola **baja a los pies** y bola al **centro** para crear duda.','Una bola a media altura y media fuerza es la que el rival volea cómodo.']},
{t:'La red: quedarse',p:['Ese mismo artículo recoge trabajos anteriores en los que **más de ocho de cada diez** puntos directos se logran desde la red.[^1] Por eso, ante un globo, la prioridad es no retroceder del todo.',{tabla:{cab:['Globo','Respuesta'],filas:[['Corto','Remate'],['Medio','Bandeja o víbora'],['Muy profundo','Dejar botar y volver a empezar']],pie:'Una guía sencilla para decidir.'}}]},
{t:'Derecha y revés: dos papeles',p:['Con dos diestros, quien juega en la **izquierda** tiene su remate en el centro y suele ser más atacante. Quien juega en la **derecha** ordena, lanza globos y cubre el medio. Si hay un zurdo, conviene que juegue en la derecha, para que ambas palas fuertes miren al centro.']},
{t:'Hablar',p:['«Mía», «tuya», «deja», «sube». Palabras cortas y **antes** del golpe. Quien no recibe la bola ve mejor a los rivales y debe cantar si suben o se quedan. Muchos puntos entre aficionados se pierden por el centro, con los dos mirando.']},
{t:'El saque sirve para subir',p:['En tenis el saque busca ganar el punto. En pádel, al ser por debajo de la cintura, busca **tiempo** para llegar a la red: profundo, con algo de efecto y hacia el cristal lateral. Un saque muy rápido rebota mucho y vuelve antes de que hayas subido.']}],
debate:{probado:['Los puntos profesionales masculinos del estudio duraron unos 9,4 segundos de media.','La mayoría de los puntos directos llegan desde la red.','Un saque lento y profundo da más tiempo para subir.'],
discutido:[['¿Está cambiando el juego hacia la potencia?',['Las pistas y palas rápidas, y jugadores más altos, permiten rematar más. Otros ven que los mejores siguen ganando por defender y elegir bien. Las condiciones de cada pista cambian mucho la respuesta.']],['¿Siempre hay que subir detrás del saque?',['Es lo normal. Contra restadores muy fuertes, algunas parejas esperan un golpe o usan la formación **australiana**, con ambos en el mismo lado al empezar.']]]},
practica:{t:'Perdéis 4-1',p:['Vuestros rivales están siempre en la red. Tu pareja intenta pasarlos con tiros fuertes y casi todos vuelven.'],preguntas:[
['¿Qué está pasando?',['Las bolas fuertes y a media altura son **voleas fáciles**. Además, llegan antes y no os da tiempo a colocaros.']],
['¿Qué le propones?',['Tres juegos con una regla: solo globos y bolas lentas a los pies. Si el globo obliga a dejar botar, subimos los dos a la vez.','Se lo diría como prueba, no como reproche. En pareja, el tono también juega.']]]},
ejercicios:[
{p:'De 48 globos, 30 hicieron retroceder a los rivales. ¿Qué porcentaje es?',r:62.5,u:'%',tol:.1,pista:'Divide.',sol:'30 / 48 = **62,5 %**.'},
{p:'Si cada punto dura 9,4 segundos y hay 140, ¿cuántos minutos de juego real hay?',r:21.9,u:'min',tol:.2,pista:'Multiplica y divide entre 60.',sol:'140 × 9,4 / 60 = **21,9 minutos**.'},
{p:'Una pelota entra en la pared con 35 grados respecto a ella, sin efecto. ¿Con cuántos sale, más o menos?',r:35,u:'grados',tol:0,pista:'Como en el billar.',sol:'Unos **35 grados**. El efecto y la velocidad lo modifican.'}],
abierta:{p:'Escribe las cinco normas de tu pareja de pádel, para colgarlas en la bolsa.',
rubrica:['Son cortas.','Incluyen posición y comunicación.','Alguna trata del ánimo.','Se pueden comprobar.'],
modelo:'Primera: subimos juntos y bajamos juntos. Si uno duda, mandan los pies del que está más atrás. Se comprueba fácil, porque nunca debe haber un hueco largo entre los dos. Segunda: ante la duda, globo. No globo de miedo, sino alto y al fondo, para subir detrás. Tercera: la bola del centro es de quien tenga la derecha ahí, y quien no la tiene dice «tuya» en voz alta. Hemos perdido demasiados puntos mirándonos. Cuarta: bandeja antes que remate, salvo que el globo caiga por delante de la línea de saque. Cada remate desde atrás vuelve por el cristal y nos pilla parados. Quinta: después de un error, chocamos las palas y decimos qué toca en el siguiente punto, no qué ha pasado en el anterior. Los reproches se guardan para la cerveza, y allí ya no suelen hacer falta. Las cinco caben en una tarjeta. Cuando una ya nos salga sola, la quitaremos y pondremos otra. Ahora mismo la que más nos falta es la tercera.'},
resumen:['La pared se juega de lado y con espacio.','Desde el fondo, globos y bolas bajas.','La mayoría de los puntos directos se ganan en la red.','La bandeja sirve para no perder la posición.','El saque busca tiempo, no velocidad.','Hablar antes del golpe evita dudas.'],
vocabulario:[['Doble pared','Rebote en fondo y lateral.'],['Chiquita','Bola lenta a los pies del voleador.'],['Formación australiana','Saque con ambos jugadores en el mismo lado.'],['Nevera','No jugar bolas a un rival para dejarlo frío.'],['Contrapared','Golpear contra el propio cristal para pasar la red.']],
test:[
['¿Qué haces ante un globo medio en la red?',['Retroceder hasta el fondo','Bandeja o víbora','Dejarlo pasar'],1,'Así conservas la posición.'],
['¿Cómo se espera una salida de pared?',['De lado y con espacio','Pegado al cristal','De espaldas'],0,'Hace falta sitio para golpear.'],
['¿Qué busca el saque en pádel?',['Ganar directo','Golpear fuerte','Tiempo para subir a la red'],2,'Va por debajo de la cintura.'],
['¿Dónde se logran la mayoría de puntos directos?',['En el fondo','En la red','En el saque'],1,'Más de ocho de cada diez en los trabajos citados.'],
['¿Dónde conviene un zurdo con un diestro?',['En la derecha','En la izquierda','Da igual siempre'],0,'Las dos palas fuertes quedan en el centro.'],
['¿Qué bola es la peor desde el fondo?',['El globo','La baja a los pies','La media, a media fuerza'],2,'Es una volea cómoda.']],
fuentes:[
['Courel-Ibáñez y Sánchez-Alcaraz (2017). Puntos en jugadores de pádel de élite','https://www.redalyc.org/journal/5516/551663337007/551663337007.pdf'],
['Wikipedia en español. Pádel','https://es.wikipedia.org/wiki/P%C3%A1del']]})

ampliar('04.06',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo puede ser el volante lo más rápido y lo más lento de los deportes de raqueta?',
clave:'El volante sale de la raqueta a una velocidad enorme y **se frena casi en seco**, porque sus plumas ofrecen mucha resistencia al aire. Por eso el bádminton mezcla remates brutales con dejadas que caen a un palmo de la red.',
objetivos:['Explicar el vuelo del volante.','Conocer las reglas y el cambio de puntuación de 2027.','Distinguir los golpes principales.','Diferenciar individual y dobles.'],
requiere:[],abre:[],
origen:[
'Los juegos con volante son muy antiguos en Asia y Europa. La versión moderna se formó entre **militares británicos en la India**. En Pune se escribieron reglas en **1873**.[^1] El nombre viene de **Badminton House**, la casa del duque de Beaufort en Inglaterra.',
'La federación internacional se creó en **1934**. Entró en los Juegos en **Barcelona 1992**.[^1] Es un deporte de masas en China, Indonesia, Malasia, India, Corea o Dinamarca. En España lo hizo popular **Carolina Marín**, campeona olímpica en 2016 y tres veces campeona del mundo.'],
hitos:[[1873,'Reglas de Pune.'],[1899,'Primer All England.'],[1934,'Nace la federación internacional.'],[1977,'Primer Mundial.'],[1992,'Entra en los Juegos, en Barcelona.'],[2016,'Carolina Marín gana el oro olímpico.'],[2026,'Los países aprueban jugar a tres sets de quince puntos.']],
reglas:[
{t:'Pista y red',p:['La pista mide **13,40 metros**. De ancho, 6,10 en dobles y 5,18 en individuales. La red está a **1,55 metros** en los lados y 1,524 en el centro.[^1] El volante **no puede botar**: si toca el suelo, acaba el punto.']},
{t:'El saque',p:['Va en diagonal y debe golpearse con todo el volante por debajo de **1,15 metros** del suelo.[^1] Solo hay un intento. Si toca la red y cae bien, vale.']},
{t:'La puntuación cambia ahora',p:['Hasta 2026 se ha jugado al mejor de tres sets de **21 puntos**. Los países miembros aprobaron en abril de 2026 pasar a tres sets de **15 puntos**. Entra en vigor el **4 de enero de 2027**.[^2] En los dos casos puntúa quien gana el intercambio, saque o no.','Las ligas locales pueden tardar más en cambiar. Pregunta cuál se usa antes de empezar.']},
{t:'Faltas',p:['Tocar la red, golpear el volante antes de que pase a tu lado o darle dos veces seguidas. En el saque, arrastrar o levantar los pies.']}],
tecnica:[
{t:'Agarre suelto y antebrazo',p:['La raqueta es ligera, de menos de cien gramos. Se coge **floja** y se aprieta en el momento del golpe. La fuerza viene de girar el antebrazo, no solo de la muñeca.']},
{t:'Cinco golpes',p:[{lista:['**Globo de fondo** (*clear*): alto y profundo, da tiempo.','**Dejada:** parece un remate y cae junto a la red.','**Remate** (*smash*): hacia abajo y fuerte.','**Directo** (*drive*): plano y rápido, típico de dobles.','**Red:** toque corto para que caiga pegado.']}]},
{t:'Los pies',p:['Se vuelve siempre al **centro** tras golpear, con un pequeño salto justo cuando el rival da al volante. A la red se llega con una zancada larga.',{nota:'Las zancadas y saltos cargan tobillo, rodilla y tendón de Aquiles. Un chasquido detrás del tobillo, como una patada, necesita atención urgente. Usa zapatillas de interior.'}]}],
tactica:[
{t:'Individual: mover al rival',p:['La pista es larga y estrecha. El plan básico es llevar al rival a las **cuatro esquinas** hasta que llegue tarde. Los golpes se preparan igual para que no sepa si viene remate o dejada.']},
{t:'Dobles: atacar en fila, defender en paralelo',p:['Quien ataca se coloca **uno delante y otro detrás**. Quien defiende, **uno al lado del otro**. Cambiar de una forma a otra sin chocar es lo que más se entrena. Levantar el volante regala el ataque.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Cinco pruebas: dos individuales y tres de dobles.',c:'Cada cuatro años'},
{n:'Mundial',q:'Las mismas cinco pruebas.',c:'Cada año salvo los olímpicos'},
{n:'Copas Thomas y Uber',q:'Selecciones masculinas y femeninas.',c:'Cada dos años'},
{n:'All England',q:'El torneo más antiguo, hoy parte del circuito mundial.',c:'Cada marzo'}],
cifras:[
{n:'Volante',v:'4,75 a 5,50 g',d:'Con 16 plumas.',f:3},
{n:'Remate más rápido en prueba',v:'565 km/h',d:'Satwiksairaj Rankireddy, 2023. No es en partido.',f:4},
{n:'Remate más rápido en partido',v:'426 km/h',d:'Mads Pieler Kolding, 2017.',f:4},
{n:'Red',v:'1,55 m',d:'En los postes.',f:1}],
vigentes:[
{n:'Campeón del mundo individual',v:'Alex Lanier',d:'2026, en Nueva Delhi. Primer francés.',f:5,revisada:'2026-12-31'},
{n:'Campeona del mundo individual',v:'An Se-young',d:'2026. Corea del Sur. Segundo título.',f:5,revisada:'2026-12-31'},
{n:'Puntuación en vigor',v:'3 × 21, y 3 × 15 desde enero',d:'El cambio llega el 4 de enero de 2027.',f:2,revisada:'2026-12-31'}],
practica:{t:'Te faltan fuerzas en el tercer set',p:['Ganas con remates, pero en el tercer set ya no llegas. Tu rival levanta todo al fondo.'],preguntas:[
['¿Qué cambias?',['Mezclaría **dejadas** con el mismo gesto del remate. Le obligo a correr hacia delante y gasto menos.']],
['¿Cómo puede influir jugar a 15 puntos?',['Partidos más cortos pueden ayudar a quien ataca, y dan menos tiempo para remontar. Es una suposición razonable: habrá que esperar a los datos del primer año.']]]},
ejercicios:[
{p:'Un remate sale a 426 km/h. ¿Cuántos metros por segundo son?',r:118.3,u:'m/s',tol:.2,pista:'Divide entre 3,6.',sol:'426 / 3,6 = **118,3 m/s**. Al llegar al rival va mucho más lento.'},
{p:'¿Cuántos puntos puede tener como máximo un partido de tres sets que acaben todos 21-19?',r:120,u:'puntos',tol:0,pista:'Cuarenta por set.',sol:'40 × 3 = **120 puntos**.'},
{p:'¿Y tres sets que acaben 15-13?',r:84,u:'puntos',tol:0,pista:'Veintiocho por set.',sol:'28 × 3 = **84 puntos**, un 30 % menos.'}],
abierta:{p:'¿Te parece buena idea pasar de 21 a 15 puntos? Razona con ventajas e inconvenientes.',
rubrica:['Cito razones de quien lo propone.','Pienso en jugadores distintos.','Señalo qué datos faltan.','Doy una opinión matizada.'],
modelo:'La federación lo defiende porque habrá más finales igualados, partidos más cortos y previsibles, y menos cansancio. Me parecen motivos sensatos, sobre todo el último: el calendario es largo y las lesiones abundan. Además, un espectador nuevo entiende mejor un set que llega pronto a su momento decisivo. También veo pérdidas. El bádminton individual tiene una parte de desgaste que me gusta: quien va perdiendo puede ganar por insistir, y con quince puntos hay menos tiempo para eso. Creo que perjudicará a quienes empiezan lentos o basan su juego en el físico, y favorecerá a quienes atacan desde el primer punto. Digo «creo» porque nadie tiene aún una temporada completa al máximo nivel. Me gustaría ver tres datos dentro de un año: la duración media, el número de remontadas y las lesiones. Si bajan las lesiones, me compensa. Si solo bajan las remontadas, no tanto. Mientras tanto, en mi club haríamos una prueba de dos meses antes de cambiar la liga interna. Es gratis y evita discusiones.'},
resumen:['El volante sale muy rápido y se frena enseguida.','Si toca el suelo, acaba el punto.','Desde el 4 de enero de 2027 se juega a 15 puntos por set.','El saque va por debajo de 1,15 metros.','En dobles se ataca en fila y se defiende en paralelo.','Los récords de remate en prueba no son de partido.'],
vocabulario:[['Volante','Proyectil de corcho y plumas.'],['Clear','Globo profundo.'],['Smash','Remate hacia abajo.'],['Drive','Golpe plano y rápido.'],['Dejada','Golpe que cae cerca de la red.'],['All England','Torneo inglés que se juega desde 1899.']],
test:[
['¿Por qué se frena tanto el volante?',['Porque pesa mucho','Por la resistencia de las plumas','Por la red'],1,'Ofrecen mucha superficie al aire.'],
['¿Qué cambia el 4 de enero de 2027?',['Los sets pasan a 15 puntos','Se permite un bote','La red baja'],0,'Antes eran 21.'],
['¿Cómo se coloca una pareja al atacar?',['En paralelo','Los dos en la red','Uno delante y otro detrás'],2,'En defensa, en paralelo.'],
['¿Cuántos intentos de saque hay?',['Dos','Uno','Tres'],1,'Si fallas, es punto rival.'],
['¿Qué es un remate en «prueba»?',['Uno medido fuera de un partido','Uno fallado','El primero del set'],0,'No se compara con los de competición.'],
['¿En qué Juegos debutó con medallas?',['En Londres 1948','En Seúl 1988','En Barcelona 1992'],2,'Con cuatro pruebas.']],
fuentes:[
['Wikipedia. Bádminton','https://en.wikipedia.org/wiki/Badminton'],
['BWF (2026). Aprobado el sistema de 3 sets a 15 puntos','https://bwfbadminton.com/news-single/2026/04/25/bwf-members-approve-3x15-scoring-system'],
['Wikipedia. El volante','https://en.wikipedia.org/wiki/Shuttlecock'],
['Badminton Sensei. Los remates más rápidos','https://badmintonsensei.com/blog/fastest-badminton-smash'],
['Wikipedia. Mundial de bádminton de 2026','https://en.wikipedia.org/wiki/2026_BWF_World_Championships']]})

ampliar('04.07',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué el saque de tenis de mesa tiene que verse?',
clave:'Porque el efecto engaña. Si el rival no ve cómo golpeas, no puede saber cómo gira la pelota, y el punto acaba antes de empezar. Las reglas obligan a **lanzarla hacia arriba y mostrarla** para que haya juego.',
objetivos:['Aplicar las reglas del saque.','Distinguir topspin y corte.','Entender la importancia de los tres primeros golpes.','Conocer a los campeones por equipos.'],
requiere:[],abre:['04.08'],
origen:[
'Nació en la **Inglaterra victoriana** como juego de sobremesa. Se usaban libros como red y tapas de cajas como palas.[^1] La pelota de **celuloide** llegó hacia 1901 y le dio su bote.',
'La federación internacional y el primer Mundial son de **1926**.[^1] En los años cincuenta, Japón introdujo la **esponja** bajo la goma y el juego se volvió mucho más rápido. En 1971, la visita de un equipo estadounidense a China ayudó a acercar a los dos países: fue la *diplomacia del ping-pong*. Es olímpico desde **1988**.'],
hitos:[[1901,'Se empieza a usar la pelota de celuloide.'],[1926,'Federación internacional y primer Mundial.'],[1952,'Japón gana el Mundial individual con pala de esponja.'],[1971,'Diplomacia del ping-pong.'],[1988,'Entra en los Juegos.'],[2000,'La pelota pasa de 38 a 40 milímetros.'],[2001,'Los sets bajan de 21 a 11 puntos.']],
reglas:[
{t:'Mesa y pelota',p:['La mesa mide **2,74 × 1,525 metros** y está a 76 centímetros del suelo. La red tiene 15,25 centímetros. La pelota es de **40 milímetros**.[^1] Pesa unos 2,7 gramos.']},
{t:'Puntuación',p:['Cada set es a **11 puntos**, con dos de diferencia. Se juega al mejor de cinco o de siete.[^1] Cada jugador saca **dos veces seguidas**. Desde el 10-10 se alterna en cada punto.']},
{t:'El saque',p:[{pasos:[['Palma abierta','la pelota descansa quieta'],['Lanzamiento','sube al menos 16 centímetros, sin efecto'],['Golpe','cuando ya baja'],['Botes','primero en tu lado y luego en el otro']]},'La pelota debe estar por encima de la mesa, por detrás de la línea de fondo y **a la vista** del rival todo el tiempo.[^1] Si toca la red y cae bien, se repite.']},
{t:'El juego y los dobles',p:['Después del saque, la pelota bota solo en el campo rival. **No se puede volear**: hay que dejarla botar. Tocar la mesa con la mano libre es punto en contra. En dobles, los compañeros golpean **por turnos** y el saque va en diagonal.']}],
tecnica:[
{t:'Posición',p:['Pies separados, peso delante, pala a la altura de la mesa. Entre golpes se vuelve a esa postura. Quien tiene los pies parados llega con el brazo y falla.']},
{t:'Dos familias de efecto',p:[{lista:['**Topspin:** se roza la pelota hacia arriba y adelante. Cae antes y sale rápida del bote.','**Corte:** se roza por debajo. Al tocar la goma rival, tiende a ir a la red.']},'Contra un corte hay que levantar. Contra un topspin, cerrar la pala. Más en [[04.08]].']},
{t:'Bloqueo y flip',p:['El **bloqueo** usa la fuerza del otro: pala cerrada y sin gesto. El **flip** ataca una pelota corta sobre la mesa con un giro de muñeca.']}],
tactica:[
{t:'Los tres primeros golpes',p:['Saque, resto y tercer golpe deciden gran parte de los puntos. Un saque corto con corte invita a un resto levantado. Ahí espera el topspin.']},
{t:'Buscar el codo',p:['El peor sitio para recibir es el **codo de la mano de la pala**: no es derecha ni revés. Una bola rápida ahí obliga a decidir y estorba más que una a la esquina.']}],
competiciones:[
{n:'Mundial individual y por parejas',q:'Años impares.',c:'Cada dos años'},
{n:'Mundial por equipos',q:'64 selecciones por categoría en 2026, en Londres.[^2]',c:'Años pares'},
{n:'Juegos Olímpicos',q:'Individual, mixto y por equipos.',c:'Cada cuatro años'},
{n:'WTT y Copa del Mundo',q:'Circuito profesional.',c:'Cada año'}],
cifras:[
{n:'Mesa',v:'2,74 × 1,525 m',d:'A 76 cm del suelo.',f:1},
{n:'Pelota',v:'40 mm',d:'Desde octubre de 2000.',f:1},
{n:'Set',v:'11 puntos',d:'Con dos de diferencia.',f:1},
{n:'Lanzamiento del saque',v:'16 cm',d:'Como mínimo, hacia arriba.',f:1}],
vigentes:[
{n:'Campeona del mundo por equipos masculinos',v:'China',d:'2026, en Londres. Ganó la final a Japón.',f:3,revisada:'2026-12-31'},
{n:'Campeona del mundo por equipos femeninos',v:'China',d:'2026, en Londres. Séptimo título seguido.',f:4,revisada:'2026-12-31'}],
practica:{t:'Todos los restos a la red',p:['Un rival te saca siempre lo mismo: corto y con mucho corte. Devuelves cinco seguidos a la red.'],preguntas:[
['¿Qué está pasando?',['El giro hacia atrás empuja la pelota **hacia abajo** al tocar tu goma. Con la pala vertical, va a la red.']],
['¿Qué pruebas?',['Abrir la pala, tocar por debajo y acompañar hacia delante: un corte sobre otro corte, corto.','Miraría también su pala **en el contacto**, no al final. Muchos hacen un gesto de engaño después de golpear.']]]},
ejercicios:[
{p:'Una pelota va a 20 m/s y recorre 2,8 metros. ¿Cuántos segundos tarda?',r:.14,u:'s',tol:.002,pista:'Divide.',sol:'2,8 / 20 = **0,14 segundos**.'},
{p:'Con sets a 11 y saques de dos en dos, ¿cuántas veces ha sacado cada uno con 6-6?',r:6,u:'saques',tol:0,pista:'Han jugado doce puntos.',sol:'**6 saques** cada uno.'},
{p:'Ganas 14 de 24 puntos con tu saque. ¿Qué porcentaje es?',r:58.3,u:'%',tol:.1,pista:'Divide.',sol:'14 / 24 = **58,3 %**.'}],
abierta:{p:'Diseña una liguilla de tenis de mesa para un instituto con dos mesas y veinticuatro alumnos.',
rubrica:['Todos juegan varias veces.','Calculo tiempos.','Hay tareas para quien espera.','Adapto el nivel.'],
modelo:'Con dos mesas solo juegan cuatro a la vez, así que el problema real son los veinte que esperan. Haría seis grupos de cuatro, mezclando niveles conocidos. Dentro de cada grupo, todos contra todos: seis partidos. Son treinta y seis en total. Si cada uno es a dos sets cortos de siete puntos, dura unos cinco minutos con el cambio. Con dos mesas salen noventa minutos, es decir, dos recreos largos o dos clases. Mientras un grupo juega, otro arbitra y apunta. Aprenden las reglas del saque mejor arbitrando que escuchándome. Los demás practican contra la pared o en pupitres juntos con una cuerda de red. Después haría tres niveles según los resultados y repetiría, para que los partidos sean igualados. Quien empieza de cero puede sacar sin lanzar la pelota la primera semana. La segunda, ya no. Al final no premiaría solo al campeón: también a quien más haya mejorado entre la primera fase y la segunda. Es fácil de medir y mantiene a la gente interesada hasta el último día.'},
resumen:['El saque debe lanzarse hacia arriba y quedar a la vista.','Los sets son a 11 con dos de diferencia.','No se puede golpear sin que bote.','El corte tira la pelota hacia la red.','Los tres primeros golpes deciden mucho.','El codo es un buen lugar al que atacar.'],
vocabulario:[['Topspin','Golpe con giro hacia delante.'],['Corte','Golpe con giro hacia atrás.'],['Bloqueo','Devolver usando la fuerza del rival.'],['Flip','Ataque a una pelota corta sobre la mesa.'],['Tercer golpe','El que hace quien ha sacado tras el resto.'],['Esponja','Capa blanda bajo la goma.']],
test:[
['¿Cuánto debe subir la pelota en el saque?',['Nada','Al menos 16 centímetros','Un metro'],1,'Y se golpea cuando baja.'],
['¿A cuántos puntos es un set?',['A 11','A 15','A 21'],0,'Desde 2001.'],
['¿Se puede volear?',['Sí','Solo en dobles','No'],2,'La pelota debe botar en tu lado.'],
['Devuelves un corte con la pala vertical. ¿Dónde va?',['Muy alta','A la red','Hacia atrás'],1,'El giro la empuja hacia abajo.'],
['¿Dónde molesta más una bola rápida?',['En el codo de la pala','En la derecha abierta','Fuera de la mesa'],0,'Obliga a elegir entre derecha y revés.'],
['¿Cómo se golpea en dobles?',['Golpea quien llegue','Siempre el mismo','Por turnos'],2,'Es obligatorio.']],
fuentes:[
['Wikipedia. Tenis de mesa','https://en.wikipedia.org/wiki/Table_tennis'],
['Wikipedia. Mundial por equipos de 2026','https://en.wikipedia.org/wiki/2026_World_Team_Table_Tennis_Championships'],
['Olympics.com (2026). China gana los dos títulos por equipos','https://www.olympics.com/en/news/world-team-table-tennis-china-beat-japan-title'],
['Belt and Road Portal (2026). Séptimo título femenino seguido de China','https://eng.yidaiyilu.gov.cn/p/0M5VR6IB.html']]})

ampliar('04.08',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué una misma pala lleva una goma negra y otra de color?',
clave:'Para que el rival sepa **con qué lado le pegas**. Hay gomas que agarran la pelota y otras que casi no lo hacen. Con dos lados iguales de color, adivinar el efecto era una lotería. Entender las gomas es media comprensión de este deporte.',
objetivos:['Distinguir cuatro tipos de goma.','Explicar cómo un picos largos «invierte» el efecto.','Comparar empuñaduras.','Calcular giros y velocidades.'],
requiere:['04.07'],abre:['04.13'],
desarrollo:[
{t:'De qué está hecha una pala',p:['La madera debe ser natural al menos en un **85 %** de su grosor. Puede llevar capas finas de carbono o vidrio.[^1] Encima se pega una **goma**, normalmente con **esponja** debajo.','Desde **1986** los dos lados deben tener colores distintos.[^2] Hasta 2021 eran rojo y negro. Ahora un lado es **negro** y el otro puede ser rojo, azul, verde, rosa o violeta.[^3]']},
{t:'Cuatro tipos de goma',p:[{tabla:{cab:['Goma','Agarre','Uso'],filas:[['Lisa o invertida','Mucho','Topspin y ataque'],['Picos cortos','Medio','Golpe rápido y bloqueo'],['Picos largos','Muy poco','Defensa y engaño'],['Antiefecto','Casi nada','Frenar y confundir']],pie:'Los cuatro tipos más comunes, [^2].'}},'La mayoría juega con goma lisa en los dos lados.']},
{t:'Por qué los picos largos «invierten»',p:['Al recibir un topspin, una goma lisa agarra la pelota y **cambia su giro**. Los picos largos se doblan y casi no la agarran, así que la pelota **sigue girando como venía**. Vista desde el otro lado, ese mismo giro es un corte.[^2]','La goma no crea efecto: te devuelve el tuyo. Por eso, contra picos largos, un golpe flojo y sin efecto vuelve también sin él.']},
{t:'Cuánto gira la pelota',p:['En un estudio reciente, el flip de revés giraba de media a unas **120 vueltas por segundo**, y su versión al contrario, de derecha, a unas 77.[^4] Son más de 7.000 vueltas por minuto en el primer caso.','Con tanto giro, la trayectoria se curva en menos de tres metros de mesa.']},
{t:'Leer el efecto',p:[{lista:['**El gesto en el contacto:** hacia arriba, hacia abajo o de lado.','**El sonido:** un roce suena menos que un golpe seco.','**La marca:** si se ve girar el logotipo, hay poco efecto.','**El vuelo:** el topspin cae; el corte flota.']},'Fíjate en la pala solo durante el contacto. Lo que hace después suele ser teatro.']},
{t:'Dos maneras de coger la pala',p:['La **europea** o clásica se parece a dar la mano. Sirve igual de bien para derecha y revés. La **lapicero** se coge como un bolígrafo, con mucha movilidad de muñeca en saques y juego corto. Su punto débil era el revés, hasta que se empezó a golpear también con la cara trasera.','Hoy domina la clásica, aunque ha habido campeones olímpicos con las dos.']},
{t:'Cambios para frenar el juego',p:['La pelota pasó de 38 a **40 milímetros** en 2000 para hacerla más lenta y visible. En 2007-2008 se prohibieron los **pegamentos rápidos** con disolventes, por salud.[^2] Los fabricantes respondieron con gomas ya tensadas. El material y las normas llevan décadas persiguiéndose.']}],
debate:{probado:['Las palas deben llevar dos colores distintos desde 1986.','Los picos largos conservan gran parte del giro que reciben.','La pelota mide 40 milímetros desde octubre de 2000.'],
discutido:[['¿Son injustas las gomas antiefecto?',['Quien empieza suele pensar que hacen trampa. Son legales y están en una lista autorizada, y tienen debilidades claras contra bolas sin efecto. La pregunta es si alejan a los principiantes.']],['¿Importa más la pala o las horas?',['Una goma muy rápida castiga a quien aún no controla. La mayoría de los entrenadores recomienda material medio durante los primeros años. Las marcas, lógicamente, cuentan otra historia.']]]},
practica:{t:'Una rival con picos largos',p:['Atacas fuerte su revés, que es negro con picos. Tus propios golpes vuelven y acaban en la red.'],preguntas:[
['¿Qué ocurre?',['Tu topspin vuelve como **corte**. Cuanto más efecto pones, más te llega.']],
['¿Qué haces?',['Alternaría: una bola con poco efecto al revés y el topspin a su derecha, donde la goma es lisa. Cuando vuelva cortada, la levantaría suave.','Y vigilaría si **gira la pala**. Los colores están para eso.']]]},
ejercicios:[
{p:'Una pelota gira a 120 vueltas por segundo. ¿Cuántas da en 0,15 segundos?',r:18,u:'vueltas',tol:0,pista:'Multiplica.',sol:'120 × 0,15 = **18 vueltas** de un lado a otro de la mesa.'},
{p:'¿Cuántas vueltas por minuto son 120 por segundo?',r:7200,u:'rpm',tol:0,pista:'Por sesenta.',sol:'120 × 60 = **7.200**.'},
{p:'Una pelota de 40 mm gira a 100 vueltas por segundo. ¿A qué velocidad va un punto de su ecuador?',r:12.57,u:'m/s',tol:.05,pista:'π × diámetro × vueltas.',sol:'3,1416 × 0,04 × 100 = **12,6 m/s**.'}],
abierta:{p:'Explica a un principiante qué pala comprar con cuarenta euros y por qué.',
rubrica:['Priorizo el control.','Explico la goma y la esponja.','Desaconsejo algo con razones.','Añado cuidados básicos.'],
modelo:'Compra una pala sencilla de marca conocida, con goma lisa en los dos lados, que en la descripción ponga «control» o «allround». La esponja, fina o media, de un milímetro y medio o poco más. Una esponja gorda empuja mucho la pelota, y al principio eso significa que se te va larga sin que sepas por qué. Con una pala tranquila, si la bola sale mal, el error es tuyo y puedes corregirlo. Evita tres cosas. Las palas de supermercado con goma dura, porque no agarran y no aprenderás a dar efecto. Las de carbono, porque son para quien ya tiene el gesto. Y las gomas de picos, porque esconden tus fallos en vez de enseñártelos. Con lo que te sobre, compra una funda y media docena de pelotas de tres estrellas. Limpia la goma con agua y un paño después de jugar y no la dejes al sol en el coche. Al cabo de un año, si juegas dos veces por semana, notarás que resbala. Entonces cambia la goma, no la pala entera.'},
resumen:['Los dos colores indican qué goma golpea.','La goma lisa agarra y crea efecto.','Los picos largos devuelven el giro que reciben.','El efecto se lee en el contacto, no después.','La empuñadura clásica es la más usada.','Las normas han intentado frenar y ver mejor el juego.'],
vocabulario:[['Goma lisa','La que lleva los picos hacia dentro.'],['Picos largos','Goma flexible que casi no agarra.'],['Antiefecto','Goma lisa y resbaladiza.'],['Lapicero','Empuñadura parecida a coger un bolígrafo.'],['Giro','Vueltas que da la pelota por segundo.']],
test:[
['¿Para qué sirven los dos colores?',['Para decorar','Para saber qué goma golpea','Para pesar menos'],1,'Es obligatorio desde 1986.'],
['¿Qué hacen los picos largos con un topspin?',['Lo devuelven como corte','Lo duplican','Lo anulan siempre'],0,'La pelota sigue girando igual.'],
['¿Qué goma agarra más?',['La antiefecto','La de picos largos','La lisa'],2,'Es la más común.'],
['¿Cuándo hay que mirar la pala rival?',['Después del golpe','En el contacto','Antes del punto'],1,'Lo demás puede ser engaño.'],
['¿Por qué creció la pelota en 2000?',['Para hacer el juego más lento y visible','Para gastar menos','Para que pesara el doble'],0,'Pasó de 38 a 40 milímetros.'],
['¿Qué conviene a un principiante?',['Carbono y esponja gruesa','Picos largos','Una pala de control'],2,'Así aprende el gesto.']],
fuentes:[
['Wikipedia. La pala de tenis de mesa','https://en.wikipedia.org/wiki/Table_tennis_racket'],
['Wikipedia. Gomas de tenis de mesa','https://en.wikipedia.org/wiki/Table_tennis_rubber'],
['Wikipedia. Tenis de mesa','https://en.wikipedia.org/wiki/Table_tennis'],
['Estudio sobre el flip de derecha al contrario (arXiv, 2026)','https://arxiv.org/pdf/2601.07363']]})

ampliar('04.09',{
tipo:'deporte',minutos:40,
pregunta:'¿Por qué hay que calentar la pelota antes de jugar a squash?',
clave:'Porque fría casi no bota. La pelota de squash es de goma blanda y solo rebota bien cuando **los golpes la calientan**. Dos personas comparten la misma pista, así que el deporte va de dos cosas: dominar el centro y **dejar sitio** al otro.',
objetivos:['Explicar qué golpes son válidos.','Entender la «T» y el juego en largo.','Distinguir *let* y *stroke*.','Cuidar ojos y corazón.'],
requiere:[],abre:[],
origen:[
'Viene del juego de **rackets**, que se practicaba en las prisiones de Londres. Hacia **1830**, en el colegio de **Harrow**, los alumnos vieron que una pelota pinchada, que se aplastaba contra la pared, daba más variedad. De ahí el nombre: *to squash* es aplastar.[^1]',
'Se extendió por colegios, clubes y bases militares del Imperio británico. Por eso arraigó en **Pakistán, Egipto, la India o Australia**. Pakistán dominó los años ochenta y noventa con Jahangir y Jansher Khan. Hoy manda **Egipto**. Será olímpico por primera vez en **Los Ángeles 2028**.[^1]'],
hitos:[[1830,'Los alumnos de Harrow usan pelotas pinchadas.'],[1864,'Primeras pistas propias en Harrow.'],[1967,'Se funda la federación internacional.'],[1976,'Primer Mundial individual masculino.'],[1981,'Jahangir Khan empieza una racha de más de cinco años sin perder.'],[2028,'Debut olímpico previsto en Los Ángeles.']],
reglas:[
{t:'La pista',p:['Mide **9,75 × 6,40 metros**, con cuatro paredes.[^1] En la frontal hay una chapa abajo, el *tin*, que suena si fallas. Una línea alta marca el límite. Las líneas del suelo solo cuentan en el saque.']},
{t:'Un golpe bueno',p:['La pelota debe tocar la **pared frontal** por encima de la chapa y por debajo de la línea superior, antes de botar. Puede ir antes a las laterales. El otro tiene que devolverla antes del **segundo bote**.[^1]']},
{t:'Puntuación',p:['Sets a **11 puntos** con dos de diferencia, normalmente al mejor de cinco. Puntúa quien gana el intercambio, saque o no.[^1]']},
{t:'Dejar sitio: let y stroke',p:['Después de golpear debes **apartarte**. Si el rival no puede jugar y habría llegado, el árbitro repite el punto: es un *let*. Si le has impedido un golpe claramente bueno, le da el punto: es un *stroke*. Si no iba a llegar, no hay nada.']}],
tecnica:[
{t:'Gesto compacto',p:['La muñeca se mantiene firme y la pala va abierta, con algo de corte. El gesto es **corto** por seguridad: hay alguien a dos metros. Se golpea de lado, con la rodilla doblada.']},
{t:'El drive pegado a la pared',p:['Es el golpe básico. La pelota va a la pared frontal y vuelve **paralela y pegada** a la lateral hasta el fondo. Si se queda a cinco centímetros del cristal, casi no se puede golpear bien.']},
{t:'Cortos y globos',p:['La **dejada** muere en la esquina delantera. El *boast* va primero a la pared lateral. El **globo** alto da tiempo para recuperar el centro.']}],
tactica:[
{t:'Dominar la T',p:['La **T** es el cruce de líneas en el centro. Desde allí se llega a todo. El plan clásico es mandar al rival al fondo, ocupar la T y esperar una pelota corta.[^1]']},
{t:'Largo antes que corto',p:['Una dejada desde atrás, con el rival en la T, le regala el punto. Primero se le mueve hacia el fondo y después se juega delante.']}],
competiciones:[
{n:'Mundial individual',q:'Hombres y mujeres, en la misma sede desde hace años.',c:'Cada año'},
{n:'Circuito PSA',q:'Torneos profesionales.',c:'De septiembre a junio'},
{n:'British Open',q:'Torneo histórico, apodado el Wimbledon del squash.',c:'Cada año'},
{n:'Juegos Olímpicos',q:'Primera vez en 2028.',c:'Cada cuatro años'}],
cifras:[
{n:'Pista',v:'9,75 × 6,40 m',d:'Con 5,64 de altura mínima.',f:1},
{n:'Pelota',v:'23 a 25 g',d:'Y unos 40 mm de diámetro.',f:1},
{n:'Set',v:'11 puntos',d:'Puntúa quien gana el intercambio.',f:1},
{n:'Gasto',v:'600 a 1.000 kcal/h',d:'Estimación, según nivel e intensidad.',f:1}],
vigentes:[
{n:'Campeón del mundo',v:'Mostafa Asal',d:'2026, en Guiza. Egipto. Segundo título.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo',v:'Amina Orfi',d:'2026, en Guiza. Egipto. Con 18 años, la más joven.',f:2,revisada:'2026-12-31'}],
practica:{t:'Vuelta al squash a los 48',p:['Un antiguo jugador lleva doce años sin hacer deporte. Quiere retarse con un compañero el jueves.',{nota:'El squash sube las pulsaciones muy deprisa. Si eres mayor de cuarenta y llevas tiempo parado, o tienes tensión alta, antecedentes o dolor en el pecho al esforzarte, habla antes con tu médico. Dolor en el pecho, falta de aire o mareo jugando: para y llama al 112.'}],preguntas:[
['¿Es buena idea?',['No de golpe. Empezaría con tres o cuatro semanas de caminar rápido, bici o carrera suave, y peloteos sin contar puntos.']],
['¿Qué lleva en la bolsa?',['**Gafas de protección** de policarbonato. La pelota cabe en la órbita del ojo. También zapatillas de suela clara y una pelota que bote más, de punto azul o rojo.']]]},
ejercicios:[
{p:'La pista mide 9,75 × 6,40 metros. ¿Cuántos metros cuadrados son?',r:62.4,u:'m²',tol:.1,pista:'Multiplica.',sol:'**62,4 metros cuadrados** para dos personas.'},
{p:'La final femenina del Mundial de 2026 duró 106 minutos y tuvo 98 puntos. ¿Cuántos segundos por punto, con pausas?',r:64.9,u:'s',tol:.3,pista:'106 × 60 entre 98.',sol:'6.360 / 98 = **64,9 segundos**, contando descansos.'},
{p:'Si la pelota va de la pared frontal al fondo y vuelve, ¿cuántos metros recorre?',r:19.5,u:'m',tol:.05,pista:'Dos largos.',sol:'9,75 × 2 = **19,5 metros**.'}],
abierta:{p:'Explica la diferencia entre let, stroke y nada con tres escenas inventadas.',
rubrica:['Cada escena es clara.','Explico por qué se decide así.','Menciono la seguridad.','El lenguaje es sencillo.'],
modelo:'Escena uno. Marta golpea y se queda quieta. Su rival, Inés, va hacia la pelota y choca con ella. Habría llegado, aunque con esfuerzo. El árbitro dice *let* y se repite, porque nadie sabe cómo habría acabado. Escena dos. Marta golpea mal y la pelota le vuelve al cuerpo, al centro de la pista. Inés está detrás, con la raqueta lista y la pared frontal entera delante. Si golpea, le da a Marta. Por seguridad no lo hace y levanta la mano. El árbitro dice *stroke* y le da el punto a Inés. Es justo: tenía un golpe ganador y la otra se lo tapaba. Escena tres. Marta hace una dejada perfecta. Inés está en el fondo, arranca tarde, roza a Marta y pide que se repita. El árbitro dice que no, porque no habría llegado ni con la pista vacía. El punto es de Marta. Entre amigos no hay árbitro, así que usamos una regla mejor: si dudas de que alguien pueda recibir un golpe, para. Se repite y nadie pierde un diente.'},
resumen:['La pelota necesita calor para botar.','Todo golpe debe llegar a la pared frontal.','La T es el mejor sitio para esperar.','Primero se juega largo y después corto.','Hay que apartarse tras golpear.','Las gafas protegen de una lesión grave.'],
vocabulario:[['T','Cruce de líneas en el centro.'],['Tin','Chapa inferior de la pared frontal.'],['Let','Punto que se repite por una interferencia.'],['Stroke','Punto concedido por impedir un golpe.'],['Boast','Golpe que toca antes la pared lateral.'],['Drive','Golpe largo y pegado a la pared.']],
test:[
['¿Dónde debe llegar siempre la pelota?',['Al cristal trasero','A la pared frontal','Al techo'],1,'Antes de botar en el suelo.'],
['¿Dónde conviene esperar?',['En la T','En el fondo','En la esquina'],0,'Desde allí se llega a todo.'],
['Impides un golpe claramente bueno. ¿Qué se pita?',['Nada','Let','Stroke'],2,'El punto es para el rival.'],
['¿Por qué se calienta la pelota?',['Para que pese menos','Para que bote','Para que brille'],1,'La goma fría casi no rebota.'],
['¿Qué protección es más importante?',['Las gafas','Las rodilleras','Los guantes'],0,'La pelota puede entrar en la órbita.'],
['¿Cuándo debuta en los Juegos?',['En 1992','En 2024','En 2028'],2,'En Los Ángeles.']],
fuentes:[
['Wikipedia. Squash','https://en.wikipedia.org/wiki/Squash_(sport)'],
['PSA (2026). Orfi y Asal, campeones del mundo','https://www.psasquashtour.com/featured-news/orfi-asal-crowned-2026-psa-world-champions-historic-night/']]})

ampliar('04.10',{
tipo:'deporte',minutos:50,
pregunta:'¿Cómo puede un mismo deporte jugarse con la mano, con pala y con cesta?',
clave:'La pelota vasca no es un juego, sino una **familia**. Casi todas sus especialidades comparten una idea: lanzar la pelota contra un **frontis** de modo que el rival no pueda devolverla antes del segundo bote. Cambian la herramienta, la pelota y el largo del frontón.',
objetivos:['Explicar las reglas comunes del frontón.','Distinguir frontón corto, largo y trinquete.','Conocer el saque y el papel de la pared izquierda.','Situar sus campeonatos.'],
requiere:[],abre:['04.11'],
origen:[
'Los juegos de pelota fueron muy populares en la Europa medieval. En Francia se jugaba en recintos cerrados, antepasados de los **trinquetes**. En el País Vasco, Navarra y La Rioja se mantuvieron mientras desaparecían en otros lugares.[^1]',
'A finales del **siglo XIX** se consolidaron las especialidades actuales contra una pared: mano, pala, remonte y cesta punta. Los emigrantes las llevaron a América.[^1] Fue olímpica en **París 1900** y de exhibición en 1924, 1968 y 1992.[^1]'],
hitos:[[1900,'Aparece en los Juegos de París.'],[1904,'Juanito Moya inventa el remonte.'],[1940,'Primer campeonato manomanista.'],[1952,'Primer Mundial, en San Sebastián.'],[1992,'Exhibición en Barcelona.'],[2026,'Euskadi compite por primera vez en un Mundial con selección propia.']],
reglas:[
{t:'El frontón',p:['Tiene un **frontis** delante, una **pared izquierda** larga y, a menudo, una pared de rebote atrás. El lado derecho queda abierto al público. El ancho es de unos diez metros.[^1]',{tabla:{cab:['Cancha','Largo','Se juega a'],filas:[['Corta','30 m','Frontenis, goma'],['Corta','36 m','Mano, pala corta'],['Larga','54 m','Cesta punta, remonte'],['Trinquete','28,5 m','Mano, xare, goma']],pie:'Canchas habituales, [^1].'}}]},
{t:'El tanto',p:['La pelota se golpea al aire o **tras un solo bote**. Debe dar en el frontis por encima de una chapa metálica, a un metro del suelo, y botar dentro de la cancha. Si no lo hace, el tanto es del rival. La pared izquierda y el rebote **son juego**.']},
{t:'El saque',p:['Quien saca hace botar la pelota y la lanza al frontis. Debe caer entre dos líneas del suelo. En mano, entre el cuadro **cuatro y el siete**.[^2] Quien gana el tanto, saca el siguiente. Un saque que no se devuelve es un tanto directo.']},
{t:'Equipos y marcador',p:['Se juega uno contra uno o por parejas, con un **delantero** y un **zaguero**. Van de **azul y colorado**. A mano, los partidos profesionales son a **22 tantos**.[^2] En otras especialidades el total cambia.']}],
tecnica:[
{t:'Golpear al aire o a bote',p:['**De aire** se quita tiempo al rival. **A bote** hay más control. La volea o *sotamano*, por debajo, da mucha fuerza. El *gancho*, por arriba y cerca, sirve para rematar.']},
{t:'Las dos manos y los dos lados',p:['En mano hay que golpear con **ambas manos**. La izquierda se usa junto a la pared. En cesta punta, todos juegan con la derecha.']},
{t:'El cuerpo antes que el brazo',p:['Se golpea de lado, con las piernas flexionadas, y la cadera gira antes que el hombro. Llegar colocado vale más que la fuerza.']}],
tactica:[
{t:'Pegado a la pared',p:['La pelota arrimada a la **pared izquierda** es la más difícil de devolver: el rival casi no puede meter el brazo. Es parecido al golpe básico del squash, en [[04.09]].']},
{t:'Delantero y zaguero',p:['El **zaguero** aguanta el peloteo largo y busca alejar al rival. El **delantero** espera la ocasión para rematar con un gancho, una dejada o un *dos paredes*. El zaguero gana el partido sin salir en los resúmenes.']}],
competiciones:[
{n:'Manomanista',q:'Mano individual profesional. La final de 2026 fue en Pamplona.[^3]',c:'Cada primavera'},
{n:'Parejas y Cuatro y Medio',q:'Los otros dos grandes campeonatos de mano.',c:'Invierno y otoño'},
{n:'Campeonato del Mundo',q:'Selecciones y varias especialidades. En 2026, en Argentina y Uruguay.[^4]',c:'Cada cuatro años'},
{n:'Torneos de cesta punta',q:'Verano en Euskadi y Francia; temporada larga en Florida.',c:'Cada año'}],
cifras:[
{n:'Frontón corto',v:'36 m',d:'El de mano.',f:1},
{n:'Frontón largo',v:'54 m',d:'El de cesta punta.',f:1},
{n:'Partido a mano',v:'22 tantos',d:'En categoría profesional.',f:2},
{n:'Medallas de España en 2026',v:'18',d:'Siete de oro, en el Mundial.',f:4}],
vigentes:[
{n:'Campeón manomanista',v:'Darío Gómez',d:'2026. Ganó 22-6 a Iñaki Artola.',f:3,revisada:'2026-12-31'},
{n:'Campeones de parejas a mano',v:'Laso y Albisu',d:'2026. Ganaron 22-16 a Altuna y Ezkurdia.',f:5,revisada:'2026-12-31'},
{n:'Primera del medallero mundial',v:'España',d:'2026. Siete oros. Euskadi logró cuatro.',f:4,revisada:'2026-12-31'}],
practica:{t:'La mano hinchada',p:['Un chico de quince años juega tres partidos a mano en una semana. Tiene la palma hinchada y dos dedos dormidos.',{nota:'Hormigueo, dedos fríos o pálidos, o dolor fuerte al cerrar la mano no son «parte del juego». Hay que dejar de jugar y que lo vea un médico.'}],preguntas:[
['¿Puede seguir con más esparadrapo?',['No. Los **tacos** reparten el golpe, pero no arreglan una lesión. Los golpes repetidos pueden dañar vasos y nervios.']],
['¿Cómo organizarías su semana?',['Descanso hasta que lo valoren. Después, un solo partido semanal y el resto con pelota más blanda, con pala o trabajo físico.','A esa edad hay tiempo de sobra.']]]},
ejercicios:[
{p:'Una pelota va a 90 km/h y recorre 36 metros. ¿Cuántos segundos tarda sin contar que se frena?',r:1.44,u:'s',tol:.02,pista:'90 km/h son 25 m/s.',sol:'36 / 25 = **1,44 segundos**.'},
{p:'Un partido acaba 22-16. ¿Qué porcentaje de tantos ganó el vencedor?',r:57.9,u:'%',tol:.1,pista:'22 entre 38.',sol:'22 / 38 = **57,9 %**.'},
{p:'¿Cuántas veces cabe, a lo largo, una pista de squash de 9,75 metros en un frontón de 54?',r:5.54,u:'veces',tol:.02,pista:'Divide.',sol:'54 / 9,75 = **5,5 veces**.'}],
abierta:{p:'¿Cómo presentarías la pelota vasca a alguien que solo conoce el tenis?',
rubrica:['Busco un parecido útil.','Explico la pared.','Menciono que es una familia de juegos.','Evito tópicos.'],
modelo:'Te pediría que imaginaras un partido de tenis en el que doblamos la pista por la red y los dos quedamos en el mismo lado. En lugar de pasar la pelota a tu campo, los dos la tiramos contra una pared enorme. Tú la devuelves cuando vuelve, y yo intento que no puedas. Con eso ya sabes la mitad. La otra mitad está a la izquierda: una pared muy larga que también cuenta. Si consigo que la pelota vuelva pegada a ella, no podrás meter el brazo. Ese es nuestro tiro a la línea. Ahora viene lo que no tiene el tenis. Puedes jugar con la mano, con una pala de madera, con una raqueta o con una cesta que recoge la pelota y la lanza a velocidades tremendas. Cada herramienta pide un frontón de distinto tamaño. No son variantes menores: hay profesionales de cada una que casi nunca juegan a otra. Y no es folclore. En muchos pueblos el frontón es el sitio donde los niños pasan la tarde. Empezaríamos hoy con una pala y pelota de goma, que es lo que menos duele.'},
resumen:['Es una familia de juegos contra un frontis.','Solo se permite un bote.','La pared izquierda forma parte del juego.','El largo del frontón depende de la herramienta.','Un partido a mano profesional es a 22 tantos.','Jugar con dolor o dedos dormidos puede causar lesiones serias.'],
vocabulario:[['Frontis','Pared delantera.'],['Rebote','Pared del fondo.'],['Trinquete','Cancha cerrada con cuatro paredes.'],['Zaguero','Jugador de atrás.'],['Gancho','Remate alto y cruzado.'],['Txapela','Boina que recibe el campeón.'],['Tacos','Protecciones pegadas a la mano.']],
test:[
['¿Cuántos botes se permiten?',['Ninguno','Uno','Dos'],1,'También se puede jugar al aire.'],
['¿Qué lado del frontón está abierto?',['El derecho','El izquierdo','El frontis'],0,'Allí suele estar el público.'],
['¿Cuánto mide el frontón de cesta punta?',['30 metros','36 metros','54 metros'],2,'Es el largo.'],
['¿Dónde es más difícil devolver la pelota?',['En el centro','Pegada a la pared izquierda','Alta y en medio'],1,'No hay sitio para el brazo.'],
['¿A cuántos tantos es un partido profesional a mano?',['A 22','A 11','A 40'],0,'En otras especialidades cambia.'],
['¿Qué hace sobre todo el zaguero?',['Sacar siempre','Contar los tantos','Aguantar el peloteo desde atrás'],2,'El delantero remata.']],
fuentes:[
['Wikipedia en español. Pelota vasca','https://es.wikipedia.org/wiki/Pelota_vasca'],
['Wikipedia en español. Pelota mano','https://es.wikipedia.org/wiki/Pelota_mano'],
['EITB (2026). Darío Gómez, campeón del Manomanista','https://kirolakeitb.eus/es/pelota/pelota-mano/manomanista/2026/05/31/dario-gomez-campeon-manomanista-2026-final-contra-artola-6-22/'],
['Bilbao Hiria (2026). Medallero del Mundial','https://bilbaohiria.com/deportes/medallero-mundial-pelota-vasca-2026-euskadi-12-medallas/'],
['EITB (2026). Laso y Albisu, campeones del Parejas','https://kirolakeitb.eus/es/pelota/pelota-mano/parejas/2026/03/29/laso-albisu-campeones-del-parejas/']]})

ampliar('04.11',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué con una cesta se lanza la pelota a más de 300 kilómetros por hora?',
clave:'Porque la cesta **alarga el brazo** y permite acelerar la pelota durante más tiempo. Mano, pala, remonte y cesta punta son cuatro respuestas al mismo problema: golpear, empujar, deslizar o recoger y lanzar.',
objetivos:['Comparar cuatro herramientas.','Explicar por qué la cesta punta da más velocidad.','Diferenciar remonte y cesta punta.','Entender los problemas de futuro de cada especialidad.'],
requiere:['04.10'],abre:[],
desarrollo:[
{t:'Cuatro maneras de lanzar',p:[{tabla:{cab:['Especialidad','Qué hace','Frontón'],filas:[['Mano','Golpea','36 m'],['Pala','Golpea con madera','30 a 54 m'],['Remonte','Desliza sin parar','54 m'],['Cesta punta','Recoge y lanza','54 m']],pie:'Resumen a partir de [^1].'}},'Cuanto más tiempo está la pelota en la herramienta, más se puede acelerar.']},
{t:'Mano: el cuerpo sin intermediarios',p:['La pelota es de **cuero**, más pequeña y más dura que la de tenis.[^2] Se protege la palma con tacos de esparadrapo y espuma. Hay tres campeonatos grandes: **manomanista**, **parejas** y **cuatro y medio**, que se juega en un espacio acortado.','Cada partido empieza antes, al **elegir material**: una pelota viva favorece a quien pega y otra más apagada, a quien juega corto.']},
{t:'Palas: de la goma al cuero',p:['Hay muchas. La **paleta de goma** es la puerta de entrada, porque la pelota bota y no duele. La **pala corta** usa pelota de cuero y una madera gruesa en 36 metros. La **pala larga** pide el frontón grande. El **frontenis** usa raqueta con cuerdas y es muy popular en México.[^1]']},
{t:'Remonte: la pelota nunca se para',p:['Lo ideó el pamplonés **Juanito Moya** en **1904** para compensar su menor fuerza.[^3] La cesta es estrecha, de unos 70 centímetros, y pesa entre 350 y 400 gramos. La pelota entra por la mano y **sube resbalando** hasta la punta, sin detenerse.','Hoy quedan muy pocos profesionales. Juegan sobre todo en Huarte y Hernani.[^3]']},
{t:'Cesta punta: recoger y lanzar',p:['La cesta es más honda y permite **sujetar la pelota un instante**, girar el cuerpo y soltarla. Se hace con castaño y mimbre.[^4] En Estados Unidos se llama *jai alai*, «fiesta alegre».','El récord histórico es de **302 km/h**, de José Ramón Areitio en Newport, Estados Unidos.[^5] La pelota pesa entre 125 y 140 gramos, más del doble que una de tenis.',{nota:'El casco es obligatorio. Una pelota así puede matar. No juegues a cesta punta ni con pelota de cuero sin monitor y material adecuado.'}]},
{t:'Auge y caída en Florida',p:['En Florida se construyeron grandes frontones ligados a las **apuestas**. El de Miami reunió a más de 15.000 personas una noche de 1975.[^5] Después llegaron los casinos, una larga huelga de jugadores y otras formas de apostar. Casi todos cerraron. En los últimos años Dania y Magic City han intentado recuperarlo.']},
{t:'Mujeres en el frontón',p:['A principios del siglo XX hubo mujeres profesionales, las **raquetistas**, que llenaban frontones en Madrid y Barcelona. El franquismo limitó ese mundo y casi se olvidó. Hoy crecen la mano, la pala y la cesta punta femeninas. El Mundial de 2026 tuvo pruebas femeninas de cesta punta por parejas e individual.[^6]']}],
debate:{probado:['El remonte no detiene la pelota; la cesta punta sí la recoge.','La pelota de cesta punta ha superado los 300 km/h.','El remonte profesional se juega en muy pocos frontones.'],
discutido:[['¿Hay que proteger las especialidades pequeñas con dinero público?',['A favor: si se pierde una generación, se pierde el oficio de cestero y el juego. En contra: sin público ni niños que jueguen, la ayuda solo alarga el final. Una vía intermedia es ligarla a escuelas.']],['¿Hicieron daño o bien las apuestas?',['Pagaron salarios y frontones durante décadas. También ataron el deporte a un negocio que, al encontrar algo más rentable, se marchó.']]]},
practica:{t:'Un frontón vacío',p:['Un pueblo inventado tiene un buen frontón de 36 metros, sin uso de lunes a viernes.'],preguntas:[
['¿Con qué especialidad empezarías?',['Con **paleta de goma**. Es barata, no duele y cualquiera juega en una tarde. Después, quien quiera pasará a mano o cuero.']],
['¿Cómo lo harías sostenible?',['Una hora fija para niñas y niños, otra para adultos y una liguilla corta. Palas de préstamo en la conserjería.','El primer año mediría horas de uso. Un torneo de fiestas llena un día; una escuela llena el invierno.']]]},
ejercicios:[
{p:'¿Cuántos metros por segundo son 302 km/h?',r:83.9,u:'m/s',tol:.1,pista:'Divide entre 3,6.',sol:'302 / 3,6 = **83,9 m/s**.'},
{p:'¿Qué energía lleva una pelota de 0,13 kg a esa velocidad?',r:457.5,u:'J',tol:4,pista:'Mitad de la masa por la velocidad al cuadrado.',sol:'0,5 × 0,13 × 83,9² = **457 julios**, casi el triple que un disco de hockey a 160 km/h.'},
{p:'Si una cesta acelera la pelota de 0 a 80 m/s en 2 metros, ¿cuánto dura el lanzamiento?',r:.05,u:'s',tol:.001,pista:'La velocidad media es 40 m/s.',sol:'2 / 40 = **0,05 segundos**.'}],
abierta:{p:'Una fundación puede ayudar a una sola especialidad: remonte o pelota a mano femenina. Decide y justifica.',
rubrica:['Expongo lo valioso de cada opción.','Uso un criterio claro.','Reconozco lo que pierdo.','Propongo cómo medirlo.'],
modelo:'Las dos me importan, y por eso necesito un criterio que no sea el cariño. Elijo este: dónde cambiará más la ayuda lo que pase dentro de diez años. El remonte es único. Si desaparece, no lo practicará nadie en ningún otro lugar, y con él se irá un oficio. Pero tiene muy pocos jugadores y depende de un frontón largo, que casi ningún pueblo tiene. Con el mismo dinero, quizá ganaría unos años. La mano femenina parte de otra situación: los frontones existen, están en cada pueblo y hay niñas que ya juegan en el recreo. Les faltan entrenadoras, vestuarios, horarios y partidos en la tele. Ahí un poco de dinero mueve mucho. Así que elegiría la mano femenina. No me quedo tranquilo del todo. Pediría que una parte pequeña, un diez por ciento, se dedicara a grabar a los remontistas y cesteros explicando su trabajo con detalle. No salva el juego, pero deja abierta la puerta. Mediría el resultado contando licencias de chicas menores de dieciséis años, no espectadores en una final.'},
resumen:['La herramienta decide cuánto se acelera la pelota.','En el remonte la pelota resbala sin parar.','En la cesta punta se recoge y se lanza.','El récord es de 302 km/h.','La paleta de goma es la mejor entrada.','Las apuestas levantaron y después dejaron caer el jai alai.'],
vocabulario:[['Remonte','Cesta estrecha por la que resbala la pelota.'],['Jai alai','Nombre internacional de la cesta punta.'],['Frontenis','Frontón con raqueta de cuerdas.'],['Cuatro y medio','Campeonato de mano en cancha acortada.'],['Raquetistas','Mujeres profesionales de la primera mitad del siglo XX.'],['Material','Pelotas entre las que se elige antes del partido.']],
test:[
['¿Qué diferencia al remonte de la cesta punta?',['El color de la cesta','La pelota resbala sin detenerse','Se juega en la playa'],1,'En la cesta punta se recoge.'],
['¿Cuál es el récord de velocidad citado?',['302 km/h','120 km/h','565 km/h'],0,'De José Ramón Areitio.'],
['¿Con qué conviene empezar?',['Con cesta punta','Con pelota de cuero','Con paleta de goma'],2,'No duele y se aprende pronto.'],
['¿Quién ideó el remonte?',['Un ingeniero de Miami','Juanito Moya','Un maestro de Harrow'],1,'En 1904, en Pamplona.'],
['¿Qué sostuvo los frontones de Florida?',['Las apuestas','Los colegios','Los Juegos'],0,'Cuando cambiaron, casi todos cerraron.'],
['¿Quiénes fueron las raquetistas?',['Fabricantes de raquetas','Árbitras','Pelotaris profesionales'],2,'Llenaban frontones a principios del siglo XX.']],
fuentes:[
['Wikipedia en español. Pelota vasca','https://es.wikipedia.org/wiki/Pelota_vasca'],
['Wikipedia en español. Pelota mano','https://es.wikipedia.org/wiki/Pelota_mano'],
['Wikipedia en español. Remonte','https://es.wikipedia.org/wiki/Remonte_(pelota_vasca)'],
['Wikipedia en español. Cesta punta','https://es.wikipedia.org/wiki/Cesta_punta'],
['Wikipedia. Jai alai','https://en.wikipedia.org/wiki/Jai_alai'],
['Bilbao Hiria (2026). Medallero del Mundial','https://bilbaohiria.com/deportes/medallero-mundial-pelota-vasca-2026-euskadi-12-medallas/']]})

ampliar('04.12',{
tipo:'deporte',minutos:40,
pregunta:'¿Qué tienen en común un juego de jardín de 1965 y el tenis de las playas italianas?',
clave:'Los dos adaptan el tenis a menos espacio y a más gente. El **pickleball** usa pala dura, bola con agujeros y una zona junto a la red donde no se puede volear. En el **tenis playa** la pelota **no puede botar**. Los dos se aprenden en una tarde.',
objetivos:['Explicar la «cocina» y la regla de los dos botes.','Conocer las reglas básicas del tenis playa.','Comparar sus tácticas con las del pádel.','Prevenir lesiones al empezar.'],
requiere:[],abre:[],
origen:[
'El **pickleball** nació en **1965** en Bainbridge, una isla cerca de Seattle. Joel Pritchard y Bill Bell improvisaron para entretener a sus familias con una pista de bádminton, palas de tenis de mesa y una bola con agujeros. Barney McCallum ayudó a fijar las reglas.[^1] En 2024 se calculaban casi veinte millones de jugadores en Estados Unidos.[^1]',
'El **tenis playa** surgió en la costa italiana de **Ferrara**, a principios de los años setenta, con las redes de voleibol.[^2] La federación internacional lo acogió en **2008**. Es muy fuerte en Brasil e Italia.[^2]'],
hitos:[[1965,'Nace el pickleball en Bainbridge.'],[1976,'Primer torneo conocido de pickleball y primeros partidos de tenis playa con reglas propias en Torredembarra.'],[1984,'Se crea la asociación estadounidense de pickleball.'],[2008,'La federación de tenis acoge el tenis playa.'],[2026,'Mundial de tenis playa en Matosinhos, Portugal.']],
reglas:[
{t:'Pickleball: la pista y la cocina',p:['La pista mide **13,41 × 6,10 metros**, igual en individuales y dobles. La red tiene 91 centímetros en los lados y 86 en el centro.[^3]','A cada lado de la red hay una zona de **2,13 metros**, la *cocina*. Allí **no se puede volear**: hay que esperar al bote. Tampoco vale entrar por el impulso después de una volea.[^3]']},
{t:'Pickleball: saque y dos botes',p:['Se saca en diagonal, por debajo de la cintura, y la bola debe superar la cocina. Después se aplica la **regla de los dos botes**: el resto tiene que botar, y el siguiente golpe también.[^3] Solo entonces se puede volear. Así el saque no decide el punto.']},
{t:'Pickleball: puntuación',p:['Lo habitual es jugar a **11 puntos con dos de diferencia**, y solo puntúa **quien saca**. En dobles sacan los dos compañeros antes de ceder el turno. Algunas ligas usan la puntuación en cada jugada, que es opcional.[^3]']},
{t:'Tenis playa',p:['Se juega **por parejas** en una pista de vóley playa de 16 × 8 metros, con la red a **1,70 metros**. La pelota tiene menos presión.[^2] Es todo **voleas**: si bota, acaba el punto. Solo se permite un golpe por lado.','Cuenta como en tenis, pero sin ventajas: a 40 iguales decide un punto. Cualquiera puede sacar desde cualquier lugar del fondo.']}],
tecnica:[
{t:'El dink',p:['El **dink** es un golpe suave que cae en la cocina rival. Obliga a dejar botar y a golpear desde abajo. Quien se impacienta levanta la bola y regala el ataque.']},
{t:'El tercer golpe',p:['En pickleball, quien saca empieza en el fondo y el otro ya está delante. Su tercer golpe suele ser una **dejada larga** que bota en la cocina y da tiempo para subir.']},
{t:'Volear en la arena',p:['En tenis playa la pala va alta y el gesto es corto. Para el saque y el remate se golpea **arriba y delante**. Se mueve uno a pasos pequeños, porque la arena frena y las zancadas largas hunden el pie.']}],
tactica:[
{t:'Llegar juntos a la línea',p:['Como en pádel, la pareja que llega unida a la red manda. En pickleball el sitio ideal es justo **detrás de la cocina**. Desde allí se tapan los ángulos.']},
{t:'El viento y el sol',p:['En la playa el viento decide. A favor, pelotas más bajas. En contra, se puede pegar fuerte porque la frena. Se cambia de campo a menudo para repartirlo.']}],
competiciones:[
{n:'Campeonato de Estados Unidos de pickleball',q:'Aficionados y profesionales, por edades y nivel.',c:'Cada año'},
{n:'Circuitos profesionales de pickleball',q:'PPA Tour, APP y una liga por equipos, en Estados Unidos.',c:'Casi todo el año'},
{n:'Mundial de tenis playa',q:'Dobles. En 2026, del 9 al 13 de septiembre en Matosinhos.[^4]',c:'Cada año'}],
cifras:[
{n:'Pista de pickleball',v:'13,41 × 6,10 m',d:'Caben varias en una de tenis.',f:3},
{n:'Cocina',v:'2,13 m',d:'A cada lado de la red.',f:3},
{n:'Red de tenis playa',v:'1,70 m',d:'Sobre pista de vóley playa.',f:2},
{n:'Jugadores de pickleball',v:'19,8 millones',d:'Estimación para Estados Unidos en 2024.',f:1}],
vigentes:[
{n:'Edición del reglamento de pickleball',v:'2026',d:'USA Pickleball. La puntuación en cada jugada sigue como opción.',f:3,revisada:'2026-12-31'},
{n:'Última sede del Mundial de tenis playa',v:'Matosinhos',d:'Portugal, septiembre de 2026.',f:4,revisada:'2026-12-31'}],
practica:{t:'Un grupo de mayores en el polideportivo',p:['Doce personas de 60 a 75 años quieren jugar a pickleball dos mañanas por semana.',{nota:'Las caídas hacia atrás son el riesgo principal. Nadie debe correr de espaldas a por un globo: hay que girarse o dejarla. Zapatillas de pista, agua y diez minutos de calentamiento. Con problemas de corazón, equilibrio u osteoporosis, conviene consultar antes.'}],preguntas:[
['¿Cómo montas la primera sesión?',['Parejas, media pista y solo **dinks** durante quince minutos. Después, puntos sin contar. Lo del saque y el marcador se aprende jugando.']],
['¿Qué norma añadirías?',['El globo por detrás se canta «deja». Se pierde el punto, pero nadie se cae.','También rotaría parejas cada diez minutos: lo social es la mitad de la razón para volver.']]]},
ejercicios:[
{p:'Una pista de tenis con espacio alrededor mide 36 × 18 metros. Una de pickleball con margen necesita 18 × 9. ¿Cuántas caben?',r:4,u:'pistas',tol:0,pista:'Dos a lo largo y dos a lo ancho.',sol:'2 × 2 = **4 pistas**, y de dos personas se pasa a dieciséis.'},
{p:'La pista mide 13,41 × 6,10 metros. ¿Qué porcentaje del largo ocupan las dos cocinas?',r:31.8,u:'%',tol:.1,pista:'4,26 entre 13,41.',sol:'4,26 / 13,41 = **31,8 %**.'},
{p:'Una bola sale a 15 m/s y recorre 13 metros. ¿Cuánto tarda, sin contar que se frena?',r:.87,u:'s',tol:.01,pista:'Divide.',sol:'13 / 15 = **0,87 segundos**.'}],
abierta:{p:'¿Hará el pickleball en España lo que hizo el pádel? Escribe un pronóstico prudente.',
rubrica:['Comparo condiciones, no modas.','Doy razones a favor y en contra.','Digo qué dato me haría cambiar de idea.','Evito la certeza.'],
modelo:'Mi pronóstico es que crecerá, pero no llegará a su tamaño en los próximos diez años. A favor tiene el precio. Basta pintar líneas en una cancha de colegio y poner una red portátil, mientras que una pista de pádel cuesta mucho dinero. Además, casi cualquiera puede jugar el primer día y sin apenas correr. Por eso creo que funcionará en centros de mayores, institutos y hoteles. En contra está el propio pádel. Ocupa el mismo hueco: cuatro amigos, hora y media y una caña. Quien ya tiene grupo y pala no suele cambiar. En Estados Unidos el pickleball no tuvo ese rival. También influirá el ruido de la bola dura, que ya ha causado quejas vecinales. ¿Qué me haría cambiar de opinión? Ver que los clubes privados sustituyen pistas de pádel por otras de pickleball y que se llenan también por la tarde. Si solo se usan por la mañana, será un buen complemento. Lo digo sin ningún dato secreto: son hipótesis, y otras modas han dejado en ridículo a gente que sabía más que yo.'},
resumen:['En pickleball no se volea dentro de la cocina.','Tras el saque, la bola debe botar una vez en cada lado.','El dink exige paciencia.','En tenis playa la pelota no bota.','En los dos deportes la pareja sube junta.','Al empezar, lo más peligroso son las caídas hacia atrás.'],
vocabulario:[['Cocina','Zona sin volea junto a la red.'],['Dink','Golpe suave que cae en la cocina.'],['Dos botes','Regla que obliga a dejar botar saque y resto.'],['Tercer golpe','Dejada larga de quien ha sacado.'],['Rally scoring','Puntúa quien gana la jugada, saque o no.']],
test:[
['¿Qué está prohibido en la cocina?',['Pisarla','Volear','Dejar botar la bola'],1,'Se puede entrar para jugar tras el bote.'],
['¿Cuándo se puede empezar a volear en pickleball?',['Tras botar el saque y el resto','En el mismo resto','Nunca'],0,'Es la regla de los dos botes.'],
['¿Qué pasa si la pelota bota en tenis playa?',['Se sigue','Se repite','Acaba el punto'],2,'Se juega todo de volea.'],
['¿Dónde nació el pickleball?',['En Italia','En una isla del estado de Washington','En Florida'],1,'En Bainbridge, en 1965.'],
['¿Quién puntúa en el sistema tradicional de pickleball?',['Solo quien saca','Solo quien resta','Los dos a la vez'],0,'La puntuación en cada jugada es opcional.'],
['¿Cuál es el mayor riesgo para un grupo de mayores?',['La red','El sol de invierno','Caer hacia atrás'],2,'Suele pasar persiguiendo un globo.']],
fuentes:[
['Wikipedia. Pickleball','https://en.wikipedia.org/wiki/Pickleball'],
['Wikipedia. Tenis playa','https://en.wikipedia.org/wiki/Beach_tennis'],
['USA Pickleball. Reglamento oficial de 2026','https://usapickleball.org/docs/rules/USAP-Official-Rulebook.pdf'],
['World Tennis. Mundial de tenis playa de 2026','https://www.itftennis.com/en/tournament/beach-tennis-world-championships/por/2026/b-champ-por-2026-001/']]})

ampliar('04.13',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué una pelota con mucho efecto puede pasar más alta y aun así caer dentro?',
clave:'Porque el giro **la empuja hacia abajo**. Es el efecto Magnus: una pelota que rueda hacia delante en el aire cae antes que otra sin giro. Junto al bote y a las cuerdas, explica casi todos los golpes de raqueta.',
objetivos:['Explicar el efecto Magnus sin fórmulas.','Calcular cuánta altura recupera un bote.','Entender qué hacen cuerdas y punto dulce.','Relacionar material y lesiones de codo.'],
requiere:['04.02','04.08'],abre:[],
desarrollo:[
{t:'El aire y el giro',p:['Una pelota que gira arrastra algo de aire consigo. Lo desvía hacia un lado y, por **reacción**, ella se va hacia el contrario. Con topspin el aire sale hacia arriba y la pelota baja. Con corte ocurre al revés y flota.[^1]','Gracias a eso, un golpe liftado puede pasar un metro por encima de la red y entrar. Sin giro, esa misma bola se iría fuera.']},
{t:'El bote: cuánto vuelve',p:['Según las normas, una pelota de tenis que cae de 254 centímetros debe subir entre **135 y 147**. En ese bote pierde cerca del **45 %** de su energía en cemento. Sobre las cuerdas pierde menos, alrededor del **30 %**.[^2]','La goma de la pelota se deforma y se calienta. Las cuerdas, en cambio, devuelven casi todo lo que reciben.']},
{t:'Cinco milésimas',p:['La pelota está en las cuerdas unas **cinco milésimas de segundo**.[^2] Es demasiado poco para corregir nada. Cuando notas el golpe en la mano, la pelota ya se ha ido. Todo depende de cómo **llega** la raqueta: velocidad, dirección e inclinación.']},
{t:'El punto dulce',p:['Cerca del centro hay una zona donde la raqueta **vibra muy poco**. Fuera de ella, la mano nota el golpe y la pelota sale más lenta.[^2] Una raqueta rígida vibra más deprisa que una flexible.','Hay más de un punto dulce. El de menos vibración y el de máxima velocidad no coinciden.']},
{t:'Tensión de las cuerdas',p:[{tabla:{cab:['Tensión','Potencia','Sensación'],filas:[['Alta','Algo menos','Dura, más precisa'],['Baja','Algo más','Blanda, más profunda']],pie:'Efectos generales; las diferencias son pequeñas.'}},'Mucha gente cree que tensar más da más potencia. Es al revés: la cuerda floja se hunde y **devuelve** energía, y la pelota se aplasta menos.']},
{t:'El efecto al botar',p:['Con topspin, la pelota sale del suelo más alta o más rápida. Con corte, tiende a quedarse baja. El suelo también pone de su parte: en tierra roza más que en hierba.[^3] Cuando roza lo suficiente, deja de deslizar y empieza a **rodar**.','En los años setenta se probó un cordaje con hilos sueltos que casi doblaba el efecto. Se prohibió enseguida.[^3]']},
{t:'Del material al codo',p:['El dolor en la parte externa del codo, el **codo de tenista**, suele venir de hacer más de lo que el tendón tolera. Influyen el revés con la muñeca floja, un aumento brusco de horas y un puño de tamaño inadecuado.',{nota:'Si el codo duele al coger una taza o al dar la mano durante más de dos semanas, consulta. Bajar la carga y hacer fuerza progresiva suele ayudar más que parar del todo o que una pala nueva.'}]}],
debate:{probado:['El topspin hace caer antes la pelota.','El contacto con las cuerdas dura unas cinco milésimas.','Las cuerdas pierden menos energía que el bote en el suelo.'],
discutido:[['¿Causa el material el codo de tenista?',['Una raqueta muy rígida transmite más vibración, pero no está claro cuánto pesa frente a la carga y la técnica. Cambiar de raqueta ayuda a algunas personas y a otras no.']],['¿Deberían limitarse las raquetas modernas?',['Permiten pegar más fuerte con control, sobre todo por el efecto. Unos piden volver a un juego más variado. Otros recuerdan que el aficionado disfruta más y se lesiona menos con material ligero.']]]},
practica:{t:'La pala mágica',p:['Un anuncio promete «un 30 % más de potencia» con una pala de pádel de 290 euros.'],preguntas:[
['¿Qué preguntarías?',['¿Un 30 % más que **qué**? ¿Medido con máquina o con jugadores? ¿Velocidad o energía? Un 30 % más de energía es solo un 14 % más de velocidad.']],
['¿Qué le dirías a un aficionado?',['Que la velocidad depende sobre todo de cómo de rápido llega la pala y de golpear en el centro. Dos clases cuestan menos.','Si le duele el codo, buscaría una pala menos dura, no una más potente.']]]},
ejercicios:[
{p:'Una pelota cae de 1 metro sobre cuerdas fijas y sube 0,70. ¿Qué porcentaje de energía pierde?',r:30,u:'%',tol:.1,pista:'La altura indica la energía.',sol:'Pierde el **30 %**.'},
{p:'Una pelota pierde en el bote el 45 % de su energía. ¿A qué porcentaje de su velocidad sale?',r:74.2,u:'%',tol:.3,pista:'Raíz cuadrada de 0,55.',sol:'√0,55 = 0,742, es decir, un **74 %**.'},
{p:'Un aumento del 30 % en energía, ¿cuánto sube la velocidad?',r:14,u:'%',tol:.2,pista:'Raíz cuadrada de 1,3.',sol:'√1,3 = 1,14, un **14 %** más.'}],
abierta:{p:'Explica el efecto Magnus con un experimento casero.',
rubrica:['El experimento se puede hacer en casa.','Digo qué observar.','Relaciono lo visto con un golpe real.','Reconozco un límite.'],
modelo:'Necesitas dos vasos de papel y una goma elástica. Pega los vasos por la base con cinta, de manera que quede un cilindro con cintura. Enrolla la goma en el centro, dando varias vueltas, y estira el final como si fuera un tirachinas. Si al soltarlo la goma se desenrolla por debajo, los vasos salen girando hacia atrás, como una pelota cortada. Verás que, en lugar de caer, suben un poco o flotan más de lo que esperabas. Ahora hazlo al revés, para que giren hacia delante: caen enseguida. Es lo mismo que un topspin. ¿Por qué ocurre? El cilindro que gira arrastra aire con él y lo lanza más hacia un lado que hacia el otro. Si empuja el aire hacia abajo, el aire lo empuja a él hacia arriba. Funciona muy bien porque los vasos pesan poquísimo y son grandes. Una pelota de tenis pesa más, así que el efecto se nota menos, pero va mucho más rápido y gira cientos de veces por minuto. Un límite: el experimento enseña la dirección del efecto, no cuánto vale en la pista.'},
resumen:['El topspin baja la pelota y el corte la hace flotar.','En el bote se pierde casi la mitad de la energía.','El contacto dura unas cinco milésimas.','En el punto dulce la raqueta vibra poco.','Más tensión no da más potencia.','El codo suele doler por exceso de carga.'],
vocabulario:[['Efecto Magnus','Desvío de un objeto que gira en el aire.'],['Punto dulce','Zona con poca vibración.'],['Tensión','Fuerza con que se estiran las cuerdas.'],['Coeficiente de restitución','Parte de la velocidad que se conserva en un choque.'],['Codo de tenista','Dolor en los tendones de la parte externa del codo.']],
test:[
['¿Qué hace el topspin en el aire?',['Sube la pelota','La empuja hacia abajo','Nada'],1,'Por eso cabe más margen sobre la red.'],
['¿Cuánto dura el contacto con las cuerdas?',['Unas cinco milésimas de segundo','Medio segundo','Dos décimas'],0,'No da tiempo a corregir.'],
['¿Qué da más potencia?',['Cuerdas muy tensas','Golpear en el marco','Cuerdas algo más flojas'],2,'Devuelven algo más de energía.'],
['¿Dónde se pierde más energía?',['En las cuerdas','En el bote contra el suelo','En el aire quieto'],1,'Cerca del 45 % en cemento.'],
['¿Qué suele ayudar al codo de tenista?',['Ajustar la carga y hacer fuerza poco a poco','Tensar más','Jugar con dolor'],0,'Y revisar la técnica del revés.'],
['Un 30 % más de energía da…',['un 30 % más de velocidad','un 60 % más','un 14 % más de velocidad'],2,'La energía depende del cuadrado.']],
fuentes:[
['Wikipedia. Efecto Magnus','https://en.wikipedia.org/wiki/Magnus_effect'],
['Rod Cross, Universidad de Sídney. Física del tenis','https://physics.usyd.edu.au/~cross/tennis.html'],
['Physics Today. Física del tenis','https://physicstoday.aip.org/quick-study/tennis-physics-anyone']]})

// Bloque 01 · Fútbol, fútbol sala y fútbol playa
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('01.01',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué un juego con tan pocos goles es el más seguido del mundo?',
clave:'El fútbol se entiende en un minuto: **meter el balón en la portería contraria sin usar las manos**. Como se marca poco, cada gol pesa mucho y el equipo peor puede ganar. Esa incertidumbre es parte de su atractivo.',
objetivos:['Contar cómo pasó de juego popular a deporte con reglas.','Conocer campo, tiempo, jugadores y formas de sancionar.','Distinguir las funciones de cada línea.','Leer una clasificación y calcular puntos.'],
requiere:[],abre:['01.02','01.03','01.04','01.10','01.11'],
origen:[
'Muchos pueblos han jugado a dar patadas a una pelota. En China existía el *cuju*, con normas fijadas durante la dinastía Han. En la Europa medieval había juegos multitudinarios en los que valía casi todo.[^1]',
'El fútbol actual nació de la necesidad de ponerse de acuerdo. En los colegios ingleses del siglo XIX, cada uno jugaba con sus normas. En **1863** se fundó en Londres la *Football Association*, que publicó unas reglas comunes. Prohibían correr con el balón en las manos y dar patadas en las espinillas. Quienes preferían lo contrario acabaron creando el **rugby**.[^1]',
'La FIFA nació en París en 1904. Pero las reglas no son solo suyas. Las decide la **IFAB**, creada en 1886: la FIFA tiene cuatro votos y las federaciones de Inglaterra, Escocia, Gales e Irlanda del Norte, uno cada una. Para cambiar algo hacen falta seis de ocho.[^2]'],
hitos:[[1863,'Primeras reglas de la Football Association.'],[1886,'Se crea la IFAB.'],[1891,'Se introduce el penalti.'],[1904,'Se funda la FIFA.'],[1930,'Primer Mundial, en Uruguay.'],[1970,'Tarjetas amarillas y rojas.'],[1992,'El portero ya no puede coger una cesión con el pie.'],[2018,'Las reglas admiten el VAR.'],[2022,'Los cinco cambios pasan a ser la norma.']],
reglas:[
{t:'Campo y porterías',p:['En partidos internacionales, el campo mide de 100 a 110 metros de largo y de 64 a 75 de ancho. La portería tiene **7,32 metros** de ancho y **2,44** de alto. El área grande llega a 16,5 metros de la línea de gol.[^1]']},
{t:'Jugadores y tiempo',p:['Juegan **once contra once**, con un portero por equipo. Con menos de siete no se puede seguir. Se disputan dos partes de **45 minutos** más el tiempo añadido por las pausas.','Lo habitual son **cinco cambios**, en tres paradas como mucho, y uno más si hay prórroga.[^1] Desde la temporada 2026/27, quien sale sustituido tiene **10 segundos** para dejar el campo. Si tarda más, su relevo debe esperar.[^3]']},
{t:'Faltas y tarjetas',p:[{tabla:{cab:['Acción','Castigo'],filas:[['Falta normal','Tiro libre'],['Falta en el área propia','Penalti, a 11 metros'],['Falta temeraria o protestas','Amarilla'],['Entrada con fuerza excesiva','Roja'],['Dos amarillas','Roja']]}},'El equipo que recibe una roja sigue con uno menos. Las reglas de fuera de juego y manos necesitan ficha propia: [[01.02]].']},
{t:'Ganar',p:['En una liga, la victoria vale 3 puntos y el empate, 1. En una eliminatoria empatada se juega una **prórroga** de 30 minutos y, si hace falta, una tanda de penaltis.']}],
tecnica:[
{t:'Los gestos básicos',p:[{lista:['**Control:** amortiguar el balón y dejarlo listo para la siguiente acción.','**Pase:** con el interior si se busca precisión y con el empeine si se busca distancia.','**Conducción:** llevar el balón cerca, con la cabeza alta.','**Regate:** superar a un rival con un cambio de ritmo o de dirección.','**Tiro y cabeceo:** los dos gestos que acaban casi todas las jugadas.']}]},
{t:'Mirar antes de recibir',p:['Los buenos jugadores deciden antes de tocar el balón. Giran la cabeza una y otra vez para saber dónde están compañeros y rivales. Un control bien orientado vale más que un gesto vistoso, porque gana un segundo.']}],
tactica:[
{t:'Las líneas',p:[{tabla:{cab:['Línea','Tarea principal'],filas:[['Portero','Parar, mandar e iniciar el juego'],['Defensas','Proteger el área y sacar el balón'],['Centrocampistas','Unir las líneas y dar ritmo'],['Delanteros','Crear y acabar ocasiones']]}},'Son funciones, no jaulas. Hoy un lateral puede acabar en el centro y un delantero es el primero que defiende. Los dibujos se estudian en [[01.03]].']},
{t:'Espacio y superioridad',p:['Atacar consiste en encontrar a alguien libre. Defender, en quitar espacio cerca de la propia portería. Casi todas las ideas tácticas buscan lo mismo: ser **uno más** en la zona del balón. Se ve en [[01.04]].']}],
competiciones:[
{n:'Copa Mundial de la FIFA',q:'Selecciones. En 2026 participaron por primera vez 48.[^4]',c:'Cada cuatro años'},
{n:'Torneos continentales',q:'Eurocopa, Copa América, Copa África y Copa Asia, entre otros.',c:'Según el continente'},
{n:'Liga de Campeones de la UEFA',q:'Los mejores clubes de Europa.',c:'Cada temporada'},
{n:'Ligas nacionales',q:'Todos contra todos, a ida y vuelta.',c:'Cada temporada'},
{n:'Juegos Olímpicos',q:'Torneo masculino con límite de edad y femenino sin él.',c:'Cada cuatro años'}],
cifras:[
{n:'Portería',v:'7,32 × 2,44 m',d:'Ancho por alto.',f:1},
{n:'Balón',v:'410 a 450 g',d:'Con 68 a 70 centímetros de circunferencia.',f:1},
{n:'Practicantes',v:'≈ 250 millones',d:'Estimación en más de 200 países y territorios.',f:1},
{n:'Goles por partido en el Mundial 2026',v:'2,96',d:'308 goles en 104 partidos.',f:4},
{n:'Votos para cambiar una regla',v:'6 de 8',d:'En la IFAB.',f:2}],
vigentes:[
{n:'Campeona del mundo',v:'España',d:'Ganó 1-0 a Argentina en la prórroga, el 19 de julio de 2026.',f:4,revisada:'2026-12-31'},
{n:'Campeona del mundo femenina',v:'España',d:'Ganó 1-0 a Inglaterra en 2023.',f:5,revisada:'2026-12-31'},
{n:'Máximo goleador en Mundiales',v:'Kylian Mbappé',d:'22 goles con Francia.',f:6,revisada:'2026-12-31'}],
practica:{t:'¿Mereció ganar?',p:['Un equipo inventado, el Ribera, tira 15 veces y pierde 0-1 con el Encinar, que tira tres. El entrenador dice: «Jugando así ganaremos siempre».'],preguntas:[
['¿Tiene razón?',['A medias. Crear más suele acabar dando puntos, pero hay que ver **cómo** fueron los tiros. Quince disparos lejanos pueden valer menos que tres delante del portero.','Para eso se usan los goles esperados, que se explican en [[14.02]].']],
['¿Por qué el fútbol da tantas sorpresas?',['Porque se marca poco. Si un partido suele acabar con dos o tres goles, un rebote o un error decide mucho. En baloncesto, con decenas de canastas, la suerte se compensa.']]]},
ejercicios:[
{p:'Un equipo gana 18 partidos, empata 9 y pierde 11. ¿Cuántos puntos suma?',r:63,u:'puntos',tol:.01,pista:'Tres por victoria y uno por empate.',sol:'18 × 3 + 9 = **63 puntos**.'},
{p:'¿Cuántos metros cuadrados tiene una portería?',r:17.86,u:'m²',tol:.05,pista:'Multiplica ancho por alto.',sol:'7,32 × 2,44 = **17,86 metros cuadrados**.'},
{p:'En una liga de 20 equipos a doble vuelta, ¿cuántos partidos se juegan en total?',r:380,u:'partidos',tol:.1,pista:'Cada equipo recibe en casa a los otros 19.',sol:'20 × 19 = **380 partidos**.'}],
abierta:{p:'Explica el fútbol a alguien que nunca lo ha visto y va a acompañarte a un partido.',
rubrica:['Cuento el objetivo en una frase.','Explico solo las reglas necesarias.','Digo en qué fijarse además del balón.','Anticipo una duda habitual.'],
modelo:'Hay dos equipos de once y cada uno quiere meter el balón en la portería del otro. Solo los porteros pueden usar las manos, y nada más que cerca de su portería. Se juega en dos partes de 45 minutos. El reloj no se para, así que al final el árbitro añade lo perdido. Verás que a veces marcan y no vale: suele ser porque alguien estaba demasiado adelantado cuando le pasaron. No te preocupes por entenderlo a la primera. Fíjate menos en el balón y más en quién se mueve sin él. Los que corren hacia un hueco obligan a los defensas a elegir, y ahí empiezan los goles. Puede que acabe cero a cero y que haya sido un buen partido. Mira la tensión de cada llegada al área: como hay tan pocos goles, cualquiera puede decidirlo todo.'},
resumen:['Las primeras reglas comunes son de 1863.','La IFAB decide las reglas y hacen falta seis votos de ocho.','Se juega once contra once, en dos partes de 45 minutos.','La portería mide 7,32 por 2,44 metros.','Como hay pocos goles, la suerte pesa más que en otros deportes.','Atacar es encontrar espacio y defender es quitarlo.'],
vocabulario:[['IFAB','Organismo que decide las reglas del fútbol.'],['Tiempo añadido','Minutos que compensan las pausas.'],['Prórroga','30 minutos extra para desempatar.'],['Tiro libre','Saque desde el lugar de una falta.'],['Desmarque','Movimiento para quedar libre.'],['Penalti','Tiro a 11 metros por una falta en el área.']],
test:[
['¿Quién decide las reglas del fútbol?',['La UEFA','La IFAB','Cada liga por su cuenta'],1,'La FIFA tiene la mitad de sus votos.'],
['¿Cuánto mide de ancho la portería?',['7,32 metros','6 metros','11 metros'],0,'Y 2,44 de alto.'],
['¿Qué deporte surgió de quienes querían correr con el balón en las manos?',['El balonmano','El hockey','El rugby'],2,'Se separó tras las reglas de 1863.'],
['¿Con cuántos jugadores no puede seguir un equipo?',['Con menos de nueve','Con menos de siete','Con menos de once'],1,'El partido se detiene.'],
['¿Por qué hay sorpresas con frecuencia?',['Porque se marcan pocos goles','Porque el campo es pequeño','Porque hay muchos cambios'],0,'Una sola acción puede decidir.'],
['En una liga, ¿cuántos puntos vale un empate?',['Dos','Ninguno','Uno'],2,'La victoria vale tres.']],
fuentes:[
['Wikipedia. Fútbol','https://en.wikipedia.org/wiki/Association_football'],
['Wikipedia. Reglas de juego','https://en.wikipedia.org/wiki/Laws_of_the_Game_(association_football)'],
['IFAB (2026). Cambios en las reglas 2026/27','https://downloads.theifab.com/downloads/changes-to-the-laws-of-the-game-202627?l=en'],
['Wikipedia. Mundial de 2026','https://en.wikipedia.org/wiki/2026_FIFA_World_Cup'],
['Wikipedia. Mundial femenino','https://en.wikipedia.org/wiki/FIFA_Women%27s_World_Cup'],
['Wikipedia. Copa Mundial de la FIFA','https://en.wikipedia.org/wiki/FIFA_World_Cup']]})

ampliar('01.02',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué estar adelantado no siempre es fuera de juego y tocar el balón con el brazo no siempre es mano?',
clave:'Las dos jugadas más discutidas tienen el mismo esquema: primero se mira un **hecho** y después se **interpreta**. Estar en posición adelantada no es infracción si no intervienes. Que el balón dé en el brazo no lo es si el gesto es natural e inevitable.',
objetivos:['Aplicar el fuera de juego paso a paso.','Distinguir una mano punible de una que no lo es.','Explicar la ventaja y las ocasiones manifiestas de gol.','Saber qué puede revisar el VAR.'],
requiere:['01.01'],abre:['01.05','16.03'],
desarrollo:[
{t:'Fuera de juego: primero, la posición',p:['Estás en posición adelantada si, cuando un compañero toca el balón, tienes **cabeza, cuerpo o pies**:',{lista:['en el campo contrario,','más cerca de la línea de gol que el balón, y','más cerca que el **penúltimo** rival.']},'Los **brazos no cuentan**, tampoco los del portero. Estar en línea es legal. El penúltimo suele ser un defensa, porque el último acostumbra a ser el portero, pero no tiene por qué.[^1]']},
{t:'Después, la infracción',p:['Solo se pita si participas: tocas el balón, estorbas a un rival o sacas provecho de un rebote. Se castiga con un **tiro libre indirecto**.[^1]','No hay fuera de juego en un saque de **banda**, de **puerta** o de **esquina**. Tampoco si un rival juega el balón a propósito, salvo que sea una parada.[^1]','La norma ha cambiado mucho. Hasta 1925 hacían falta tres rivales por delante, y desde entonces bastan dos. Desde 1990, estar en línea vale.[^1]']},
{t:'Las manos',p:['El brazo empieza debajo de la axila: el hombro no cuenta. Es infracción:[^2]',{lista:['tocar el balón con la mano a propósito;','hacer el cuerpo **artificialmente más grande** con el brazo;','marcar con la mano o el brazo, aunque sea sin querer.']},'No basta con que el balón golpee el brazo. El árbitro valora si la posición se explica por el movimiento. Ahí nacen las polémicas, porque lo «natural» admite matices.']},
{t:'Tres grados de falta',p:[{tabla:{cab:['Grado','Qué significa','Tarjeta'],filas:[['Imprudente','Sin cuidado','Ninguna'],['Temeraria','Sin pensar en el peligro','Amarilla'],['Fuerza excesiva','Pone en riesgo al rival','Roja']]}},'Evitar una **ocasión manifiesta de gol** con una falta suele ser roja. Se miran la distancia, la dirección, el control del balón y cuántos jugadores hay cerca. Cortar un ataque prometedor es amarilla.[^2]']},
{t:'La ventaja',p:['Si parar el juego beneficia al infractor, el árbitro deja seguir. Si la ventaja no se concreta en unos segundos, vuelve atrás y pita la falta. La tarjeta puede enseñarse después.[^2]','Desde 2026/27 hay un matiz. Si el árbitro da ventaja en una ocasión manifiesta y acaba en gol, ya no se amonesta al que hizo la falta: el daño se ha reparado.[^3]']},
{t:'Contra las pérdidas de tiempo',p:['Las últimas reformas persiguen que se juegue más.',{pasos:[['Portero con el balón en la mano','Ocho segundos como máximo. Si se pasa, saque de esquina para el rival.'],['Saque de banda retrasado','El árbitro puede contar cinco segundos. Si se agotan, saca el otro equipo.'],['Saque de puerta retrasado','La misma cuenta. Si se agota, saque de esquina en contra.'],['Jugador atendido','Espera fuera un minuto tras la reanudación, con excepciones.']]},'La primera es de 2025 y las demás, de 2026.[^3][^4]']},
{t:'Qué revisa el VAR',p:['El videoarbitraje no lo corrige todo. Revisa goles, penaltis, rojas directas e identidades confundidas. Desde 2026 también puede corregir una **segunda amarilla claramente equivocada**.[^3]','La decisión final es del árbitro. El fuera de juego semiautomático ayuda a medir, pero alguien debe juzgar si el jugador intervino. La tecnología se estudia en [[16.03]].']}],
debate:{probado:['La posición adelantada, por sí sola, no es infracción.','Un gol con el brazo se anula aunque sea accidental.','Las reglas de 2025 y 2026 castigan más la pérdida de tiempo.'],
discutido:[['¿Debe anularse un gol por unos centímetros?',['Quienes lo defienden dicen que una línea es una línea. Otros recuerdan que la norma nació para evitar que alguien esperase junto a la portería, no para medir una rodilla. Hay propuestas para exigir una separación clara, que también tendría su propia frontera.']],['¿Se puede definir la mano sin interpretar?',['Contarlo todo como mano sería fácil de pitar, pero llevaría a buscar brazos rivales con el balón. Dejarlo a la intención obliga a leer pensamientos. El texto actual busca un término medio y no contenta a todos.']]]},
practica:{t:'Cuatro jugadas',p:['Decide antes de leer la respuesta. Los jugadores son inventados.'],preguntas:[
['Un delantero está solo ante el portero cuando le llega un saque de banda. ¿Vale?',['Sí. No hay fuera de juego en un saque de banda.']],
['Marta está adelantada y quieta en la banda. Su compañera marca desde el otro lado sin que Marta estorbe a nadie. ¿Vale?',['Sí. Estaba en posición adelantada, pero no intervino.']],
['A Leo le rebota el balón en el brazo, pegado al cuerpo, y el siguiente toque es un gol suyo con el pie. ¿Vale?',['El toque fue accidental y el brazo estaba en posición natural. La norma castiga **marcar con** el brazo. Si el gol llega enseguida tras el toque de la mano, los árbitros aplican una indicación específica y suelen anularlo. Es un buen ejemplo de caso para consultar el texto vigente.']],
['El portero sujeta el balón doce segundos. ¿Qué se pita?',['Saque de esquina para el rival. El límite es de ocho.']]]},
ejercicios:[
{p:'El portero tiene el balón 11 segundos. ¿Cuántos segundos se ha pasado del límite?',r:3,u:'s',tol:.01,pista:'El límite es de ocho.',sol:'11 − 8 = **3 segundos** de más.'},
{p:'Un delantero corre a 8 m/s y el defensa, en sentido contrario, a 4 m/s. ¿Cuántos centímetros cambia la distancia entre ellos en 0,02 segundos?',r:24,u:'cm',tol:.1,pista:'Suma velocidades y multiplica por el tiempo.',sol:'12 × 0,02 = 0,24 m, es decir, **24 centímetros**. Por eso importa tanto el instante exacto del pase.'}],
abierta:{p:'Un amigo dice: «Le dio en el brazo, es penalti y punto». Contéstale con las reglas y sin perder al amigo.',
rubrica:['Reconozco la parte razonable de su enfado.','Explico los criterios de la mano.','Aplico esos criterios a un ejemplo.','Admito que hay zona gris.'],
modelo:'Te entiendo, porque a simple vista parece fácil: el balón iba a puerta y le dio en el brazo. Pero la norma no castiga cualquier contacto. Pregunta dos cosas. La primera, si quiso tocarlo. La segunda, si tenía el brazo en una posición que hacía su cuerpo más grande sin necesidad. Piensa en un defensa que corre: los brazos se mueven para equilibrarse y nadie puede jugar con ellos atados. Si le disparan a un metro y lo tiene cerca del cuerpo, lo normal es no pitar. Si salta con el brazo abierto por encima de la cabeza, sí. En esta jugada, yo miraría dónde estaba el brazo antes del tiro y si pudo apartarlo. Y te doy la razón en algo: entre esos dos extremos hay muchas jugadas dudosas, y dos árbitros buenos pueden decidir distinto. Eso no convierte a ninguno en un ladrón.'},
resumen:['Posición adelantada más participación es igual a infracción.','No hay fuera de juego en saques de banda, puerta o esquina.','El brazo cuenta desde debajo de la axila.','Marcar con el brazo no vale nunca.','La ventaja deja seguir unos segundos.','El portero tiene ocho segundos para soltar el balón.'],
vocabulario:[['Penúltimo rival','Referencia para medir el fuera de juego.'],['Tiro libre indirecto','El que exige que otro jugador toque el balón antes del gol.'],['Ocasión manifiesta de gol','Situación en la que lo normal era poder marcar.'],['Ventaja','Decisión de no parar el juego tras una falta.'],['VAR','Árbitro asistente de vídeo.']],
test:[
['¿Cuándo se mide la posición de fuera de juego?',['Cuando el delantero recibe','Cuando el compañero toca el balón','Cuando el balón entra'],1,'Lo que ocurra después no cambia la posición.'],
['¿Qué parte del cuerpo no cuenta en el fuera de juego?',['El brazo','La cabeza','El pie'],0,'Con el brazo no se puede marcar.'],
['¿En qué saque puede haber fuera de juego?',['De esquina','De banda','De una falta'],2,'En los otros dos no se aplica.'],
['Marcas sin querer con el antebrazo. ¿Qué ocurre?',['Vale, porque fue sin querer','Se anula','Se repite la jugada'],1,'Con la mano o el brazo no se puede marcar.'],
['¿Qué recibe el rival si el portero retiene el balón más de ocho segundos?',['Un saque de esquina','Un penalti','Un tiro libre directo'],0,'Se cambió en 2025.'],
['Una falta temeraria se castiga con…',['Solo tiro libre','Tarjeta roja','Tarjeta amarilla'],2,'La roja se reserva para la fuerza excesiva.']],
fuentes:[
['Wikipedia. Fuera de juego','https://en.wikipedia.org/wiki/Offside_(association_football)'],
['Wikipedia. Faltas y conducta incorrecta','https://en.wikipedia.org/wiki/Fouls_and_misconduct_(association_football)'],
['IFAB (2026). Cambios en las reglas 2026/27','https://downloads.theifab.com/downloads/changes-to-the-laws-of-the-game-202627?l=en'],
['Wikipedia. Reglas de juego','https://en.wikipedia.org/wiki/Laws_of_the_Game_(association_football)']]})

ampliar('01.03',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué los equipos pasaron de jugar con ocho delanteros a jugar a veces con ninguno?',
clave:'Un sistema es un **punto de partida**, no una foto fija. Cada época respondió a un problema: una regla nueva, un rival mejor o un espacio sin defender. La historia táctica es una cadena de preguntas y respuestas.',
objetivos:['Leer un dibujo como 4-3-3 y saber qué no dice.','Ordenar los grandes sistemas y el problema que resolvían.','Comparar puntos fuertes y débiles.','Distinguir sistema, estilo y función.'],
requiere:['01.01'],abre:['01.04'],
desarrollo:[
{t:'Cómo se lee un sistema',p:['Los números cuentan jugadores de atrás hacia delante, sin el portero. Un **4-3-3** tiene cuatro defensas, tres centrocampistas y tres delanteros. Deben sumar diez.','Tres cosas distintas suelen confundirse:',{lista:['**Sistema:** dónde se coloca la gente al empezar.','**Estilo:** cómo quiere jugar, con más posesión o más directo.','**Función:** qué hace cada persona desde su sitio.']},'Dos equipos con el mismo dibujo pueden no parecerse en nada.']},
{t:'De la melé a la pirámide',p:['En el primer partido entre selecciones, Escocia contra Inglaterra en **1872**, los ingleses alinearon siete u ocho atacantes y los escoceses, seis. Acabó 0-0. Pocos pasaban el balón: se avanzaba regateando.[^1]','Al descubrir el pase hizo falta gente que lo recibiera por detrás. Apareció la **pirámide, 2-3-5**, dominante hasta los años treinta. Con ella ganó Uruguay el Mundial de 1930.[^1]']},
{t:'Una regla cambia el dibujo',p:['En 1925 el fuera de juego pasó a exigir dos rivales por delante en vez de tres.[^2] Atacar resultó más fácil. **Herbert Chapman**, en el Arsenal, retrasó a un centrocampista y lo hizo central. Nació la **WM**, un 3-2-2-3 que sobre el papel dibuja esas dos letras.[^1]','Es el ejemplo más claro de cómo una frase del reglamento mueve a veintidós personas.']},
{t:'Brasil, Italia y Holanda',p:[{tabla:{cab:['Sistema','Quién','Idea'],filas:[['4-2-4','Brasil, 1958','Laterales que también atacan'],['Catenaccio','Italia','Un defensa libre detrás de todos'],['4-3-3','Ajax y Holanda, años setenta','Intercambiar posiciones y presionar']]}},'El 4-2-4 fue el primer sistema que se nombró con números.[^1] El *catenaccio* quiere decir «cerrojo». El fútbol total neerlandés pedía que cualquiera supiera ocupar el sitio de otro.']},
{t:'El orden y sus respuestas',p:['El **4-4-2** en zona mandó en los noventa. El Milan ganó con él varias Copas de Europa, con las líneas muy juntas y el fuera de juego como arma.[^1]','La respuesta fue poner a alguien **entre las líneas**. El **4-2-3-1** lo hizo con un mediapunta. El **3-5-2**, con el que ganó Argentina en 1986, sumó gente en el centro y dejó las bandas a dos carrileros.[^1]']},
{t:'Hoy: un dibujo para cada momento',p:['Muchos equipos defienden en 4-4-2 y atacan en algo parecido a un **3-2-5**. Un lateral se mete en el centro o un mediocentro baja entre los centrales, y arriba se ocupan cinco carriles.','El **falso nueve** es un delantero que se aleja de la portería para recibir. Si el central lo sigue, deja un hueco. Si no lo sigue, está solo. Esa duda es el objetivo.']}],
debate:{probado:['El cambio del fuera de juego de 1925 impulsó nuevos sistemas.','El mismo dibujo puede acoger estilos opuestos.','El 4-2-4 de Brasil fue campeón del mundo en 1958.'],
discutido:[['¿Hay un sistema mejor que los demás?',['No se conoce ninguno que gane siempre. Depende de los jugadores, del rival y del tiempo de entrenamiento. Los estudios que comparan resultados por sistema tienen un problema: los equipos buenos eligen unos y los malos, otros.']],['¿Siguen sirviendo los números?',['Hay analistas que prefieren hablar de alturas, carriles y ocupación de zonas, porque un equipo cambia de forma muchas veces en un minuto. Los números siguen siendo útiles para empezar a hablar.']]]},
practica:{t:'Contar en el centro',p:['El Alameda, inventado, juega un 4-4-2. Su rival, el Portillo, un 4-3-3 con los tres centrocampistas muy juntos. En la primera parte, el Portillo tiene el balón casi siempre.'],preguntas:[
['¿Dónde está el problema?',['En el centro. Los dos mediocentros del Alameda defienden a tres rivales. Siempre queda uno libre.']],
['Propón dos soluciones sin hacer cambios.',['Retrasar a un delantero para que marque al que sobra: el 4-4-2 pasa a 4-4-1-1.','O meter hacia dentro al interior del lado contrario al balón. A cambio, esa banda queda más libre y hay que correr si el rival cambia el juego.']],
['¿Qué puede ganar el Alameda si no cambia nada?',['Dos delanteros contra dos centrales. Si roba y sale rápido, tiene igualdad arriba. Cada sistema regala algo y saca algo.']]]},
ejercicios:[
{p:'En un 4-2-3-1, ¿cuántos jugadores hay entre la defensa y el delantero?',r:5,u:'jugadores',tol:.01,pista:'Suma los dos números del medio.',sol:'2 + 3 = **5 jugadores**.'},
{p:'Un equipo con las líneas juntas ocupa 35 metros de largo y 40 de ancho. ¿Cuántos metros cuadrados toca cubrir a cada uno de sus diez jugadores de campo?',r:140,u:'m²',tol:.1,pista:'Calcula el área y divide.',sol:'35 × 40 / 10 = **140 metros cuadrados**. En todo el campo serían unos 700.'}],
abierta:{p:'Tu equipo aficionado pierde siempre por las bandas. ¿Qué cambiarías: el sistema, la función de alguien o el estilo?',
rubrica:['Averiguo primero la causa.','Distingo sistema, función y estilo.','Propongo un cambio pequeño y comprobable.','Digo qué pierdo a cambio.'],
modelo:'Antes de tocar el dibujo miraría cómo empiezan esas jugadas. Si el rival ataca la banda con dos y defendemos con uno, el problema es de ayudas. Le pediría al extremo que bajara a la altura del lateral cuando el balón esté en su lado. Es cambiar una función, y se puede probar el próximo domingo. Si nos pillan siempre después de perder el balón, la causa es otra: nuestro lateral sube y nadie ocupa su sitio. Entonces pediría al mediocentro de ese lado que se quede. Solo si con eso no basta pasaría a un sistema con tres centrales y dos carrileros, que protege mejor el ancho. Pero hay un precio: tendría un jugador menos en el centro o arriba. Y con un entrenamiento por semana, un sistema nuevo tarda en salir. Empezaría por lo pequeño, contaría cuántos centros nos hacen en dos partidos y decidiría con ese dato.'},
resumen:['Los números van de defensa a ataque y suman diez.','Sistema, estilo y función no son lo mismo.','La regla de 1925 ayudó a crear la WM.','El 4-2-4 fue el primero en llamarse con números.','Los equipos actuales cambian de dibujo según la fase.','Todo sistema gana en una zona y pierde en otra.'],
vocabulario:[['Pirámide','Sistema 2-3-5.'],['WM','Sistema 3-2-2-3 creado en los años veinte.'],['Líbero','Defensa sin marca fija, detrás de los demás.'],['Carrilero','Jugador que recorre toda la banda.'],['Mediapunta','Quien juega entre los centrocampistas y el delantero.'],['Falso nueve','Delantero centro que se aleja del área para recibir.']],
test:[
['¿Qué provocó la aparición de la WM?',['La llegada de las tarjetas','El cambio del fuera de juego de 1925','La creación del Mundial'],1,'Atacar se hizo más fácil y hubo que reforzar la defensa.'],
['En un 3-5-2, ¿quién cubre las bandas?',['Los carrileros','Los delanteros','El portero'],0,'Forman parte de los cinco del centro.'],
['¿Qué busca un falso nueve?',['Quedarse en el área pequeña','Defender a los laterales','Hacer dudar a los centrales'],2,'Seguirlo abre un hueco y no seguirlo lo deja libre.'],
['¿Qué selección ganó el Mundial de 1958 con un 4-2-4?',['Italia','Brasil','Países Bajos'],1,'Fue el primer sistema nombrado con números.'],
['Dos equipos juegan 4-3-3. ¿Qué puedes asegurar?',['Que parten de una colocación parecida','Que juegan al mismo estilo','Que presionan igual'],0,'El dibujo no dice cómo juegan.'],
['Un 4-4-2 contra tres centrocampistas suele sufrir…',['En la portería','En los saques de banda','En el centro del campo'],2,'Hay dos contra tres.']],
fuentes:[
['Wikipedia. Sistemas de juego','https://en.wikipedia.org/wiki/Formation_(association_football)'],
['Wikipedia. Fuera de juego: historia de la norma','https://en.wikipedia.org/wiki/Offside_(association_football)']]})

ampliar('01.04',{
tipo:'tema',minutos:45,
pregunta:'¿Qué pasa en los diez segundos después de perder el balón?',
clave:'Un partido se puede partir en **cuatro momentos**: atacar, perder el balón, defender y recuperarlo. Las dos transiciones duran unos segundos, son las más intensas y pillan al rival descolocado. Los buenos equipos las preparan mientras hacen otra cosa.',
objetivos:['Reconocer los cuatro momentos del juego.','Explicar para qué sirven amplitud, profundidad y apoyos.','Comparar presión alta, bloque medio y bloque bajo.','Entender la vigilancia mientras se ataca.'],
requiere:['01.03'],abre:['01.05','14.03'],
desarrollo:[
{t:'El ciclo',p:[{pasos:[['Ataque organizado','Tenemos el balón y el rival está colocado.'],['Transición defensiva','Acabamos de perderlo.'],['Defensa organizada','El rival lo tiene y nosotros estamos colocados.'],['Transición ofensiva','Acabamos de robarlo.']]},'El balón parado suele considerarse un quinto momento y tiene ficha propia: [[01.05]].']},
{t:'Atacar: hacer grande el campo',p:['Con el balón conviene separarse. La **amplitud**, con jugadores cerca de las bandas, obliga al rival a estirarse. La **profundidad**, con alguien que amenaza la espalda, lo obliga a retroceder. En medio aparecen los huecos.','Quien lleva el balón necesita al menos dos apoyos, a los lados y no en línea. Los triángulos salen de ahí.','El ataque avanza por fases: **salir** desde atrás, **progresar** entre líneas y **finalizar**. Muchas pérdidas graves ocurren en la primera, porque quedan cerca de la propia portería.']},
{t:'Defender: hacerlo pequeño',p:['Sin balón se hace lo contrario: juntarse. La distancia entre el primer y el último jugador se reduce, y se protege antes el centro que la banda.',{tabla:{cab:['Altura','Qué gana','Qué arriesga'],filas:[['Presión alta','Robar cerca del gol','Mucho espacio a la espalda'],['Bloque medio','Equilibrio','Dejar pensar al rival'],['Bloque bajo','Poco espacio detrás','Vivir cerca de tu área']]}},'Defender en **zona** es cuidar un espacio y a quien entre en él. Defender al **hombre** es seguir a una persona. Casi todos mezclan las dos.']},
{t:'Las transiciones, medidas',p:['En un estudio con GPS de un equipo de la primera división polaca hubo unas **50 transiciones por partido**, de 9 a 11 segundos de media. En ellas se esprintaba alrededor de **nueve veces más** por minuto que en el conjunto del partido.[^1]','Es un solo equipo y diez partidos. La cifra exacta variará, pero la idea se repite: quien no está preparado para correr en esos segundos llega tarde.']},
{t:'Tras perderla: presionar o replegar',p:['Hay dos respuestas. **Presionar enseguida** intenta recuperar antes de que el rival levante la cabeza. **Replegar** renuncia a eso y busca tener a todos detrás del balón.','La peor opción es que la mitad haga una cosa y la otra mitad, otra. Se abre un pasillo por el centro.']},
{t:'Atacar con seguro',p:['Mientras el equipo ataca, algunos se colocan pensando en la pérdida. En inglés se llama *rest defence*, y en español suele hablarse de **vigilancias**.','Un trabajo con 153 partidos de la Bundesliga vio que esos defensores solían estar en superioridad, con 1,7 jugadores más que los atacantes que quedaban arriba. Lo que más ayudaba era **recuperar el balón pronto**.[^2]']}],
debate:{probado:['Los segundos tras un cambio de posesión son de los más exigentes físicamente.','Presionar arriba deja espacio detrás.','Los equipos suelen guardar superioridad atrás mientras atacan.'],
discutido:[['¿Tener más el balón ayuda a ganar?',['Los grandes equipos suelen tenerlo más, pero también tienen mejores jugadores. Además, quien va ganando a menudo lo cede. La posesión sola dice poco: importa dónde se tiene y qué se crea con ella. Se analiza en [[14.03]].']],['¿Presión tras pérdida o repliegue?',['Hay campeones con las dos ideas. Presionar pide forma física y coordinación. Replegar pide paciencia y defender bien el área. La respuesta depende de qué jugadores hay y de cuántos partidos se juegan.']]]},
practica:{t:'El minuto 70',p:['El Olmo, inventado, gana 1-0. Sus dos laterales atacan a la vez y su mediocentro sube a rematar. Pierde el balón en el área rival. El contrario tiene a dos delanteros arriba.'],preguntas:[
['¿Qué riesgo hay?',['Quedan solo los dos centrales contra dos delanteros, con medio campo libre. Es un dos contra dos con mucho espacio.']],
['¿Qué cambiarías?',['Un solo lateral sube cada vez, y el mediocentro se queda delante de los centrales. Así hay tres o cuatro para vigilar a dos.','Quien perdió el balón presiona a quien lo tiene. No hace falta robarlo: basta con que no pueda pasar hacia delante durante tres segundos.']]]},
ejercicios:[
{p:'Hay 50 transiciones de 10 segundos en un partido. ¿Cuántos minutos suman?',r:8.33,u:'min',tol:.05,pista:'Pasa los segundos a minutos.',sol:'50 × 10 / 60 = **8,3 minutos**. Menos de una décima parte del partido.'},
{p:'Un equipo roba en su campo y llega al área rival, a 60 metros, en 9 segundos. ¿A qué velocidad media avanza la jugada?',r:6.67,u:'m/s',tol:.05,pista:'Divide.',sol:'60 / 9 = **6,7 m/s**, unos 24 km/h.'}],
abierta:{p:'Ves un partido en el que un equipo tiene el 65 % de posesión y pierde 0-2. Explica cómo pudo ocurrir y qué mirarías.',
rubrica:['Separo posesión y peligro.','Hablo de transiciones.','Tengo en cuenta el marcador.','Digo qué datos o vídeos buscaría.'],
modelo:'Tener el balón no es lo mismo que hacer daño. Puede que lo moviera de lado a lado delante de un equipo encerrado, sin entrar en el área. El otro esperó, robó y salió hacia el espacio que dejaban los laterales adelantados. Con dos o tres salidas buenas le bastó. También influye el orden: si el 0-1 llegó pronto, el que ganaba dejó de necesitar el balón y la posesión del rival creció por eso, no por jugar mejor. Para comprobarlo miraría tres cosas. Primero, los toques y los tiros dentro del área de cada uno, y la calidad de esas ocasiones. Segundo, dónde se perdieron los balones que acabaron en contraataque y cuántos jugadores quedaban atrás en ese momento. Tercero, cómo era la posesión antes y después del primer gol. Con eso sabría si fue mala suerte o si el plan del otro equipo funcionó.'},
resumen:['El juego se divide en cuatro momentos.','Atacar es agrandar el campo y defender, encogerlo.','Las transiciones duran unos diez segundos.','La presión alta deja espacio a la espalda.','Mientras se ataca hay que vigilar.','La posesión sola no mide el peligro.'],
vocabulario:[['Transición','Momento que sigue a un cambio de posesión.'],['Amplitud','Ocupar el campo a lo ancho.'],['Profundidad','Amenazar el espacio detrás de la defensa.'],['Repliegue','Vuelta ordenada hacia la propia portería.'],['Vigilancia','Colocación defensiva mientras se ataca.'],['Bloque','Conjunto del equipo cuando defiende junto.']],
test:[
['¿Qué momento empieza justo al perder el balón?',['Ataque organizado','Transición defensiva','Defensa organizada'],1,'Aún no estamos colocados.'],
['¿Qué busca la amplitud?',['Estirar a la defensa rival','Juntar a los propios jugadores','Perder tiempo'],0,'Así se abren huecos por dentro.'],
['¿Cuál es el riesgo de la presión alta?',['Que el portero se aburra','Que no haya fuera de juego','El espacio detrás de la defensa'],2,'Un pase largo puede dejarte solo ante el portero.'],
['Según el estudio polaco, ¿cuánto dura una transición media?',['Unos 2 segundos','Unos 10 segundos','Un minuto'],1,'Entre 9 y 11 segundos.'],
['¿Qué es defender en zona?',['Cuidar un espacio y a quien entre en él','Seguir siempre al mismo rival','Esperar todos dentro del área'],0,'Lo contrario es marcar al hombre.'],
['Un equipo va ganando y cede el balón. Su posesión baja. ¿Qué indica?',['Que juega peor seguro','Que hay un error en los datos','Que el marcador influye en la posesión'],2,'Hay que leerla con el resultado.']],
fuentes:[
['Bortnik y otros (2022). Exigencia física en las transiciones','https://pmc.ncbi.nlm.nih.gov/articles/PMC9536371'],
['Forcher y otros (2023). La vigilancia mientras se ataca','https://pmc.ncbi.nlm.nih.gov/articles/PMC10690503/']]})

ampliar('01.05',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué se ensaya tanto una jugada que acaba en gol una de cada cuarenta veces?',
clave:'Un córner aislado rinde poco. Pero hay muchos, se pueden **ensayar** y nadie puede quitarte el balón antes de sacar. En algunas ligas, más de una cuarta parte de los goles llega a balón parado. El portero es protagonista en las dos caras: evita esos goles y empieza los propios ataques.',
objetivos:['Medir cuánto vale un córner y un penalti.','Comparar defensa en zona, al hombre y mixta.','Describir la colocación y las decisiones de un portero.','Preparar una jugada de estrategia sencilla.'],
requiere:['01.04'],abre:['14.02'],
desarrollo:[
{t:'Cuánto vale el balón parado',p:['En la liga inglesa 2025/26, alrededor del **27,5 %** de los goles llegó así, según datos de Opta recogidos por un medio especializado.[^1] Entran en ese grupo córneres, faltas, saques de banda y penaltis.','En cambio, cada córner por separado rinde poco. En 1.517 córneres de la liga griega, el **26 %** acabó en tiro y el **2,6 %**, en gol.[^2] Con cinco por partido, un equipo marcaría así una vez cada siete u ocho partidos. Mejorar un poco a lo largo de una liga son varios puntos.']},
{t:'El córner por dentro',p:[{lista:['**Cerrado:** el balón gira hacia la portería. Complica al portero.','**Abierto:** se aleja. Es más fácil rematarlo con carrera.','**En corto:** un pase cercano que cambia el ángulo.']},'En aquel estudio, los abiertos acabaron en tiro algo más a menudo: 28,7 frente a 24,2 %. En goles, la diferencia no fue concluyente.[^2] La zona del penalti y el segundo palo dieron más remates que el primero.','Los atacantes hacen **bloqueos** legales, parecidos a los del baloncesto, y movimientos cruzados para soltar al mejor cabeceador.']},
{t:'Defender un córner',p:[{tabla:{cab:['Defensa','Ventaja','Riesgo'],filas:[['Al hombre','Cada uno sabe a quién sigue','Los bloqueos la rompen'],['En zona','Protege los sitios peligrosos','El rival llega con carrera'],['Mixta','Combina las dos','Exige más comunicación']]}},'También hay que pensar en la salida. Un córner mal sacado al portero acabó en contraataque el 14 % de las veces en el estudio griego.[^2] Atacar con ocho tiene un precio.']},
{t:'El penalti',p:['En las tandas de los Mundiales masculinos se han marcado alrededor de **tres de cada cuatro** (un 76 % en una muestra de cien tiros).[^3]','El portero debe tener al menos un pie sobre la línea cuando se golpea. Como el balón tarda menos de medio segundo, muchos se lanzan antes de verlo. Esperar en el centro es una opción que pocos eligen, quizá porque quedarse quieto y fallar parece peor.','¿Ayuda tirar primero en una tanda? Un estudio famoso habló de un 60 % de victorias. Otros con más datos apenas ven diferencia.[^4]']},
{t:'El portero moderno',p:[{pasos:[['Colocarse','En la línea que une el balón con el centro de la portería. Un paso adelante reduce el ángulo.'],['Pararse','Los pies deben estar quietos y separados cuando llega el tiro.'],['Decidir','Blocar si puede, desviar a un lado si no.'],['Levantarse','El rebote llega enseguida.'],['Jugar','Elegir entre pase corto, largo o pausa.']]},'Desde **1992** no puede coger con la mano un pase voluntario con el pie de un compañero.[^5] Esa norma obligó a los porteros a aprender a jugar con los pies. Algunos salen lejos del área para cortar pases: son los **porteros líberos**. El riesgo es que los superen con un tiro largo.']},
{t:'Salir o quedarse',p:['En un centro, dudar es lo peor. Si sale, debe llegar. Si se queda, debe estar bien colocado. En un mano a mano conviene acercarse rápido y frenar antes del tiro, con el cuerpo grande y sin tirarse pronto.']}],
debate:{probado:['La mayoría de los córneres no acaba en tiro.','Se marcan cerca de tres de cada cuatro penaltis en las tandas mundialistas.','El cambio de 1992 obligó al portero a usar más los pies.'],
discutido:[['¿Zona u hombre en los córneres?',['No hay una respuesta única. Los porcentajes de gol son tan bajos que hacen falta miles de jugadas para ver diferencias, y los equipos que usan cada sistema no son iguales. Pesa más ejecutar bien lo elegido.']],['¿Se entrena un penalti?',['Se puede ensayar el golpeo y la rutina. La presión de una final no se reproduce del todo, pero llegar con el lado decidido y un ritual propio reduce las dudas.']]]},
practica:{t:'Una temporada de córneres',p:['El Vega, inventado, saca 200 córneres en una temporada y marca con el 2,5 %. Contrata a alguien para prepararlos y pasa al 4 %.'],preguntas:[
['¿Cuántos goles gana?',['Antes: 200 × 0,025 = **5**. Después: 200 × 0,04 = **8**. Son tres más.']],
['¿Puedes asegurar que es por el trabajo?',['No con una sola temporada. Con números tan bajos, el azar puede sumar o quitar dos o tres goles. Miraría también los remates: si pasan del 25 al 35 %, la mejora es más creíble, porque hay más casos.']]]},
ejercicios:[
{p:'Un equipo saca 240 córneres y el 2,5 % acaba en gol. ¿Cuántos goles son?',r:6,u:'goles',tol:.01,pista:'Multiplica por 0,025.',sol:'240 × 0,025 = **6 goles**.'},
{p:'Un penalti sale a 25 m/s desde 11 metros. ¿Cuántos segundos tarda en llegar?',r:.44,u:'s',tol:.01,pista:'Divide distancia entre velocidad.',sol:'11 / 25 = **0,44 segundos**, sin contar que el aire lo frena.'},
{p:'Con un 76 % de acierto, ¿cuántos goles esperas en cinco penaltis?',r:3.8,u:'goles',tol:.01,pista:'Multiplica.',sol:'5 × 0,76 = **3,8 goles**.'}],
abierta:{p:'Entrenas a un equipo juvenil con una hora a la semana. ¿Dedicas tiempo al balón parado? Diseña el plan.',
rubrica:['Decido un tiempo razonable.','Elijo pocas jugadas y las repito.','Incluyo la defensa.','Cuido la seguridad en los cabezazos.'],
modelo:'Sí, pero solo diez minutos al final, porque a esa edad lo principal es tocar mucho el balón. Elegiría dos jugadas de ataque. La primera, un córner abierto a la zona del penalti, con dos jugadores que arrancan desde atrás y otro que estorba dentro de lo legal al mejor defensa. La segunda, un córner en corto, para cuando el rival defienda con todos dentro. Las haríamos cada semana igual, con una señal sencilla. En defensa, usaría una mixta: tres en la zona del área pequeña y el resto con su pareja, y uno arriba para que el rival no suba con todos. Hablaría con la portera para que mande ella: si grita «mía», nadie más salta. Limitaría los cabezazos en el entrenamiento y usaría balones más blandos, por prudencia. Apuntaría cuántos remates sacamos en cada partido, no solo los goles, para saber si mejora.'},
resumen:['Un córner acaba en gol pocas veces, pero hay muchos.','Los abiertos y los cerrados plantean problemas distintos.','La defensa puede ser en zona, al hombre o mixta.','En las tandas mundialistas se marcan tres de cada cuatro penaltis.','El portero debe estar quieto cuando llega el tiro.','Desde 1992 se le exige jugar con los pies.'],
vocabulario:[['Balón parado','Jugada que empieza con el balón quieto.'],['Córner','Saque de esquina.'],['Segundo palo','El más lejano al balón.'],['Blocar','Atrapar el balón sin dejar rebote.'],['Portero líbero','El que actúa como un defensa más.'],['Barrera','Fila de defensas ante un tiro libre.']],
test:[
['De cada cien córneres del estudio griego, ¿cuántos acabaron en gol?',['Unos 26','Entre 2 y 3','Unos 10'],1,'El 26 % fueron los tiros.'],
['¿Qué es un córner cerrado?',['El que gira hacia la portería','El que se saca en corto','El que se repite'],0,'Obliga al portero a decidir.'],
['¿Qué debe hacer un portero cuando llega el tiro?',['Correr hacia delante','Saltar siempre','Tener los pies quietos'],2,'Así puede impulsarse a cualquier lado.'],
['¿Qué cambió en 1992?',['Se creó el penalti','El portero no puede coger cesiones con el pie','Se amplió la portería'],1,'Aceleró el juego.'],
['Si defiendes un córner solo al hombre, ¿qué te hará daño?',['Los bloqueos','Los saques en largo','El viento'],0,'Separan a cada defensor de su pareja.'],
['¿Está demostrado que tirar primero da ventaja en una tanda?',['Sí, siempre','No se ha estudiado','Los estudios no coinciden'],2,'Los más amplios apenas ven diferencia.']],
fuentes:[
['Total Football Analysis (2026). El balón parado en la liga inglesa','https://totalfootballanalysis.com/set-piece-analysis/premier-league-set-pieces'],
['Plakias y otros (2023). Eficacia de los córneres directos','https://e-space.mmu.ac.uk/631532/1/The%20effectiveness%20of%20direct%20corners%20in%20high%20level%20soccer%20depending%20on%20the%20type%20and%20the%20zone%20of%20delivery.pdf'],
['Pereira y Patching (2021). Hacia dónde se tiran los penaltis','https://pmc.ncbi.nlm.nih.gov/articles/PMC8414810'],
['Wikipedia. Tanda de penaltis','https://en.wikipedia.org/wiki/Penalty_shoot-out_(association_football)'],
['Wikipedia. Portero','https://en.wikipedia.org/wiki/Goalkeeper_(association_football)']]})

ampliar('01.06',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo se convierte un torneo de trece equipos en uno de cuarenta y ocho?',
clave:'Los torneos de selecciones reúnen a los mejores jugadores de cada país durante unas semanas. Se juegan pocos partidos y a eliminación directa: por eso **ganar es muy difícil** y las sorpresas abundan. Su historia también cuenta quién manda en el fútbol.',
objetivos:['Ordenar la historia del Mundial y sus ampliaciones.','Explicar cómo se clasifica un equipo y cómo avanza.','Comparar los torneos de cada continente.','Leer un palmarés sin sacar conclusiones exageradas.'],
requiere:['01.01'],abre:['01.08','01.12'],
desarrollo:[
{t:'El nacimiento del Mundial',p:['Antes de 1930, el gran torneo internacional era el olímpico. La FIFA quiso uno propio y lo organizó en **Uruguay en 1930**, con **13 equipos**. Los uruguayos ganaron 4-2 a Argentina en la final.[^1]','No hubo ediciones en 1942 ni en 1946, por la Segunda Guerra Mundial. El primer trofeo, la copa Jules Rimet, se lo quedó Brasil tras ganar tres veces. Lo robaron en 1983 y nunca apareció. El actual es de 1974.[^1]']},
{t:'Crecer',p:[{tabla:{cab:['Desde','Equipos'],filas:[['1930','13'],['1934','16, casi siempre'],['1982','24'],['1998','32'],['2026','48']]}},'Más plazas dan entrada a más países y también más partidos que vender. El precio es un calendario más largo.']},
{t:'El formato actual',p:['En 2026 hubo **12 grupos de cuatro**. Pasaron los dos primeros y los **ocho mejores terceros**. Después, eliminatorias desde dieciseisavos. En total, 104 partidos en tres países: Estados Unidos, México y Canadá.[^2]','Antes está la fase de clasificación, que dura unos dos años. Cada confederación reparte sus plazas a su manera.']},
{t:'2026, la segunda de España',p:['España ganó la final a Argentina por **1-0 en la prórroga**, con gol de Ferran Torres, el 19 de julio en Nueva Jersey. Inglaterra fue tercera. Rodri recibió el premio al mejor jugador y Kylian Mbappé fue el máximo goleador, con 10 tantos.[^2][^3]','Era su segundo título, después del de Sudáfrica 2010.']},
{t:'Los torneos continentales',p:[{tabla:{cab:['Torneo','Primera edición','Más títulos'],filas:[['Copa América','1916','Argentina, 16'],['Copa Asia','1956','Japón, 4'],['Copa África','1957','Egipto, 7'],['Eurocopa','1960','España, 4']]}},'La **Copa América** es la más antigua.[^4] La **Eurocopa** empezó con solo cuatro selecciones en la fase final y ahora reúne 24.[^5] Los otros dos se explican en [[01.12]].']},
{t:'Partidos que no son torneo',p:['Las selecciones juegan además ligas de naciones y amistosos. Sirven para repartir plazas, sumar puntos en la clasificación mundial y probar jugadores. Los clubes, que pagan los sueldos, suelen pedir menos fechas. Es uno de los conflictos permanentes del fútbol.']}],
debate:{probado:['El Mundial ha pasado de 13 a 48 selecciones.','Ocho países han ganado el Mundial masculino.','En la Eurocopa, España es la que más títulos tiene.'],
discutido:[['¿Mejora el Mundial con 48 equipos?',['A favor: más países, más aficiones y más ilusión en lugares que nunca llegaban. En contra: más viajes, más calor y más partidos desiguales. El de 2026 tuvo récord de asistencia total, pero también se jugaron cuarenta partidos más que en 2022.[^2]']],['¿Gana el mejor?',['En una eliminatoria a un partido, el favorito cae a menudo. El Mundial premia a quien mejor rinde en siete u ocho partidos, no a quien sería primero en una liga de un año. Para muchos, ahí está la gracia.']]]},
vigentes:[
{n:'Campeona del mundo',v:'España',d:'2026. Tiene dos títulos.',f:2,revisada:'2026-12-31'},
{n:'País con más Mundiales',v:'Brasil, 5',d:'Le siguen Alemania e Italia, con 4, y Argentina, con 3.',f:1,revisada:'2026-12-31'},
{n:'Campeona de Europa',v:'España',d:'Ganó 2-1 a Inglaterra en 2024.',f:5,revisada:'2026-12-31'},
{n:'Campeona de América',v:'Argentina',d:'Ganó 1-0 a Colombia en 2024.',f:4,revisada:'2026-12-31'},
{n:'Máximo goleador en Mundiales',v:'Kylian Mbappé, 22',d:'Just Fontaine conserva el récord de una edición, con 13 en 1958.',f:1,revisada:'2026-12-31'},
{n:'Próximo Mundial',v:'2030',d:'España, Portugal y Marruecos, con partidos inaugurales en Argentina, Paraguay y Uruguay.',f:1,revisada:'2026-12-31'}],
practica:{t:'¿Qué probabilidad tiene el favorito?',p:['Una selección inventada es muy buena. Calculamos que pasa cada eliminatoria con un 70 % de probabilidad. Desde dieciseisavos hay cinco rondas: dieciseisavos, octavos, cuartos, semifinal y final.'],preguntas:[
['¿Qué probabilidad tiene de ganar las cinco?',['0,7 × 0,7 × 0,7 × 0,7 × 0,7 = 0,168. Un **17 %**.','La gran favorita no gana cinco de cada seis veces.']],
['¿Y con cuatro rondas, como en el formato de 32?',['0,7⁴ = 0,24. Un **24 %**. Añadir una ronda baja las opciones del mejor.','Es una cuenta simple: supone la misma probabilidad en todas, aunque los rivales mejoran al avanzar.']]]},
ejercicios:[
{p:'En un grupo de cuatro equipos juegan todos contra todos una vez. ¿Cuántos partidos hay?',r:6,u:'partidos',tol:.01,pista:'Cada equipo juega tres y cada partido se cuenta dos veces.',sol:'4 × 3 / 2 = **6 partidos**.'},
{p:'En 2026 hubo 12 grupos de 6 partidos y 104 partidos en total. ¿Cuántos fueron de eliminatorias?',r:32,u:'partidos',tol:.01,pista:'Resta los de grupos.',sol:'104 − 72 = **32 partidos**, con el del tercer puesto incluido.'},
{p:'Se marcaron 308 goles en 104 partidos. ¿Cuántos por partido?',r:2.96,u:'goles',tol:.01,pista:'Divide.',sol:'308 / 104 = **2,96**.'}],
abierta:{p:'Tu país pequeño puede organizar un gran torneo junto a otros dos. ¿Qué preguntarías antes de decir que sí?',
rubrica:['Pregunto por costes y quién los paga.','Pienso en el uso posterior de los estadios.','Incluyo a la población y a los trabajadores.','Reconozco los beneficios posibles.'],
modelo:'Empezaría por el dinero: cuánto cuesta, quién asume los sobrecostes y qué parte de los ingresos se queda el organizador internacional. Muchas veces las entradas y la televisión no van al país. Después preguntaría por los estadios. Si ya existen y se usan cada semana, bien. Si hay que levantar uno de cincuenta mil plazas en una ciudad sin equipo que lo llene, no. Compartir la sede ayuda, porque cada uno pone lo que tiene. Querría saber también qué ganan los vecinos: transporte, campos de barrio, empleo que dure más de un mes. Y qué pierden, como alquileres más caros o calles cerradas. Exigiría condiciones laborales dignas en las obras y cuentas públicas que cualquiera pueda consultar. No lo rechazaría de entrada. Un torneo une a la gente, trae visitantes y acelera obras pendientes. Pero diría que sí con un presupuesto cerrado y un plan para el día después.'},
resumen:['El primer Mundial fue en 1930, con 13 equipos.','Desde 2026 participan 48.','España ganó en 2010 y en 2026.','La Copa América es el torneo continental más antiguo.','En las eliminatorias a un partido, el favorito cae a menudo.','Clubes y selecciones compiten por el calendario.'],
vocabulario:[['Confederación','Organización que agrupa a las federaciones de un continente.'],['Fase de clasificación','Partidos previos para obtener plaza.'],['Mejor tercero','Tercero de grupo que avanza por sus resultados.'],['Eliminatoria','Cruce en el que el perdedor queda fuera.'],['Palmarés','Lista de títulos.']],
test:[
['¿Dónde se jugó el primer Mundial?',['En Brasil','En Uruguay','En Italia'],1,'Fue en 1930.'],
['¿Cuántas selecciones hubo en 2026?',['48','32','24'],0,'En 2022 habían sido 32.'],
['¿Cuál es el torneo continental más antiguo?',['La Eurocopa','La Copa África','La Copa América'],2,'Se juega desde 1916.'],
['¿Quién marcó el gol de la final de 2026?',['Lionel Messi','Ferran Torres','Kylian Mbappé'],1,'Fue en la prórroga.'],
['Añadir una ronda eliminatoria…',['Reduce las opciones del favorito','Las aumenta','No cambia nada'],0,'Hay una ocasión más de caer.'],
['¿Qué terceros pasaban de ronda en 2026?',['Todos','Ninguno','Los ocho mejores'],2,'Había doce grupos.']],
fuentes:[
['Wikipedia. Copa Mundial de la FIFA','https://en.wikipedia.org/wiki/FIFA_World_Cup'],
['Wikipedia. Mundial de 2026','https://en.wikipedia.org/wiki/2026_FIFA_World_Cup'],
['Sky Sports (2026). España 1-0 Argentina','https://www.skysports.com/football/news/13564318/2026-world-cup-spain-1-0-argentina-aet-ferran-torres-extra-time-winner-secures-spains-second-title'],
['Wikipedia. Copa América','https://en.wikipedia.org/wiki/Copa_Am%C3%A9rica'],
['Wikipedia. Eurocopa','https://en.wikipedia.org/wiki/UEFA_European_Championship']]})

ampliar('01.07',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué una clasificación única de 36 equipos sustituyó a los grupos de siempre?',
clave:'Europa tiene tres grandes torneos masculinos de clubes, ordenados por nivel. Desde 2024 comparten una **fase de liga**: una sola tabla, rivales sorteados y pocos partidos sin nada en juego. Después llegan las eliminatorias, donde todo se decide en noventa minutos o en ciento ochenta.',
objetivos:['Situar las tres competiciones masculinas y la Liga de Campeones femenina.','Explicar cómo funciona la fase de liga.','Calcular un cruce a ida y vuelta.','Entender por qué se reparten las plazas por países.'],
requiere:['01.01'],abre:['01.09','15.02'],
desarrollo:[
{t:'Una idea de periodistas',p:['Dos redactores del diario francés *L\'Équipe* propusieron enfrentar a los campeones de cada país. La **Copa de Europa** empezó en la temporada 1955-56. El **Real Madrid** ganó las cinco primeras ediciones.[^1]','En 1992 pasó a llamarse **Liga de Campeones**. Dejó de ser solo para campeones y fue admitiendo a varios equipos de las ligas más fuertes. Ganó partidos, dinero y audiencia.']},
{t:'Tres escalones',p:[{tabla:{cab:['Torneo','Desde','Nivel'],filas:[['Liga de Campeones','1955','Primero'],['Liga Europa','1971','Segundo'],['Liga Conferencia','2021','Tercero']],pie:'La Liga Europa se llamó Copa de la UEFA hasta 2009.'}},'El **Sevilla** es el rey del segundo escalón, con siete títulos.[^2] El tercero se creó para que más países llegaran lejos.[^3] La **Supercopa** enfrenta a los campeones de los dos primeros.']},
{t:'La fase de liga',p:['En la Liga de Campeones hay **36 equipos en una tabla**. Cada uno juega **ocho partidos** contra ocho rivales distintos, cuatro en casa y cuatro fuera. Se sortean dos de cada uno de los cuatro bombos.[^4]',{tabla:{cab:['Puesto','Qué pasa'],filas:[['1 a 8','Directos a octavos'],['9 a 24','Eliminatoria previa'],['25 a 36','Eliminados']]}},'No juegas contra casi nadie de tu tabla. Por eso importa tanto la suerte del sorteo y la diferencia de goles.']},
{t:'Las eliminatorias',p:['Cada cruce tiene **ida y vuelta**, salvo la final. Se suman los goles de los dos partidos. Si hay empate, prórroga y penaltis. La antigua norma de que los goles fuera valían doble ya no se aplica en los torneos de la UEFA.','La final es a un partido, en un campo elegido años antes.']},
{t:'Las mujeres',p:['La primera edición de la Copa Femenina de la UEFA fue la de 2001-02 y hoy se llama **Liga de Campeones Femenina**. Desde 2025-26 usa también una liga única, con seis partidos por equipo. Los cuatro primeros van directos a cuartos.[^5]','El **Lyon** domina el palmarés, con ocho títulos.[^5]']},
{t:'¿Quién puede entrar?',p:['Las plazas dependen del **coeficiente** de cada país: una puntuación basada en los resultados de sus clubes en los últimos años. A mejor coeficiente, más equipos.','Funciona como un círculo. Quien juega más, ingresa más, ficha mejor y suma más puntos. Para los demás, entrar es cada vez más difícil. El reparto de ese dinero se estudia en [[15.02]].']}],
debate:{probado:['El Real Madrid es el club con más Copas de Europa.','La fase de liga con 36 equipos se estrenó en 2024-25.','El Sevilla es quien más veces ha ganado la Liga Europa.'],
discutido:[['¿Es mejor el formato nuevo?',['Hay más cruces entre grandes y casi todos llegan a la última jornada con algo en juego. A cambio, hay más partidos, viajes y lesiones posibles, y la tabla compara calendarios diferentes.']],['¿Deberían jugar solo los campeones?',['Sería fiel a la idea original y daría más opciones a ligas pequeñas. Dejaría fuera a equipos muy fuertes que quedaron segundos, y las televisiones pagarían menos. En el fondo se discute si el torneo es un premio o un espectáculo.']]]},
vigentes:[
{n:'Liga de Campeones',v:'Paris Saint-Germain',d:'2026. 1-1 con el Arsenal y 4-3 en los penaltis. Segundo título seguido.',f:6,revisada:'2026-12-31'},
{n:'Liga Europa',v:'Aston Villa',d:'2026. Ganó 3-0 al Friburgo.',f:6,revisada:'2026-12-31'},
{n:'Liga Conferencia',v:'Crystal Palace',d:'2026. Ganó 1-0 al Rayo Vallecano.',f:6,revisada:'2026-12-31'},
{n:'Liga de Campeones Femenina',v:'Barcelona',d:'2026. Ganó 4-0 al Lyon. Cuarto título.',f:6,revisada:'2026-12-31'},
{n:'Supercopa de Europa',v:'Paris Saint-Germain',d:'2026. Ganó 2-1 al Aston Villa.',f:6,revisada:'2026-12-31'},
{n:'Club con más Copas de Europa',v:'Real Madrid, 15',d:'La última, en 2024.',f:1,revisada:'2026-12-31'},
{n:'Máximo goleador histórico',v:'Cristiano Ronaldo, 140',d:'Le sigue Lionel Messi, con 129.',f:1,revisada:'2026-12-31'}],
practica:{t:'La última jornada',p:['Quedan noventa minutos de la fase de liga. Tres equipos inventados están así.',{tabla:{cab:['Equipo','Puesto','Puntos'],filas:[['Faro','8.º','15'],['Delta','9.º','14'],['Cumbre','25.º','9']]}}],preguntas:[
['¿Qué se juega cada uno?',['Faro defiende el pase directo a octavos. Delta quiere quitárselo y ahorrarse dos partidos. Cumbre necesita subir un puesto para seguir vivo.']],
['Faro empata y Delta gana. ¿Qué ocurre?',['Faro queda con 16 y Delta, con 17. Delta entra entre los ocho, si nadie más le adelanta, y Faro irá a la eliminatoria previa.','Dos partidos más en febrero pueden costar cansancio en la liga nacional.']]]},
ejercicios:[
{p:'En la fase de liga hay 36 equipos y cada uno juega 8 partidos. ¿Cuántos partidos se disputan?',r:144,u:'partidos',tol:.1,pista:'Cada partido cuenta para dos equipos.',sol:'36 × 8 / 2 = **144 partidos**.'},
{p:'Un equipo pierde 1-3 la ida. ¿Con cuántos goles de diferencia debe ganar la vuelta para pasar sin prórroga?',r:3,u:'goles',tol:.01,pista:'Perdió por dos.',sol:'Necesita ganar por **3 goles**. Con dos, habría prórroga.'},
{p:'Un equipo gana cuatro partidos, empata dos y pierde dos. ¿Cuántos puntos suma?',r:14,u:'puntos',tol:.01,pista:'Tres por victoria.',sol:'12 + 2 = **14 puntos**.'}],
abierta:{p:'Un club pequeño llega por primera vez a la fase de liga. ¿Qué debería hacer con el dinero que va a ganar?',
rubrica:['Distingo ingresos que se repiten y los que no.','Propongo inversiones duraderas.','Evito compromisos que no pueda pagar después.','Tengo en cuenta el equipo y la afición.'],
modelo:'Lo primero sería no creerse rico. Ese dinero llega una vez y quizá no vuelva el año siguiente. Yo separaría una parte para pagar deudas y otra como colchón. Con el resto invertiría en cosas que se queden: campos de entrenamiento, cantera, un buen servicio médico y gente que analice fichajes. También subiría algo los sueldos, porque la plantilla se lo ha ganado y habrá ofertas, pero con primas ligadas a jugar en Europa. Así, si no se repite la clasificación, el gasto baja solo. No haría un fichaje carísimo a cinco años, porque lo pagarían los que vengan después. Haría algún refuerzo, ya que habrá más partidos y la liga nacional es la que da de comer. Y pondría entradas asequibles para la afición: muchos llevan toda la vida esperando esas noches, y un estadio lleno vale puntos.'},
resumen:['La Copa de Europa empezó en 1955.','Hay tres torneos masculinos por niveles.','La fase de liga reúne a 36 equipos en una tabla.','Los ocho primeros pasan directamente a octavos.','En los cruces se suman los dos partidos.','Las plazas dependen del coeficiente de cada país.'],
vocabulario:[['Fase de liga','Primera ronda con una sola clasificación.'],['Bombo','Grupo de equipos de nivel parecido en un sorteo.'],['Coeficiente','Puntuación que ordena a países y clubes.'],['Ida y vuelta','Cruce a dos partidos, uno en cada campo.'],['Global','Suma de los goles de un cruce.']],
test:[
['¿Cuántos equipos juegan la fase de liga?',['32','36','48'],1,'Comparten una sola clasificación.'],
['¿Qué pasa con el 12.º clasificado?',['Juega una eliminatoria previa','Va directo a octavos','Queda eliminado'],0,'Es para los puestos 9 a 24.'],
['¿Quién ha ganado más veces la Liga Europa?',['El Real Madrid','El Liverpool','El Sevilla'],2,'Tiene siete títulos.'],
['¿Quién propuso la Copa de Europa?',['Un rey','Dos periodistas franceses','La FIFA'],1,'Trabajaban en L\'Équipe.'],
['Pierdes 0-1 la ida y ganas 1-0 la vuelta. ¿Qué ocurre?',['Hay prórroga','Pasas tú','Pasa el rival'],0,'El global es 1-1.'],
['¿De qué dependen las plazas de cada país?',['De su población','Del número de estadios','De sus resultados recientes en Europa'],2,'Los mide el coeficiente.']],
fuentes:[
['Wikipedia. Liga de Campeones de la UEFA','https://en.wikipedia.org/wiki/UEFA_Champions_League'],
['Wikipedia. Liga Europa','https://en.wikipedia.org/wiki/UEFA_Europa_League'],
['Wikipedia. Liga Conferencia','https://en.wikipedia.org/wiki/UEFA_Conference_League'],
['Wikipedia. Liga de Campeones 2025-26','https://en.wikipedia.org/wiki/2025%E2%80%9326_UEFA_Champions_League'],
['Wikipedia. Liga de Campeones Femenina','https://en.wikipedia.org/wiki/UEFA_Women%27s_Champions_League'],
['UEFA (2026). Todos los campeones del año','https://www.uefa.com/uefaconferenceleague/news/02ac-227009843f05-43c905c8c2e4-1000--roll-of-honour-2026-all-the-uefa-trophy-winners/']]})

ampliar('01.08',{
tipo:'tema',minutos:45,
pregunta:'¿Cuánto tiempo perdió el fútbol femenino por una prohibición de una sola frase?',
clave:'El fútbol femenino no es nuevo: en 1920 llenaba estadios en Inglaterra. En **1921** la federación lo expulsó de sus campos y otros países hicieron algo parecido. El crecimiento actual no parte de cero: **recupera medio siglo perdido**.',
objetivos:['Contar los primeros años, la prohibición y el regreso.','Situar el Mundial, la Eurocopa y las ligas profesionales.','Analizar cifras de público sin comparaciones tramposas.','Distinguir diferencias físicas, económicas y de historia.'],
requiere:['01.01'],abre:['01.09','15.08'],
desarrollo:[
{t:'Los comienzos',p:['**Nettie Honeyball** impulsó en Inglaterra el British Ladies\' Football Club. En marzo de **1895** jugó el primer partido femenino con registro oficial en ese país.[^1]','Durante la Primera Guerra Mundial, muchas mujeres trabajaban en fábricas y formaron equipos. El más famoso, el **Dick, Kerr Ladies**, de Preston, jugó en 1920 contra una selección francesa.[^1] Recaudaban dinero para fines benéficos y atraían a mucho público.']},
{t:'La prohibición',p:['En diciembre de **1921**, la federación inglesa pidió a sus clubes que no cedieran campos a las mujeres. Dijo que el fútbol era «bastante inadecuado para las mujeres y no debe fomentarse».[^1] La medida duró hasta **1970**.','No impedía jugar en un parque, pero quitaba estadios, árbitros, taquilla y prensa. Sin eso no hay liga posible.']},
{t:'El regreso',p:[{pasos:[['1971','Un Mundial no oficial en México reúne en la final a unas 110.000 personas.'],['1984','Primera Eurocopa de la UEFA, que gana Suecia.'],['1991','Primer Mundial de la FIFA, en China. Lo gana Estados Unidos.'],['1996','Entra en los Juegos Olímpicos.'],['2023','El Mundial pasa a 32 selecciones. Gana España.']]},'Las fechas y la asistencia de 1971 son de las historias generales del deporte.[^1] El Mundial de 2031 será el primero con 48 selecciones.[^2]']},
{t:'España, de la periferia al centro',p:['La liga española nació en 1988. Obtuvo la categoría profesional en 2020 y se convirtió en **Liga F**, con 16 equipos.[^3]','El **Barcelona** ha ganado la liga cada año desde 2020 y es una de las bases de la selección campeona del mundo. En 2022 llenó el Camp Nou con **91.648** personas en un partido europeo.[^1]','El título de 2023 abrió además una crisis en la federación: las jugadoras exigieron cambios profundos en la institución.']},
{t:'El mismo reglamento',p:['Campo, portería, balón y tiempo son **iguales** que en el fútbol masculino. De media, los hombres corren más rápido y saltan más. Eso influye en algunos detalles, como la altura que alcanza una portera, y no convierte un juego en una versión del otro.','Las jugadoras sufren más roturas del **ligamento cruzado anterior**. Las causas son varias y se estudian en [[13.12]]. Los calentamientos preventivos ayudan.']},
{t:'El dinero',p:['Los sueldos y premios son mucho menores, porque ingresa menos. Pero ingresa menos, en parte, porque se invirtió tarde y se emitió poco. Es difícil separar causa y efecto. Lo que sí se ve es que, cuando hay buenos horarios, estadios y promoción, el público responde.']}],
debate:{probado:['La federación inglesa vetó sus campos al fútbol femenino de 1921 a 1970.','El primer Mundial oficial fue en 1991.','El Lyon y el Barcelona suman la mayoría de los últimos títulos europeos.'],
discutido:[['¿Deben cobrar lo mismo las selecciones masculina y femenina?',['Varias federaciones pagan primas iguales por representar al país. Quienes lo defienden subrayan que es el mismo trabajo y que hubo discriminación. Quienes no, que los ingresos difieren. Cabe un punto medio: repartir el mismo **porcentaje** de lo que genera cada torneo.']],['¿Ayuda que los grandes clubes masculinos tengan equipo femenino?',['Aportan medios, estadio y marca. El riesgo es que lo traten como un gasto secundario y lo recorten en una mala temporada. Los clubes independientes tienen más libertad y menos dinero.']]]},
vigentes:[
{n:'Campeona del mundo',v:'España',d:'Ganó 1-0 a Inglaterra en 2023. El próximo Mundial será en Brasil, en 2027.',f:2,revisada:'2026-12-31'},
{n:'País con más Mundiales',v:'Estados Unidos, 4',d:'Alemania tiene dos. Noruega, Japón y España, uno.',f:2,revisada:'2026-12-31'},
{n:'Campeona de Europa',v:'Inglaterra',d:'Ganó a España en los penaltis en 2025.',f:4,revisada:'2026-12-31'},
{n:'Campeón de la Liga de Campeones',v:'Barcelona',d:'2026. Ganó 4-0 al Lyon.',f:5,revisada:'2026-12-31'},
{n:'Campeón de Liga F',v:'Barcelona',d:'Temporada 2025-26, con 87 puntos.',f:3,revisada:'2026-12-31'},
{n:'Máxima goleadora en Mundiales',v:'Marta, 17',d:'Brasil.',f:2,revisada:'2026-12-31'}],
practica:{t:'Una comparación tramposa',p:['Un titular inventado dice: «El fútbol femenino no interesa: la final de Copa reunió a 20.000 personas y la masculina, a 60.000».'],preguntas:[
['¿Qué falta por saber?',['El **aforo**, el precio, la hora, la promoción y la distancia que hizo la gente. Si el estadio era de 20.000, estaba lleno.']],
['¿Con qué lo compararías?',['Con la misma final de años anteriores. Si pasó de 5.000 a 20.000, el interés se ha multiplicado por cuatro. Mide si crece, no si ya ha alcanzado a quien le lleva cien años de ventaja.']]]},
ejercicios:[
{p:'La prohibición inglesa empezó en 1921 y acabó en 1970. ¿Cuántos años duró, aproximadamente?',r:49,u:'años',tol:1,pista:'Resta.',sol:'1970 − 1921 = **49 años**.'},
{p:'Un equipo pasa de 1.500 espectadores de media a 2.400. ¿Cuánto ha crecido?',r:60,u:'%',tol:.1,pista:'Divide el aumento entre el valor inicial.',sol:'900 / 1.500 = **60 %**.'}],
abierta:{p:'Diriges un club de barrio y quieres abrir una sección femenina. Explica los tres primeros pasos.',
rubrica:['Pregunto a las niñas y a las familias.','Reparto campos y horarios con justicia.','Cuido la formación de quien entrena.','Pienso en que continúe más de un año.'],
modelo:'Primero preguntaría en los colegios cercanos cuántas niñas quieren jugar y qué las frena. Quizá sea el horario, no conocer a nadie o pensar que no van a saber. Haría dos tardes de puertas abiertas, sin pruebas ni selección. Segundo, repartiría los recursos por escrito antes de empezar. Si al equipo nuevo le damos siempre el campo de tierra a las nueve de la noche, lo estamos condenando. Tendría turnos equivalentes, balones, equipación de su talla y un vestuario en condiciones. Tercero, buscaría a dos personas para entrenar, con formación y ganas de quedarse, y a ser posible con alguna mujer en el equipo técnico. Trabajarían desde el primer día un calentamiento preventivo. Para el primer curso no me fijaría en los resultados, sino en cuántas siguen en junio. Si la mayoría vuelve en septiembre, habrá sección. Si se van, preguntaría por qué antes de culpar a la falta de interés.'},
resumen:['Hay partidos registrados desde 1895.','La prohibición inglesa duró de 1921 a 1970.','El primer Mundial oficial se jugó en 1991.','España ganó el Mundial en 2023.','Las reglas y las medidas son las mismas.','Para medir el crecimiento hay que comparar consigo mismo.'],
vocabulario:[['Liga F','Primera división femenina española.'],['Categoría profesional','Reconocimiento legal que permite una liga con convenio y organización propia.'],['Aforo','Número máximo de espectadores.'],['Convenio','Acuerdo que fija salarios y condiciones mínimas.'],['Prima','Pago extra por un resultado o una participación.']],
test:[
['¿Qué decidió la federación inglesa en 1921?',['Crear una liga femenina','Cerrar sus campos a las mujeres','Reducir el tamaño de la portería'],1,'La medida se mantuvo hasta 1970.'],
['¿Quién ganó el primer Mundial oficial?',['Estados Unidos','China','Noruega'],0,'Fue en 1991.'],
['¿Desde cuándo es olímpico el fútbol femenino?',['Desde 1984','Desde 2008','Desde 1996'],2,'Se estrenó en Atlanta.'],
['¿Qué cambia en el reglamento respecto al masculino?',['El balón es más pequeño','Nada esencial: es el mismo','Se juegan 80 minutos'],1,'Medidas y tiempo son iguales.'],
['¿Cuántas personas fueron al Camp Nou en marzo de 2022?',['Más de 91.000','Unas 9.000','Unas 30.000'],0,'Fue en la Liga de Campeones.'],
['Para saber si crece el público, conviene comparar con…',['El fútbol masculino','Un concierto','Los años anteriores'],2,'Así se mide la evolución.']],
fuentes:[
['Wikipedia. Fútbol femenino','https://en.wikipedia.org/wiki/Women%27s_association_football'],
['Wikipedia. Mundial femenino','https://en.wikipedia.org/wiki/FIFA_Women%27s_World_Cup'],
['Wikipedia. Liga F','https://en.wikipedia.org/wiki/Liga_F'],
['Wikipedia. Eurocopa femenina','https://en.wikipedia.org/wiki/UEFA_Women%27s_Championship'],
['UEFA (2026). Todos los campeones del año','https://www.uefa.com/uefaconferenceleague/news/02ac-227009843f05-43c905c8c2e4-1000--roll-of-honour-2026-all-the-uefa-trophy-winners/']]})

ampliar('01.09',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo llega un equipo de barrio, en teoría, a jugar en Primera?',
clave:'El fútbol español es una **pirámide abierta**: cada temporada unos suben y otros bajan. En la cima están LaLiga y Liga F. Además, la Copa cruza a ricos y pobres a un solo partido, y las **canteras** alimentan a los clubes y a la selección.',
objetivos:['Recorrer las categorías desde la regional hasta Primera.','Explicar ascensos, descensos y plazas europeas.','Comparar la liga y la Copa.','Entender qué es una cantera y por qué interesa.'],
requiere:['01.01'],abre:['15.02','15.04'],
desarrollo:[
{t:'Los primeros clubes',p:['El fútbol llegó con trabajadores británicos. El **Recreativo de Huelva**, ligado a las minas de Riotinto, se fundó en 1889 y es el club oficial más antiguo. El Sevilla es de 1890.[^1]','La federación nació en 1913. El primer campeonato nacional fue la **Copa**, que se disputa desde 1903. La **Liga** llegó mucho después, con la temporada de **1929**.[^2][^3]']},
{t:'La pirámide masculina',p:[{tabla:{cab:['Nivel','Categoría','Equipos'],filas:[['1','Primera','20'],['2','Segunda','22'],['3','Primera Federación','40, en 2 grupos'],['4','Segunda Federación','90, en 5 grupos'],['5','Tercera Federación','324, en 18 grupos'],['6 y más','Ligas territoriales','Miles']],pie:'Según la estructura de la temporada consultada.'}},'De Primera bajan tres y suben tres: dos directos y otro tras una **promoción** entre los clasificados del tercero al sexto de Segunda.[^2][^4] Los equipos filiales pueden competir, pero nunca en la misma categoría que el primer equipo.[^4]']},
{t:'La Liga',p:['Son **38 jornadas**, a ida y vuelta. Los cuatro primeros van a la Liga de Campeones, y a veces también el quinto. Los siguientes puestos dan acceso a los otros torneos europeos.[^2]','Solo tres clubes han estado siempre en Primera: **Athletic, Barcelona y Real Madrid**.[^2]']},
{t:'La Copa',p:['Es a eliminación directa. Desde 2019-20, casi todas las rondas son a **un partido y en el campo del equipo de menor categoría**. Las semifinales son a ida y vuelta y la final, en campo neutral.[^3]','Ese cambio hizo más probables las sorpresas. En noventa minutos, sobre un césped que no conoces, la distancia entre categorías se acorta.']},
{t:'El fútbol femenino',p:['La primera categoría es **Liga F**, con 16 equipos, profesional desde la temporada 2021-22.[^5] Debajo hay una Primera y una Segunda Federación, y después categorías territoriales. También hay Copa de la Reina y Supercopa. La historia completa está en [[01.08]].']},
{t:'La cantera',p:['*Cantera* significa los jugadores formados en casa. Los clubes tienen equipos desde niños de seis o siete años, residencias y un equipo filial. A la mayoría no le espera el fútbol profesional: solo llega una parte muy pequeña.','Interesa por tres motivos. Es más **barata** que fichar, crea **identidad** y, si se vende a un jugador formado en casa, casi todo lo cobrado es **beneficio** en las cuentas, como se ve en [[15.03]]. El Athletic lleva la idea al extremo: solo juega con futbolistas vascos de nacimiento o de formación.']},
{t:'Quién es el dueño',p:['Una ley de 1990 obligó a casi todos los clubes profesionales a convertirse en **sociedades anónimas deportivas**, con accionistas. Athletic, Barcelona y Real Madrid pudieron seguir siendo de sus **socios**.[^1] Con el tiempo, también Osasuna conservó esa forma.']}],
debate:{probado:['Tres clubes han jugado todas las temporadas de Primera.','La Copa es más antigua que la Liga.','La mayoría de los niños de una cantera no llega a ser profesional.'],
discutido:[['¿Está demasiado repartido entre dos?',['Real Madrid y Barcelona suman la gran mayoría de los títulos de liga. Se debate si es mérito, ventaja económica o las dos cosas. El reparto actual de la televisión es más igualitario que antes, pero ellos ingresan mucho más por otras vías.']],['¿A qué edad debe entrar un niño en una cantera?',['Captar a los siete años permite trabajar pronto. También aumenta la presión y deja fuera a quienes maduran tarde. Muchos especialistas recomiendan jugar, probar otros deportes y no seleccionar tan pronto.']]]},
vigentes:[
{n:'Campeón de Liga',v:'Barcelona',d:'Temporada 2025-26. Suma 29 títulos.',f:2,revisada:'2026-12-31'},
{n:'Club con más Ligas',v:'Real Madrid, 36',d:'Le siguen Barcelona, con 29, Atlético, con 11, y Athletic, con 8.',f:2,revisada:'2026-12-31'},
{n:'Campeón de Copa',v:'Real Sociedad',d:'2026. 2-2 con el Atlético y 4-3 en los penaltis. Cuarto título.',f:6,revisada:'2026-12-31'},
{n:'Club con más Copas',v:'Barcelona, 32',d:'Le siguen Athletic y Real Madrid.',f:3,revisada:'2026-12-31'},
{n:'Campeón de Liga F',v:'Barcelona',d:'Temporada 2025-26. Undécimo título.',f:5,revisada:'2026-12-31'},
{n:'Máximo goleador de la Liga',v:'Lionel Messi, 474',d:'Le siguen Cristiano Ronaldo, con 311, y Telmo Zarra, con 251.',f:2,revisada:'2026-12-31'}],
practica:{t:'Subir desde abajo',p:['El Río Claro, inventado, juega en Tercera Federación. Cada año asciende o no asciende; nunca baja.'],preguntas:[
['Si subiera todos los años, ¿cuándo jugaría en Primera?',['Pasaría por Segunda Federación, Primera Federación, Segunda y Primera: **cuatro ascensos**, cuatro años.']],
['¿Es lo más difícil ganar partidos?',['No solo. En cada categoría cambian los viajes, los sueldos, las exigencias del campo y las normas económicas. Muchos clubes que suben deprisa gastan más de lo que ingresan y caen después aún más abajo.','Un ascenso mal preparado puede hacer más daño que un año sin subir.']]]},
ejercicios:[
{p:'En una liga de 20 equipos a ida y vuelta, ¿cuántos partidos juega cada uno?',r:38,u:'partidos',tol:.01,pista:'Contra 19 rivales, dos veces.',sol:'19 × 2 = **38 partidos**.'},
{p:'Un equipo termina con 84 puntos en 38 jornadas. ¿Cuántos puntos logra de media en cada una?',r:2.21,u:'puntos',tol:.01,pista:'Divide.',sol:'84 / 38 = **2,21 puntos**.'},
{p:'Una cantera tiene 200 jugadores y tres llegan al primer equipo. ¿Qué porcentaje es?',r:1.5,u:'%',tol:.01,pista:'Divide y multiplica por cien.',sol:'3 / 200 × 100 = **1,5 %**.'}],
abierta:{p:'A tu hija de diez años la quiere una gran cantera a 300 kilómetros. ¿Qué tendrías en cuenta?',
rubrica:['Empiezo por lo que quiere y necesita ella.','Hablo de estudios y de vida familiar.','Uso las probabilidades reales sin desanimarla.','Propongo una alternativa.'],
modelo:'Lo primero sería escucharla sin público delante. No es lo mismo querer jugar que no querer decepcionar a nadie. Después le contaría la verdad con cariño: es un honor que la hayan visto, y casi nadie que entra tan pronto acaba siendo profesional. No porque lo haga mal, sino porque hay muy pocos sitios. Preguntaría al club dónde viviría, quién la acompañaría cada noche, qué pasa si se lesiona o si la descartan a los trece, y cómo siguen los estudios. Con diez años, yo creo que lejos de casa se pierde más de lo que se gana. Les propondría que siguiera un par de años en su equipo, con visitas o campus en verano. Si es muy buena, volverán a llamar. Mientras tanto, seguiría jugando con sus amigas y probando otros deportes, que también la harán mejor. Y si algún día se va, que sea con una puerta abierta para volver.'},
resumen:['El Recreativo de Huelva es el club oficial más antiguo.','La Copa se juega desde 1903 y la Liga, desde 1929.','Hay cinco niveles nacionales y muchas ligas territoriales.','Tres clubes no han bajado nunca de Primera.','La Copa se juega casi toda a un partido.','La cantera ahorra dinero y crea identidad.'],
vocabulario:[['Promoción','Eliminatoria que decide un ascenso.'],['Filial','Equipo dependiente del primer equipo de un club.'],['Cantera','Jugadores formados en el propio club.'],['Sociedad anónima deportiva','Empresa con accionistas propietaria de un club.'],['Socio','Miembro de un club con derecho a voto.']],
test:[
['¿Cuál es el club oficial más antiguo de España?',['El Athletic','El Recreativo de Huelva','El Sevilla'],1,'Se fundó en 1889.'],
['¿Cuántos equipos bajan de Primera cada temporada?',['Tres','Dos','Cuatro'],0,'Suben otros tres de Segunda.'],
['¿Qué cambió la Copa en 2019-20?',['Se quitó la final','Entraron equipos extranjeros','Casi todas las rondas pasaron a un partido'],2,'Se juega en el campo del más modesto.'],
['¿Puede un filial jugar en la misma categoría que su primer equipo?',['Sí, siempre','No','Solo en la Copa'],1,'Lo prohíben las normas.'],
['¿Qué clubes no han descendido nunca de Primera?',['Athletic, Barcelona y Real Madrid','Sevilla, Valencia y Betis','Todos los fundadores'],0,'Son los únicos presentes en todas las temporadas.'],
['¿Por qué interesa vender a un canterano?',['Porque no paga impuestos','Porque lo exige la UEFA','Porque casi todo cuenta como beneficio'],2,'Apenas costó dinero incorporarlo.']],
fuentes:[
['Wikipedia. Fútbol en España','https://en.wikipedia.org/wiki/Football_in_Spain'],
['Wikipedia. LaLiga','https://en.wikipedia.org/wiki/La_Liga'],
['Wikipedia. Copa del Rey','https://en.wikipedia.org/wiki/Copa_del_Rey'],
['Wikipedia. Categorías del fútbol español','https://en.wikipedia.org/wiki/Spanish_football_league_system'],
['Wikipedia. Liga F','https://en.wikipedia.org/wiki/Liga_F'],
['Wikipedia. Final de la Copa del Rey de 2026','https://en.wikipedia.org/wiki/2026_Copa_del_Rey_final']]})

ampliar('01.10',{
tipo:'deporte',minutos:45,
pregunta:'¿Qué ocurre con el fútbol cuando lo metes en una pista con paredes de tiempo y cinco jugadores?',
clave:'El fútbol sala es rápido porque todo empuja a decidir: **pista pequeña, balón que bota poco, cuatro segundos para sacar y cambios ilimitados**. Tras cinco faltas, cada nueva falta da un tiro casi directo. España y Brasil han sido sus grandes potencias.',
objetivos:['Contar su origen uruguayo.','Explicar las faltas acumuladas y la regla de los cuatro segundos.','Distinguir cierre, alas y pívot.','Valorar cuándo usar el portero-jugador.'],
requiere:['01.01'],abre:['01.11'],
origen:[
'Nació en **Montevideo en 1930**. El profesor **Juan Carlos Ceriani** quería que sus alumnos jugaran al fútbol bajo techo. Adaptó normas de varios deportes de pista y las publicó en 1933.[^1]',
'Creció sobre todo en Sudamérica. El primer Mundial de la FIFA fue en **1989**, en los Países Bajos. La UEFA organizó su primer torneo de selecciones en Córdoba, en 1996, y lo ganó España.[^2]',
'La liga española nació en 1989.[^3] El primer Mundial femenino de la FIFA tuvo que esperar hasta **2025**, en Filipinas.[^4]'],
hitos:[[1930,'Ceriani crea el juego en Montevideo.'],[1989,'Primer Mundial de la FIFA y primera liga española unificada.'],[1996,'Primer torneo europeo de selecciones, en Córdoba.'],[2000,'España gana su primer Mundial.'],[2019,'Primera Eurocopa femenina, que gana España.'],[2025,'Primer Mundial femenino, que gana Brasil.']],
reglas:[
{t:'Pista, balón y tiempo',p:['La pista internacional mide **40 × 20 metros**. Juegan cinco contra cinco, con portero. El balón es algo más pequeño que el de fútbol y **bota menos**.[^1]','Se juegan dos partes de **20 minutos a reloj parado**: el cronómetro se detiene cuando el balón sale. Cada equipo tiene un tiempo muerto de un minuto por parte.[^1] Los cambios son ilimitados y se hacen sin parar el juego.']},
{t:'Cuatro segundos',p:['Los saques de banda, de esquina, de meta y las faltas deben hacerse en **cuatro segundos**. El portero tampoco puede retener el balón más tiempo en su campo.[^1] El árbitro cuenta con los dedos en alto.']},
{t:'Faltas acumuladas',p:['Las faltas con tiro directo se suman por equipo y por parte. Las cinco primeras permiten barrera. **Desde la sexta**, el rival lanza sin barrera desde el **punto de diez metros**, o desde el lugar de la falta si está más cerca.[^1]','Eso cambia el partido. Un equipo con cinco faltas en el minuto diez tiene que defender con las manos atadas.']},
{t:'Expulsiones',p:['Quien ve la roja no vuelve. Su equipo juega con uno menos durante **dos minutos** o hasta recibir un gol. Después puede entrar otra persona. No hay fuera de juego.']}],
tecnica:[
{t:'La planta del pie',p:['Es la herramienta principal. Con la planta se controla, se frena y se protege el balón en poco espacio. El tiro de **puntera**, mal visto en fútbol, aquí es útil: sale rápido y sin aviso.']},
{t:'Desmarques cortos',p:['Todo pasa en tres o cuatro metros. Se amaga hacia un lado y se sale hacia el otro. Pasar y quedarse quieto es un error: tras cada pase hay que moverse para ofrecer otra línea.']}],
tactica:[
{t:'Puestos y sistemas',p:[{tabla:{cab:['Puesto','Tarea'],filas:[['Portero','Para y lanza el contraataque'],['Cierre','Ordena la defensa'],['Alas','Dan ritmo por las bandas'],['Pívot','Recibe de espaldas y descarga']]}},'El **3-1** coloca a un pívot arriba. El **4-0** pone a los cuatro en línea para sacar a los defensores de su sitio y atacar el espacio que dejan.']},
{t:'Portero-jugador',p:['Un equipo que pierde puede cambiar al portero por un jugador más y atacar **cinco contra cuatro**. Mueve el balón hasta encontrar a alguien solo en el segundo palo.','El precio es una portería vacía. Si pierde el balón, el rival puede marcar desde su campo. Suele verse en los últimos minutos, aunque algunos lo usan antes para enfriar el partido.']}],
competiciones:[
{n:'Mundial de la FIFA',q:'Selecciones masculinas. El último fue en 2024.[^5]',c:'Cada cuatro años'},
{n:'Mundial femenino',q:'Primera edición en 2025.[^4]',c:'Cada cuatro años'},
{n:'Eurocopa',q:'Selecciones europeas. España tiene ocho títulos masculinos.[^6]',c:'Cada cuatro años'},
{n:'Liga de Campeones',q:'Clubes europeos, con una fase final en una sola sede.',c:'Cada temporada'},
{n:'Primera División española',q:'16 equipos y eliminatorias por el título.[^3]',c:'Cada temporada'}],
cifras:[
{n:'Pista internacional',v:'40 × 20 m',d:'Se admiten de 38 a 42 por 20 a 25.',f:1},
{n:'Tiempo',v:'2 × 20 min',d:'A reloj parado.',f:1},
{n:'Tiempo para sacar',v:'4 s',d:'También para el portero en su campo.',f:1},
{n:'Falta sin barrera',v:'La 6.ª',d:'En cada parte.',f:1},
{n:'Mundiales de Brasil',v:'6',d:'España tiene dos.',f:5}],
vigentes:[
{n:'Campeona del mundo masculina',v:'Brasil',d:'2024. Ganó 2-1 a Argentina.',f:5,revisada:'2026-12-31'},
{n:'Campeona del mundo femenina',v:'Brasil',d:'2025. Ganó la final a Portugal.',f:4,revisada:'2026-12-31'},
{n:'Campeona de Europa masculina',v:'España',d:'2026. Ganó 5-3 a Portugal en Liubliana.',f:6,revisada:'2026-12-31'},
{n:'Liga de Campeones',v:'Sporting de Lisboa',d:'2026. Ganó la final al Palma. Tercer título.',f:7,revisada:'2026-12-31'},
{n:'Campeón de la liga española',v:'Barcelona',d:'Temporada 2025-26. Ganó la final al ElPozo Murcia. Octavo título.',f:8,revisada:'2026-12-31'}],
practica:{t:'Quedan tres minutos',p:['Pierdes 2-3. Tu rival lleva cinco faltas en esta parte y tú, dos. Tienes un tiempo muerto.'],preguntas:[
['¿Qué ventaja tienes?',['La próxima falta del rival será un tiro sin barrera. Conviene **encarar**: regatear y buscar el contacto legal les obliga a elegir entre dejarte pasar o arriesgarse.']],
['¿Sacas portero-jugador ya?',['Es razonable esperar un poco, porque la presión de las faltas te favorece. Usaría el tiempo muerto para prepararlo y lo sacaría a falta de dos minutos si no he empatado.','Si pierdo el balón, el que esté más cerca corre a mi portería, sin discutir.']]]},
ejercicios:[
{p:'Una pista mide 40 × 20 metros y juegan diez personas. ¿Cuántos metros cuadrados tocan a cada una?',r:80,u:'m²',tol:.1,pista:'Divide el área entre diez.',sol:'800 / 10 = **80 metros cuadrados**. En fútbol son más de 300.'},
{p:'Un partido de 40 minutos a reloj parado dura 88 minutos en total. ¿Qué porcentaje es tiempo de juego?',r:45.5,u:'%',tol:.1,pista:'Divide 40 entre 88.',sol:'40 / 88 = **45,5 %**.'}],
abierta:{p:'¿Es bueno que los niños empiecen por el fútbol sala antes de jugar en campo grande? Argumenta.',
rubrica:['Hablo de contactos con el balón.','Menciono el espacio y la toma de decisiones.','Reconozco lo que no enseña.','Propongo una solución equilibrada.'],
modelo:'Creo que ayuda mucho. En una pista pequeña cada niño toca el balón a menudo y nadie puede esconderse. Tiene que controlar con un rival encima, levantar la cabeza y decidir deprisa. El balón bota menos, así que se juega por el suelo. Y al ser cinco, todos atacan y todos defienden. En un campo de once, un niño de ocho años puede pasar diez minutos sin intervenir. Ahora bien, hay cosas que no aprende: el pase largo, el juego aéreo, correr a la espalda de una defensa o calcular el fuera de juego. Por eso no lo pondría en lugar del fútbol, sino antes y junto a él. Haría sala y campo reducido hasta los once o doce años y pasaría poco a poco a espacios mayores. También dejaría que quien se enamore de la pista se quede en ella. No es una escuela para otro deporte: es un deporte completo, con su liga y sus campeones.'},
resumen:['Nació en Montevideo en 1930.','Se juegan dos partes de 20 minutos a reloj parado.','Hay cuatro segundos para sacar.','Desde la sexta falta se tira sin barrera.','Los cambios son ilimitados.','El portero-jugador da superioridad y deja la portería vacía.'],
vocabulario:[['Cierre','Jugador más retrasado, que organiza la defensa.'],['Ala','Jugador que ocupa la banda.'],['Pívot','Atacante que juega de espaldas a la portería.'],['Doble penalti','Tiro sin barrera desde diez metros.'],['Portero-jugador','Jugador de campo que ocupa el puesto del portero.'],['Reloj parado','Cronómetro que se detiene con el balón fuera.']],
test:[
['¿Dónde nació el fútbol sala?',['En São Paulo','En Montevideo','En Córdoba'],1,'Lo ideó Juan Carlos Ceriani en 1930.'],
['¿Qué ocurre en la sexta falta de un equipo en una parte?',['Tiro sin barrera','Expulsión del que la hace','Un gol para el rival'],0,'Se lanza desde diez metros o más cerca.'],
['¿Cuánto tiempo hay para sacar de banda?',['Diez segundos','No hay límite','Cuatro segundos'],2,'Si se agota, saca el rival.'],
['¿Qué riesgo tiene el portero-jugador?',['Que suma dos faltas','Que la portería queda vacía','Que pierdes los cambios'],1,'Un robo puede acabar en gol desde lejos.'],
['¿Cuánto dura como máximo la inferioridad tras una roja?',['Dos minutos','Cinco minutos','Todo el partido'],0,'Termina antes si se recibe un gol.'],
['¿Quién juega de espaldas a la portería rival?',['El cierre','El portero','El pívot'],2,'Recibe y descarga para quien llega.']],
fuentes:[
['Wikipedia. Fútbol sala','https://en.wikipedia.org/wiki/Futsal'],
['UEFA. Cronología del fútbol sala','https://www.uefa.com/news-media/news/0271-1438e727bc8a-6d37946072f6-1000--uefa-and-futsal-a-timeline/'],
['Wikipedia. Primera División de fútbol sala','https://en.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Futsal'],
['Wikipedia. Mundial femenino de fútbol sala de 2025','https://en.wikipedia.org/wiki/2025_FIFA_Futsal_Women%27s_World_Cup'],
['Wikipedia. Mundial de fútbol sala','https://en.wikipedia.org/wiki/FIFA_Futsal_World_Cup'],
['Wikipedia. Final de la Eurocopa de 2026','https://en.wikipedia.org/wiki/UEFA_Futsal_Euro_2026_final'],
['Wikipedia. Liga de Campeones de fútbol sala 2025-26','https://en.wikipedia.org/wiki/2025%E2%80%9326_UEFA_Futsal_Champions_League'],
['Lanza Digital (2026). El Barça recupera la liga','https://www.lanzadigital.com/deportes/el-barca-recupera-el-trono-liguero-del-futbol-sala-y-suma-su-octavo-titulo/']]})

ampliar('01.11',{
tipo:'deporte',minutos:40,
pregunta:'¿Por qué en la arena se marcan tantos goles de chilena?',
clave:'La arena impide rodar el balón. Por eso el fútbol playa se juega **por el aire**: se levanta el balón, se controla con el pecho y se remata sin dejarlo caer. Con campo corto, sin fuera de juego y con faltas sin barrera, abundan los tiros y los goles.',
objetivos:['Explicar cómo cambia la arena el juego.','Conocer los tres periodos, los cambios y las faltas.','Reconocer sus gestos propios.','Situar sus grandes torneos.'],
requiere:['01.10'],abre:[],
origen:[
'El fútbol en la playa se jugaba desde hacía décadas en Brasil, sobre todo en **Copacabana**, en Río de Janeiro. Cada grupo tenía sus normas.[^1]',
'En **1992** se escribieron unas reglas comunes, pensadas para que fuera un espectáculo rápido, y se hizo un torneo de prueba en Los Ángeles.[^1] Antiguas figuras del fútbol ayudaron a darlo a conocer.',
'La FIFA organizó su primer Mundial en **2005**, en Copacabana. Lo ganó **Francia**. Desde entonces, Brasil ha dominado, con Rusia y Portugal como principales rivales.[^2]'],
hitos:[[1992,'Primeras reglas comunes y torneo piloto.'],[2005,'Primer Mundial de la FIFA, que gana Francia.'],[2008,'El Mundial sale de Brasil por primera vez.'],[2013,'España llega a la final.'],[2025,'Brasil gana su séptimo Mundial de la FIFA.']],
reglas:[
{t:'Campo, equipos y tiempo',p:['El campo mide de **35 a 37 metros de largo** y de 26 a 28 de ancho. La arena debe ser blanda, nivelada y sin piedras ni conchas. Las líneas se marcan con cintas y las zonas, con banderas.[^1]','Juegan **cinco contra cinco**, con portero, y **descalzos**. Se disputan **tres periodos de 12 minutos**, con descansos de tres. Los cambios son ilimitados y pueden hacerse durante el juego.[^3]']},
{t:'No hay empates',p:['Si acaba igualado, se juega una prórroga de **tres minutos**. Si sigue igual, se tiran penaltis.[^3] La victoria vale menos cuanto más tarda en llegar, y en los penaltis solo da un punto.']},
{t:'Faltas',p:['Todas son tiros libres **directos y sin barrera**. Las lanza **quien recibió la falta**, salvo que esté lesionado.[^3] Por eso no sirve hacer falta al rival que peor tira: se lo piensa todo el mundo.','No hay límite de faltas por jugador. Impedir a alguien hacer una **chilena** se castiga de forma específica.[^1] Quien es expulsado no vuelve, pero su equipo puede reemplazarlo a los **dos minutos**.[^3]']},
{t:'Saques',p:['No hay fuera de juego. El saque de banda se hace **con la mano o con el pie**.[^3] El portero saca con las manos y no puede marcar directamente así.[^1]']}],
tecnica:[
{t:'Levantar el balón',p:['Es el gesto que da acceso a todo lo demás. Se mete la punta del pie bajo el balón o se hace subir por la pierna. Una vez en el aire, se da un pase al pecho de un compañero o se remata.']},
{t:'La chilena',p:['La arena amortigua la caída, así que se intenta mucho más que en césped. Se salta de espaldas, se golpea por encima de la cabeza y se cae sobre el brazo y el costado, nunca sobre la nuca.']},
{t:'Moverse en blando',p:['Cada paso se hunde y devuelve poca energía. Las zancadas son cortas y rápidas. Los gemelos y los pies trabajan más, mientras que el golpe de la pisada es más suave.']}],
tactica:[
{t:'El portero es el pasador',p:['Saca con la mano y llega a cualquier punto del campo. Muchos ataques son un saque largo al pecho de un compañero que se gira y tira. También sube a jugar como uno más para crear superioridad.']},
{t:'Formaciones',p:['El **3-1** deja a un rematador arriba y da seguridad. El **2-2** reparte mejor el ataque. Desde cualquier punto se puede tirar, así que la defensa sale pronto a tapar al que controla.']}],
competiciones:[
{n:'Mundial de la FIFA',q:'Selecciones. El último se jugó en Seychelles, en 2025.[^4]',c:'Cada dos años'},
{n:'Liga Europea',q:'Selecciones europeas, con varias sedes en verano y una final.',c:'Cada año'},
{n:'Copa América y torneos continentales',q:'Dan plazas para el Mundial.',c:'Según el continente'},
{n:'Euro Winners Cup',q:'Clubes europeos.',c:'Cada año'}],
cifras:[
{n:'Tiempo de juego',v:'3 × 12 min',d:'Con descansos de tres minutos.',f:3},
{n:'Campo',v:'35 a 37 m',d:'Largo. El ancho es de 26 a 28.',f:1},
{n:'Portería',v:'5,5 × 2,2 m',d:'Más estrecha que la de fútbol.',f:1},
{n:'Presión del balón',v:'0,4 a 0,6 atm',d:'Va menos hinchado que el de fútbol.',f:1},
{n:'Suplentes',v:'7',d:'Con cambios ilimitados.',f:3}],
vigentes:[
{n:'Campeona del mundo',v:'Brasil',d:'2025. Ganó 4-3 a Bielorrusia en Seychelles.',f:4,revisada:'2026-12-31'},
{n:'País con más Mundiales de la FIFA',v:'Brasil, 7',d:'Rusia tiene tres, Portugal dos y Francia uno.',f:2,revisada:'2026-12-31'},
{n:'Mejor resultado de España',v:'Subcampeona',d:'En 2013, ante Rusia.',f:2,revisada:'2026-12-31'}],
practica:{t:'Un partido a cuarenta grados',p:['Es la una de la tarde, en agosto. Tu equipo juega tres periodos con dos suplentes. La arena quema.',{nota:'La arena seca al sol puede causar quemaduras en los pies. Tócala antes, riégala si se puede y cambia la hora si hace mucho calor. Bebe, usa crema solar y revisa que no haya cristales ni conchas.'}],preguntas:[
['¿Qué harías antes de empezar?',['Pedir un horario más fresco o más pausas. Si no se puede, sombra, agua fría y cambios cortos: turnos de tres o cuatro minutos.']],
['¿Cómo cambiarías la forma de jugar?',['Menos carreras y más balón en el aire desde el portero. Así corren menos todos.','Un jugador mareado, con dolor de cabeza o que deja de sudar sale enseguida y se le enfría. Los signos se explican en [[13.08]].']]]},
ejercicios:[
{p:'Tres periodos de 12 minutos y dos descansos de 3. ¿Cuántos minutos suman, sin otras pausas?',r:42,u:'min',tol:.01,pista:'Suma juego y descansos.',sol:'36 + 6 = **42 minutos**.'},
{p:'Un partido acaba 6-5. ¿Cada cuántos minutos hubo un gol, de media?',r:3.27,u:'min',tol:.02,pista:'Son 36 minutos y 11 goles.',sol:'36 / 11 = **3,3 minutos**.'}],
abierta:{p:'Convence a un equipo de fútbol de que entrene una vez por semana en la arena. Di también cuándo no conviene.',
rubrica:['Explico un beneficio técnico.','Explico un beneficio físico con prudencia.','Digo cuándo no conviene.','Propongo una dosis pequeña.'],
modelo:'Os propongo una sesión de cuarenta minutos cada semana durante la pretemporada. En la arena el balón no rueda, así que tendréis que levantarlo, controlarlo con el pecho y golpear de volea. Son gestos que en el césped practicamos poco y que luego deciden un córner o un rechace. Además, obliga a hablar: con el balón en el aire hay que avisar a quién va. Físicamente es exigente, porque el suelo se hunde, y a cambio la pisada es menos dura. Empezaríamos con poco, dos juegos de diez minutos, para que los gemelos y el tendón de Aquiles se acostumbren. No lo haría la víspera de un partido, ni con quien vuelve de un esguince de tobillo o tiene molestias en el Aquiles, porque la superficie es inestable. Y no espero milagros: no correréis más rápido el domingo por entrenar en la playa. Pero os lo pasaréis bien, y eso en agosto también suma.'},
resumen:['Sus reglas comunes son de 1992.','Se juega cinco contra cinco y sin calzado.','Son tres periodos de 12 minutos.','Las faltas se tiran sin barrera y las lanza quien la recibió.','No hay empates.','Brasil ha ganado siete Mundiales de la FIFA.'],
vocabulario:[['Chilena','Remate de espaldas por encima de la cabeza.'],['Volea','Golpeo al balón en el aire.'],['Descarga','Pase de primeras a un compañero que llega.'],['Periodo','Cada una de las tres partes del partido.'],['Superioridad','Tener más jugadores que el rival en una zona.']],
test:[
['¿Quién lanza una falta?',['El mejor tirador','Quien la recibió','El portero'],1,'Salvo que esté lesionado.'],
['¿Cómo se reparten los minutos?',['Tres periodos de 12','Dos partes de 20','Dos partes de 45'],0,'Son 36 minutos.'],
['¿Quién ganó el primer Mundial de la FIFA?',['Brasil','Portugal','Francia'],2,'Fue en 2005.'],
['¿Por qué se juega por el aire?',['Porque lo obliga el reglamento','Porque la arena frena el balón','Porque el campo es muy largo'],1,'Rodando apenas avanza.'],
['¿Qué pasa si el partido acaba empatado?',['Se juega una prórroga de tres minutos','Se reparten los puntos','Se repite otro día'],0,'Después, penaltis.'],
['¿Qué calzado llevan los jugadores?',['Botas de tacos','Zapatillas','Ninguno'],2,'Se juega descalzo.']],
fuentes:[
['Wikipedia. Fútbol playa','https://en.wikipedia.org/wiki/Beach_soccer'],
['Wikipedia. Mundial de fútbol playa','https://en.wikipedia.org/wiki/FIFA_Beach_Soccer_World_Cup'],
['FIFA. Guía breve de las reglas','https://inside.fifa.com/news/brief-guide-to-beach-soccer-rules'],
['Wikipedia. Mundial de fútbol playa de 2025','https://en.wikipedia.org/wiki/2025_FIFA_Beach_Soccer_World_Cup']]})

ampliar('01.12',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué un continente que exporta tantos futbolistas ve poco dinero de vuelta?',
clave:'El fútbol fuera de Europa tiene torneos enormes, hinchadas únicas y una historia propia. También comparte un problema: los mejores jugadores **se van pronto**. Mirar América, África y Asia ayuda a entender que Europa concentra el dinero, no el fútbol.',
objetivos:['Conocer los grandes torneos de cada continente.','Explicar la relación entre exportar jugadores y competir.','Analizar el caso de la Copa África de 2025.','Evitar tópicos sobre estilos nacionales.'],
requiere:['01.06'],abre:['15.03','16.09'],
desarrollo:[
{t:'Seis confederaciones',p:['La FIFA se organiza por continentes, más o menos.',{tabla:{cab:['Siglas','Zona','Torneo de clubes'],filas:[['CONMEBOL','Sudamérica','Copa Libertadores'],['CONCACAF','Norteamérica, Centroamérica y Caribe','Copa de Campeones'],['CAF','África','Liga de Campeones'],['AFC','Asia y Australia','Liga de Campeones Élite'],['OFC','Oceanía','Liga de Campeones'],['UEFA','Europa','Liga de Campeones']]}},'Australia juega en Asia desde 2006, en busca de rivales más fuertes.']},
{t:'Sudamérica: la Libertadores',p:['Nació en **1960** y la ganó Peñarol. Independiente de Avellaneda es el club con más títulos, siete.[^1] Durante años, su campeón se medía de igual a igual con el europeo en la Copa Intercontinental.','Hoy la distancia económica es enorme. Dentro del continente, los clubes **brasileños** tienen más ingresos y han ganado casi todas las últimas ediciones. Desde 2019, la final es a un partido.[^1]']},
{t:'África: talento y calendario',p:['La **Copa África** empezó en 1957 con tres equipos. Egipto es la más laureada, con siete títulos.[^2] Se celebra a menudo en enero, en plena temporada europea, y eso genera choques con los clubes.','En clubes manda el **Al Ahly** de El Cairo, con doce Ligas de Campeones.[^3]']},
{t:'El final más largo',p:['La final de la Copa África de 2025 se jugó en Rabat en enero de 2026. En el tiempo añadido, el árbitro pitó un penalti para Marruecos. Los jugadores de **Senegal** se retiraron en protesta y volvieron unos minutos después. El penalti se falló y Senegal ganó **1-0** en la prórroga.[^4]','En marzo, un comité de la confederación le quitó el título por haber abandonado el campo. En noviembre, el **Tribunal de Arbitraje Deportivo** se lo devolvió por unanimidad: el árbitro había decidido seguir y esa decisión de juego no se podía revisar después.[^4] El tribunal se estudia en [[16.09]].']},
{t:'Asia: inversión y constancia',p:['La **Copa Asia** se disputa desde 1956. Japón tiene cuatro títulos.[^5] Japón y Corea del Sur construyeron ligas estables y escuelas durante décadas. Los países del Golfo han apostado por grandes fichajes. Son dos caminos distintos: uno lento y otro rápido.']},
{t:'América del Norte',p:['México tiene una liga con mucho público y la de Estados Unidos crece con un modelo **cerrado**, sin descensos, con límites salariales. Ese modelo se compara con el europeo en [[15.06]].']},
{t:'La cadena de exportación',p:['Un chico destaca en Dakar, Rosario o São Paulo. A los 18 años sale hacia un club mediano de Europa y, si va bien, pasa a uno grande. Quien lo formó cobra una parte pequeña por cada traspaso.','Eso financia academias, pero vacía las ligas locales. El público acaba viendo a sus mejores jugadores por televisión, con otra camiseta.']}],
debate:{probado:['La Copa Libertadores se juega desde 1960.','Egipto, Japón y Argentina lideran los palmarés de sus continentes.','El Tribunal de Arbitraje Deportivo confirmó a Senegal como campeona de la edición de 2025.'],
discutido:[['¿Existe un estilo sudamericano o africano?',['Se habla de magia brasileña o de fuerza africana. Son tópicos que mezclan épocas, países muy distintos y, a veces, prejuicios. Los estilos existen, pero dependen de entrenadores, campos, clima y escuelas, no del origen de las personas.']],['¿Deberían limitarse los traspasos de jóvenes?',['La FIFA restringe los de menores de edad para protegerlos. Hay quien pide más compensación para los clubes formadores. Otros recuerdan que para muchas familias el traspaso es una oportunidad que nadie debería cerrar.']]]},
vigentes:[
{n:'Copa Libertadores',v:'Palmeiras',d:'Brasil. Ganó 1-0 a Estudiantes en Montevideo, en noviembre de 2026. Cuarto título.',f:6,revisada:'2026-12-31'},
{n:'Copa África de selecciones',v:'Senegal',d:'Edición de 2025, confirmada por el tribunal en noviembre de 2026.',f:4,revisada:'2026-12-31'},
{n:'Copa Asia',v:'Catar',d:'Edición de 2023. La siguiente será en Arabia Saudí.',f:5,revisada:'2026-12-31'},
{n:'Liga de Campeones Élite de Asia',v:'Al-Ahli',d:'Arabia Saudí. Ganó 1-0 al Machida Zelvia en 2026.',f:7,revisada:'2026-12-31'},
{n:'Liga de Campeones de África',v:'Mamelodi Sundowns',d:'Sudáfrica. 2026. Segundo título.',f:3,revisada:'2026-12-31'}],
practica:{t:'El traspaso de Moussa',p:['Moussa, inventado, se formó en una academia. Un club europeo lo fichó por 1 millón de euros. Tres años después lo vende por 30 millones. La academia había pactado quedarse con el 10 % de la **ganancia** de una venta futura.'],preguntas:[
['¿Cuánto recibe la academia?',['La ganancia es 30 − 1 = 29 millones. El 10 % son **2,9 millones**, casi tres veces lo que cobró al principio.']],
['¿Qué habría pasado sin esa cláusula?',['Solo le quedaría la compensación por formación que prevén las normas, bastante menor. Negociar bien un papel puede valer más que formar a otros diez jugadores.']]]},
ejercicios:[
{p:'Un jugador se vende por 20 millones. Un club que lo formó tiene derecho a un 1,5 %. ¿Cuántos euros recibe?',r:300000,u:'€',tol:1,pista:'Multiplica por 0,015.',sol:'20.000.000 × 0,015 = **300.000 euros**.'},
{p:'En la Libertadores hay 8 grupos de 4 equipos a doble vuelta. ¿Cuántos partidos son en total?',r:96,u:'partidos',tol:.1,pista:'En cada grupo hay 12.',sol:'8 × 12 = **96 partidos**.'}],
abierta:{p:'¿Hizo bien el tribunal al devolver el título a Senegal? Defiende tu postura y explica la contraria.',
rubrica:['Cuento los hechos en orden.','Distingo decisión de juego y sanción.','Presento la postura contraria con justicia.','Llego a una conclusión razonada.'],
modelo:'Creo que acertó. Los jugadores hicieron mal en marcharse del campo y merecían una sanción, como una multa o partidos de suspensión. Pero el árbitro, que es quien manda durante el partido, esperó, permitió que volvieran y lo reanudó. Marruecos tiró el penalti y se jugó una prórroga completa. Después de todo eso, quitar el título en un despacho supone decir que lo jugado no valió, aunque nadie lo dijera en su momento. Si se pudiera hacer, ningún resultado sería definitivo. La postura contraria tiene su lógica: si un equipo puede retirarse para presionar al árbitro y no le pasa nada grave, otros lo copiarán. Y a Marruecos el parón pudo perjudicarle antes de lanzar. Por eso me parece importante que haya un castigo claro para los que se fueron. Lo que no debe hacer es cambiar quién ganó, porque eso se decidió en el campo, con el árbitro delante.'},
resumen:['La FIFA se divide en seis confederaciones.','La Libertadores se juega desde 1960.','Al Ahly es el club más laureado de África.','El tribunal deportivo devolvió la Copa África de 2025 a Senegal.','Los mejores jugadores emigran pronto a Europa.','Los tópicos sobre estilos explican poco.'],
vocabulario:[['Confederación','Agrupación continental de federaciones.'],['Mecanismo de solidaridad','Norma que reparte parte de un traspaso entre los clubes formadores.'],['Liga cerrada','La que no tiene ascensos ni descensos.'],['Decisión de juego','La que toma el árbitro durante el partido.'],['Academia','Escuela dedicada a formar futbolistas.']],
test:[
['¿Quién tiene más Copas Libertadores?',['Flamengo','Independiente','Peñarol'],1,'Suma siete.'],
['¿Por qué causa conflictos la Copa África?',['Porque a menudo coincide con la temporada europea','Porque dura seis meses','Porque no la reconoce la FIFA'],0,'Los clubes pierden jugadores en enero.'],
['¿Quién es el campeón reconocido de la edición de 2025?',['Marruecos','Egipto','Senegal'],2,'Lo confirmó el Tribunal de Arbitraje Deportivo.'],
['¿Dónde compite Australia?',['En Oceanía','En Asia','En Europa'],1,'Cambió de confederación en 2006.'],
['¿Qué permite cobrar una cláusula de venta futura?',['Una parte de lo que se gane al revender','El sueldo del jugador','La entrada de los partidos'],0,'Protege al club que lo formó.'],
['¿Qué país lidera el palmarés de la Copa Asia?',['Catar','Arabia Saudí','Japón'],2,'Tiene cuatro títulos.']],
fuentes:[
['Wikipedia. Copa Libertadores','https://en.wikipedia.org/wiki/Copa_Libertadores'],
['Wikipedia. Copa África','https://en.wikipedia.org/wiki/Africa_Cup_of_Nations'],
['Wikipedia. Liga de Campeones de África','https://en.wikipedia.org/wiki/CAF_Champions_League'],
['Sky Sports (2026). El tribunal devuelve la Copa África a Senegal','https://www.skysports.com/football/news/13615545/senegal-crowned-afcon-2025-champions-by-court-of-arbitration-for-sport-following-appeal'],
['Wikipedia. Copa Asia','https://en.wikipedia.org/wiki/AFC_Asian_Cup'],
['La Nación (2026). Palmeiras gana la Libertadores','https://www.lanacion.com.ar/deportes/futbol/a-que-hora-juega-hoy-estudiantes-vs-palmeiras-y-por-donde-se-puede-ver-en-vivo-nid28112026/'],
['Wikipedia. Final asiática de 2026','https://en.wikipedia.org/wiki/2026_AFC_Champions_League_Elite_final']]})

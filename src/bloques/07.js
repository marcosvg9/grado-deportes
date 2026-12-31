// Bloque 07 · Resistencia y triatlón
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('07.13',{
tipo:'deporte',minutos:50,
pregunta:'¿Por qué el triatlón se nada en un suspiro, se pedalea casi todo el tiempo y se gana corriendo?',
clave:'El triatlón une **natación, ciclismo y carrera a pie** sin parar el reloj: las transiciones también cuentan. Quien decide la carrera no es el mejor en un segmento, sino quien llega al último con menos desgaste. Que se pueda **ir a rueda** o no cambia por completo la táctica.',
objetivos:['Distinguir los formatos por sus distancias y saber en cuáles se puede ir a rueda.','Explicar las reglas que más sanciones provocan: casco, línea de montaje y zona de *drafting*.','Interpretar los parciales de una prueba y razonar dónde se decidió.','Calcular el tiempo total de un triatlón a partir de tres ritmos y dos transiciones.'],
requiere:['07.03'],abre:['07.14','07.15','07.16','07.17'],

origen:[
'La idea de encadenar tres esfuerzos es anterior al nombre actual. En Francia hubo pruebas de «tres deportes» desde principios del siglo XX. En 1921, la de Joinville-le-Pont ya combinaba carrera, bicicleta y el cruce a nado de un río.[^6]',
'El triatlón moderno nació en San Diego, California, en septiembre de 1974. Un club de atletismo organizó en Mission Bay una prueba distinta a sus entrenamientos en pista, con 46 participantes. Empezaba corriendo y terminaba en el agua y a pie: unos 8,5 km de carrera en total, 8 km de bicicleta y 550 m de natación. Las propias fuentes de World Triathlon no coinciden en el día: unas dan el 24[^4] y otras el 25.[^5]',
'En 1978, en la isla hawaiana de Oahu, alguien fue mucho más lejos y juntó tres pruebas que ya existían: una travesía a nado, una vuelta ciclista a la isla y el maratón de Honolulu. Aquello fue el primer **Ironman**.[^11] Desde entonces conviven dos culturas: la corta, que acabó en los Juegos, y la larga, que atrae a miles de aficionados.',
'La federación internacional se fundó en Aviñón el 1 de abril de 1989 y se llama **World Triathlon** desde 2020.[^4] El deporte entró en los Juegos en Sídney 2000, el triatlón paralímpico en Río 2016 y el relevo mixto en los Juegos de Tokio, celebrados en 2021.[^7]'],
hitos:[[1921,'Carrera, bicicleta y nado en Joinville-le-Pont, Francia.'],[1974,'Primer triatlón moderno, en Mission Bay, San Diego.'],[1978,'Primer Ironman, en Oahu. Gana Gordon Haller en 11 h 46 min 58 s.'],[1989,'Se funda la federación internacional y se corre el primer Mundial, los dos en Aviñón.'],[2000,'Estreno olímpico en Sídney. Ganan Brigitte McMahon y Simon Whitfield.'],[2012,'Javier Gómez Noya, plata en Londres.'],[2016,'Estreno paralímpico en Río.'],[2021,'Primer relevo mixto olímpico, en los Juegos de Tokio. Gana Gran Bretaña.']],

reglas:[
{t:'Objetivo y orden',p:['Gana quien completa antes el recorrido. El orden es siempre el mismo: **nadar, pedalear y correr**. Entre medias hay dos transiciones, T1 y T2, y el reloj no se detiene en ninguna.']},
{t:'Formatos',p:['Las distancias son oficiales, aunque algunos formatos admiten un margen para adaptarse al terreno.',
{tabla:{cab:['Formato','Natación','Ciclismo','Carrera'],filas:[['Supersprint','250 a 500 m','6,5 a 13 km','1,7 a 3,5 km'],['Sprint','750 m','20 km','5 km'],['Estándar u olímpica','1,5 km','40 km','10 km'],['Media','1,9 a 2,99 km','80 a 90 km','20 a 21,9 km'],['Larga','3 a 4 km','91 a 200 km','22 a 42,2 km'],['Relevo, por persona','250 a 300 m','5 a 8 km','1,5 a 2 km']],pie:'Reglamento de la Federación Española de Triatlón, octubre de 2025.'}},
'Ironman y 70.3 son marcas comerciales de pruebas de larga y de media distancia. El número 70.3 es la suma de sus millas.',
{barras:{partes:['Natación','Ciclismo','Carrera'],filas:[['Reparto de la distancia olímpica',[2.9,77.7,19.4]],['Reparto aproximado del tiempo en la élite',[15,55,30]]],pie:'La natación es el 3 % de los kilómetros y alrededor del 15 % del tiempo. El reparto del tiempo son cifras redondeadas que recoge Piacentini (2019), sin transiciones.[^15]'}}]},
{t:'Ir a rueda o no',p:['Pedalear detrás de otra persona ahorra energía porque corta el aire. El reglamento separa dos mundos.',
{lista:['**Con *drafting* permitido.** Es lo habitual en la élite de distancia olímpica y sprint, y en el relevo mixto.[^9] Se forman pelotones.','**Con *drafting* prohibido.** Es la norma en media y larga distancia. En las pruebas populares depende del formato: hay que leer el reglamento de la carrera.[^21]']},
'Donde está prohibido, detrás de cada ciclista hay una zona de **12 metros**. Se puede entrar en ella para adelantar, pero hay que completar el adelantamiento en **25 segundos**.[^2] Si te adelantan, te toca a ti salir de la zona. Algunas pruebas profesionales usan distancias mayores.']},
{t:'Transiciones',p:[{lista:['El casco va **abrochado** desde antes de coger la bicicleta hasta después de dejarla en su sitio.[^20]','Dentro del área de transición se camina o se corre con la bicicleta en la mano.','Se monta **después** de la línea de montaje y se baja **antes** de la de desmontaje.[^20]','El material queda en el puesto propio. Dejarlo tirado se sanciona.']}]},
{t:'Neopreno',p:['El traje de neopreno abriga y ayuda a flotar, así que su uso depende de la temperatura del agua. En la élite, hasta 1.500 m, está prohibido a partir de 20 °C y es obligatorio con 15,9 °C o menos. Para la mayoría de los grupos de edad, el límite superior en esa distancia es de 22 °C.[^3]']},
{t:'Sanciones',p:['Una tarjeta **amarilla** avisa de una sanción de tiempo. La **azul** señala *drafting* ilegal. La **roja** descalifica. La sanción por *drafting* crece con la distancia: 30 segundos en sprint, 1 minuto en olímpica, 2 en media y 3 en larga.[^1]','Quien es **doblado** en el tramo ciclista sale en los resultados con las siglas LAP, por detrás de quienes se retiran y de los descalificados.[^1]']}],

tecnica:[
{t:'Nadar sin calles',p:['En aguas abiertas no hay línea en el fondo ni pared. Hay que **levantar la vista** cada pocas brazadas para orientarse y elegir bien la trazada en las boyas. También se puede nadar a los pies de otra persona, que está permitido y gasta menos.']},
{t:'Pedalear pensando en correr',p:['En una prueba sin *drafting* importa la postura aerodinámica y un esfuerzo muy regular. En un pelotón importan más la colocación, trazar las curvas y no quedarse cortado. En los dos casos, cada aceleración innecesaria se paga a pie.']},
{t:'Correr con las piernas cargadas',p:['Los primeros minutos después de bajarse de la bicicleta son extraños: las piernas pesan y cuesta calcular el ritmo. Se entrena con sesiones combinadas de bicicleta y carrera, que en inglés se llaman *brick*. Las verás en [[07.14]].']},
{t:'El cuarto segmento',p:['Una buena transición es una rutina automática. Pocos objetos, siempre en el mismo orden y sabiendo de memoria dónde está tu puesto. En élite, salir de T1 unos segundos tarde puede significar perder el grupo bueno y pedalear en solitario.']}],
tactica:[
{t:'Carreras con *drafting*',p:['La natación selecciona. Quien sale con el primer grupo comparte el trabajo contra el viento. Quien se queda cortado gasta más para cazar o llega tarde a la carrera a pie.',
'El beneficio está medido. En un estudio con diez triatletas de nivel nacional en distancia sprint, ir siempre a rueda bajó la frecuencia cardiaca media en bicicleta de 173 a 155 pulsaciones por minuto frente a turnarse en cabeza. Después corrieron más rápido: 17,9 km/h frente a 17,2.[^14]',
'Por eso un grupo delantero solo sirve si colabora. Y por eso un gran corredor prefiere que el pelotón llegue junto a T2.']},
{t:'Carreras sin *drafting*',p:['Se parecen a una contrarreloj. La táctica consiste en repartir el esfuerzo, comer y beber según lo previsto y no responder a cada ataque. En larga distancia, la mayoría de los hundimientos a pie empiezan con una bicicleta demasiado ambiciosa.']},
{t:'París 2024, una carrera leída por partes',p:['Alex Yee salió del Sena unos 27 segundos detrás del primero. Los grupos se fueron uniendo y en la penúltima vuelta ciclista había 32 corredores juntos, así que aquella desventaja desapareció. A pie, Hayden Wilde se escapó. Yee lo alcanzó cerca del final y ganó por **6 segundos** tras 1 h 43 min 33 s.[^8]','Es un buen resumen del formato: la natación no le dio el oro, pero le permitió estar en el grupo en el que se decidió. Es también lo que muestran 11.263 actuaciones de élite entre 2000 y 2019: el segmento más ligado al resultado final fue la carrera a pie.[^16]']}],

competiciones:[
{n:'Juegos Olímpicos',q:'Prueba individual masculina y femenina en distancia olímpica, y relevo mixto por países.',c:'Cada cuatro años'},
{n:'Mundial de distancia olímpica',q:'De 2009 a 2026 se decidió por puntos en las Series Mundiales.[^9] Desde 2027 el circuito se llama T50[^17] y el título se decide en una sola carrera.[^19]',c:'Cada año'},
{n:'Mundial de relevo mixto',q:'Equipos nacionales de dos mujeres y dos hombres. Cada persona hace un triatlón muy corto.',c:'Cada año'},
{n:'Circuito T100',q:'Profesionales en unos 100 km: 2 de natación, 80 de bicicleta y 18 de carrera.[^22]',c:'Cada año'},
{n:'Mundial de Ironman',q:'Larga distancia: 3,86 km a nado, 180 en bicicleta y un maratón. En Kona, Hawái, con acceso por clasificación.[^11]',c:'Cada año'}],

cifras:[
{n:'Distancia olímpica',v:'51,5 km',d:'1,5 km a nado, 40 en bicicleta y 10 a pie.',f:1},
{n:'Zona de drafting',v:'12 m',d:'Donde no se permite ir a rueda.',f:2},
{n:'Tiempo para adelantar',v:'25 s',d:'Dentro de la zona de drafting.',f:2},
{n:'Neopreno prohibido, élite',v:'20 °C o más',d:'En natación de hasta 1.500 m.',f:3},
{n:'Neopreno obligatorio',v:'15,9 °C o menos',d:'Para élite y grupos de edad.',f:3},
{n:'Sanción por drafting en olímpica',v:'1 min',d:'30 s en sprint, 2 min en media y 3 en larga.',f:1},
{n:'Relevo mixto',v:'4 personas',d:'Orden mujer, hombre, mujer, hombre hasta los Juegos de 2028.',f:2},
{n:'Participantes del primer triatlón',v:'46',d:'San Diego, 1974.',f:5}],
vigentes:[
{n:'Campeona del mundo 2026',v:'Cassandre Beaugrand',d:'Francia. Es su segundo título. Final en Pontevedra.',f:10,revisada:'2026-12-31'},
{n:'Campeón del mundo 2026',v:'Vasco Vilaça',d:'Portugal. Es su primer título. Final en Pontevedra.',f:10,revisada:'2026-12-31'},
{n:'Campeona olímpica 2024',v:'Cassandre Beaugrand',d:'París, 1 h 54 min 55 s.',f:8,revisada:'2026-12-31'},
{n:'Campeón olímpico 2024',v:'Alex Yee',d:'Gran Bretaña. París, 1 h 43 min 33 s.',f:8,revisada:'2026-12-31'},
{n:'Relevo mixto olímpico 2024',v:'Alemania',d:'París, 1 h 25 min 39 s, con un segundo de ventaja.',f:8,revisada:'2026-12-31'},
{n:'Mundial de relevo mixto 2026',v:'Francia',d:'Hamburgo, por delante de Hungría y Gran Bretaña.',f:13,revisada:'2026-12-31'},
{n:'Mundial de Ironman 2026, mujeres',v:'Taylor Knibb',d:'Estados Unidos. Kona, 8 h 36 min.',f:11,revisada:'2026-12-31'},
{n:'Mundial de Ironman 2026, hombres',v:'Vincent Luis',d:'Francia. Kona, 7 h 47 min.',f:11,revisada:'2026-12-31'},
{n:'Mejor marca en larga, hombres',v:'7 h 19 min 17 s',d:'Magnus Ditlev, Florida, 2026. No hay récord oficial: cada circuito es distinto.',f:12,revisada:'2026-12-31'},
{n:'Mejor marca en larga, mujeres',v:'8 h 02 min 38 s',d:'Anne Haug, Roth, 2024. Tampoco es un récord oficial.',f:12,revisada:'2026-12-31'},
{n:'Más títulos mundiales, hombres',v:'Javier Gómez Noya',d:'España. Cinco: 2008, 2010, 2013, 2014 y 2015.',f:9,revisada:'2026-12-31'},
{n:'Próxima cita olímpica',v:'15 de julio de 2028',d:'Prueba femenina en Venice Beach, Los Ángeles. La masculina, el 16. El relevo, el 20.',f:18,revisada:'2026-12-31'}],

practica:{t:'Dos triatletas y trece segundos',p:['Ana y Berta son inventadas. Compiten en distancia olímpica, en una prueba **sin *drafting***. Estos son sus parciales en minutos y segundos.',
{tabla:{cab:['','Natación','T1','Bicicleta','T2','Carrera','Total'],filas:[['Ana','21:00','1:10','62:00','0:30','36:00','2:00:40'],['Berta','19:30','0:55','62:30','0:28','37:30','2:00:53']]}}],preguntas:[
['¿Qué ventaja tiene Berta al empezar la bicicleta y cuál al empezar a correr?',['Al empezar la bicicleta se suman la natación y T1. Ana lleva 22:10 y Berta 20:25. La ventaja es de **1 min 45 s**.','Al empezar a correr se añaden la bicicleta y T2. Ana lleva 84:40 y Berta 83:23. Quedan **1 min 17 s**. Ana ha recuperado 30 segundos pedaleando y ha perdido 2 en T2.']],
['Si las dos corren a ritmo constante, ¿en qué kilómetro alcanza Ana a Berta?',['Ana corre 10 km en 36:00 y Berta en 37:30. Son 90 segundos de diferencia en 10 km, es decir, 9 segundos por kilómetro.','Para borrar 77 segundos necesita 77 / 9 = 8,6 km. La alcanza pasado el **kilómetro 8,5**, con poco más de un kilómetro por delante.']],
['Imagina la misma prueba con *drafting* permitido. ¿A quién beneficia?',['Con estos datos, en principio a Berta. Sale del agua un minuto y medio antes, y si encuentra un grupo que colabore pedaleará más rápido con menos esfuerzo. Ana tendría que cazar sola o con otro grupo.','Pero no es seguro. Si el grupo de Berta no colabora y el de Ana sí, todos llegarán juntos a T2, y entonces manda la carrera a pie, donde Ana es mejor. La respuesta depende de los grupos, y eso no aparece en los parciales.']]]},
ejercicios:[
{p:'Nadas 1.500 m a 1:50 cada 100 m, tardas 2:00 en T1, haces 40 km a 32 km/h, tardas 1:30 en T2 y corres 10 km a 5:00 por kilómetro. ¿Cuántos minutos tardas en total?',r:156,u:'min',tol:.5,pista:'Pasa cada segmento a minutos antes de sumar. 1:50 son 110 segundos.',sol:['Natación: 15 × 110 = 1.650 s, que son 27,5 min. Bicicleta: 40 / 32 = 1,25 h, que son 75 min. Carrera: 50 min. Transiciones: 3,5 min.','27,5 + 2 + 75 + 1,5 + 50 = **156 min**, es decir, 2 h 36 min.']},
{p:'En una prueba sin *drafting* sigues a alguien que va a 36 km/h. Quieres recorrer los 12 metros de la zona en los 25 segundos permitidos. ¿A qué velocidad mínima tienes que ir?',r:37.7,u:'km/h',tol:.1,pista:'Calcula cuántos metros por segundo tienes que ganarle. Para pasar de m/s a km/h, multiplica por 3,6.',sol:['Tienes que ganar 12 / 25 = 0,48 m por segundo. Son 0,48 × 3,6 = 1,7 km/h.','36 + 1,7 = **37,7 km/h**. Si no puedes mantenerlos durante 25 segundos, es mejor no empezar el adelantamiento.']},
{p:'Alex Yee ganó en París con 1 h 43 min 33 s y sacó 6 segundos al segundo. ¿Qué porcentaje de su tiempo total son esos 6 segundos? Usa dos decimales.',r:.1,u:'%',tol:.01,pista:'Pasa el tiempo total a segundos.',sol:'1 h 43 min 33 s son 3.600 + 2.580 + 33 = 6.213 s. 6 / 6.213 × 100 = **0,10 %**. Una transición lenta cuesta más que eso.'}],

abierta:{p:'Una amiga nada muy bien, monta en bicicleta con regularidad y corre poco. Quiere debutar y duda entre un sprint con *drafting* permitido y otro sin él. ¿Qué le aconsejas y por qué?',
rubrica:['Explico qué cambia cuando se permite ir a rueda.','Relaciono el consejo con sus puntos fuertes y débiles.','Tengo en cuenta la seguridad y la experiencia en grupo, no solo el tiempo.','Menciono al menos una regla que deba conocer antes de la salida.'],
modelo:'Le aconsejaría empezar por la prueba sin *drafting*. Sobre el papel, la otra aprovecha mejor su natación: saldría del agua con gente rápida y podría ahorrar energía a rueda, que le vendría bien porque la carrera es su punto débil. Pero pedalear pegada a otras personas exige saber trazar, frenar y mantener la línea, y un debut con nervios no es el mejor momento para aprenderlo. Sin *drafting* puede llevar su propio ritmo, guardar fuerzas para correr y practicar las transiciones sin presión. Tendría que conocer la zona de 12 metros y los 25 segundos para adelantar, además de la norma del casco abrochado. Si le gusta, antes de probar una carrera con pelotón puede entrenar en grupo unos meses. Cambiaría de opinión si ya tuviera experiencia rodando en grupo.'},
resumen:['El orden es nadar, pedalear y correr, y las transiciones cuentan.','La distancia olímpica es de 1,5 km, 40 km y 10 km. La sprint es la mitad.','Ir a rueda ahorra energía. Por eso las pruebas con y sin *drafting* se corren de forma distinta.','Sin *drafting*, la zona es de 12 metros y hay 25 segundos para adelantar.','El casco va abrochado siempre que tocas la bicicleta en competición.','En la élite de distancia olímpica, el segmento más ligado al resultado final es la carrera a pie.'],
vocabulario:[['Drafting','Ir a rueda: pedalear detrás de alguien para gastar menos contra el aire.'],['T1 y T2','Primera y segunda transición: de nadar a pedalear y de pedalear a correr.'],['Línea de montaje','Marca del suelo a partir de la cual se puede subir a la bicicleta.'],['Brick','Entrenamiento que encadena dos segmentos, casi siempre bicicleta y carrera.'],['Grupos de edad','Categorías para aficionados, en tramos de cinco años en la mayoría de las pruebas.'],['Relevo mixto','Prueba por equipos de dos mujeres y dos hombres, que hacen un triatlón corto cada uno.'],['Doblado','Quien es alcanzado por la cabeza de carrera con una vuelta de ventaja.']],

test:[
['¿Cuáles son las distancias de un triatlón olímpico?',['750 m, 20 km y 5 km','1,5 km, 40 km y 10 km','1,9 km, 90 km y 21,1 km'],1,'Es la distancia estándar. La primera opción es la sprint y la tercera, la de un 70.3.'],
['En una prueba sin *drafting* entras en la zona de 12 metros de otra ciclista. ¿Qué tienes que hacer?',['Completar el adelantamiento en 25 segundos','Avisarla con la voz y quedarte detrás de ella','Esperar a que una jueza te dé permiso para pasar'],0,'La zona solo se puede cruzar para adelantar, y hay un tiempo máximo.'],
['¿Cuándo hay que llevar abrochado el casco?',['Solo mientras se pedalea fuera del área de transición','Desde que se cruza la línea de montaje hasta la de desmontaje','Desde antes de coger la bicicleta hasta después de dejarla'],2,'Es uno de los errores más frecuentes al debutar. También cuenta mientras se empuja la bicicleta.'],
['La natación es el 3 % de la distancia olímpica. ¿Qué parte del tiempo ocupa en la élite?',['También alrededor del 3 %','Alrededor del 15 %','Alrededor del 40 %'],1,'Nadar es mucho más lento que pedalear, así que pesa más en el tiempo que en los kilómetros.'],
['En el estudio de 2001 con triatletas de nivel nacional, ir siempre a rueda en bicicleta…',['bajó el pulso y permitió correr después más rápido','bajó el pulso, pero empeoró la carrera posterior','no cambió el pulso ni la velocidad de la carrera'],0,'La energía ahorrada en bicicleta se aprovechó a pie: 17,9 km/h frente a 17,2.'],
['¿Por qué no hay un récord mundial oficial de larga distancia?',['Porque las pruebas no se cronometran con precisión','Porque la federación solo reconoce la distancia olímpica','Porque los recorridos y las condiciones no son comparables'],2,'El desnivel, el viento, las corrientes y la medida cambian de una prueba a otra. Se habla de mejores marcas.'],
['Agua a 20,5 °C en una prueba de élite con 1.500 m de natación. ¿Neopreno?',['Prohibido','Obligatorio','A elección de cada deportista'],0,'En la élite, hasta 1.500 m, se prohíbe a partir de 20 °C.'],
['En la élite con *drafting*, ¿por qué es tan importante no perder al primer grupo al salir del agua?',['Porque la clasificación final se decide en la natación','Porque pedalear sin grupo cuesta más energía','Porque quien sale tarde del agua recibe una sanción'],1,'En grupo se comparte el trabajo contra el aire. En solitario se gasta más y se llega peor a correr.'],
['¿Cuál fue el primer triatlón moderno?',['El de Oahu, en Hawái, en 1978','El de Aviñón, en Francia, en 1989','El de Mission Bay, en San Diego, en 1974'],2,'Hawái acogió el primer Ironman, cuatro años después. En Aviñón se corrió el primer Mundial.']],

fuentes:[
['Reglamento de competiciones. Federación Española de Triatlón, octubre de 2025','https://triatlon.org/wp-content/uploads/2025/11/1272_Reglamento-de-Competiciones-Triatlon-CD-07.10.2025.pdf'],
['World Triathlon. Cambios del reglamento aprobados en enero de 2025','https://triathlon.org/news/world-triathlon-approves-updates-on-the-competition-rules'],
['World Triathlon Competition Rules, abril de 2026. Copia de Triathlon Manitoba','https://www.triathlonmanitoba.ca/wp-content/uploads/World-Triathlon_Competition-Rules_20260429.pdf'],
['World Triathlon. Historia de la federación','https://triathlon.org/about'],
['Oceania Triathlon. San Diego, la cuna del triatlón','https://oceania.triathlon.org/news/san-diego---the-birthplace-of-triathlon'],
['Wikipedia. Triathlon: precedentes franceses y fundación','https://en.wikipedia.org/wiki/Triathlon'],
['Wikipedia. Medallistas olímpicos de triatlón','https://en.wikipedia.org/wiki/List_of_Olympic_medalists_in_triathlon'],
['World Triathlon. Crónica y resultados de París 2024','https://americas.triathlon.org/news/article/alex_yee_summons_enormous_comeback_to_win_paris_2024_olympic_gold'],
['Wikipedia. Campeones de las Series Mundiales','https://en.wikipedia.org/wiki/World_Triathlon_Championship_Series'],
['World Triathlon. Final de Pontevedra 2026','https://triathlon.org/news/five-things-we-took-away-from-wtcs-pontevedra-2026'],
['Wikipedia. Mundial de Ironman','https://en.wikipedia.org/wiki/Ironman_World_Championship'],
['TriRating. Mejores marcas en larga distancia','https://www.trirating.com/ironman-distance-records/'],
['TRI247. Mundial de relevo mixto 2026','https://www.tri247.com/triathlon-news/elite/wtcs-hamburg-2026-mixed-relay-results-report'],
['Hausswirth y otros (2001). Dos formas de ir a rueda y su efecto en la carrera','https://pubmed.ncbi.nlm.nih.gov/11252078/'],
['Piacentini y otros (2019). El segmento ciclista en el triatlón olímpico','https://pmc.ncbi.nlm.nih.gov/articles/PMC6524369'],
['Olaya-Cuartero y otros (2022). Relación entre segmentos y resultado en la élite','https://pmc.ncbi.nlm.nih.gov/articles/PMC9220313/'],
['ASOIF. Los circuitos T50 y T100 desde 2027','https://www.asoif.com/news/pto-and-world-triathlon-launch-triathlon-world-tour-brand-and-initial-2027-calendars'],
['World Triathlon. Calendario del triatlón en Los Ángeles 2028','https://triathlon.org/news/triathlon-to-award-the-first-medal-of-the-la28-olympic-games'],
['World Triathlon. El Mundial T50 de 2027, en una sola carrera','https://triathlon.org/news/triathlon-world-tour-announces-single-day-t50-world-championship-record-t50-prize-fund--new-triathlon-world-tour-finals'],
['USA Triathlon. Reglamento: casco, montaje y zona de drafting','https://assets.contentstack.io/v3/assets/blteb7d012fc7ebef7f/blt18e70d5ac2bdc1fc/6949bfa10fbf166236e0e98b/USA_Triathlon_Multisport_Competition_Rules.pdf'],
['World Triathlon. Preguntas frecuentes: drafting por formato','https://triathlon.org/faqs'],
['Wikipedia. Circuito T100','https://en.wikipedia.org/wiki/T100_World_Championship_Tour']]})

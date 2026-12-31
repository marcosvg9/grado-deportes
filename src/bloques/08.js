// Bloque 08 · Deportes acuáticos y náuticos
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('08.01',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué los mejores nadadores pasan parte de la carrera bajo el agua?',
clave:'La natación en piscina mide quién recorre antes una distancia con un estilo dado. Se decide en cuatro partes: **salida, nado, virajes y llegada**. Bajo la superficie se frena menos, y por eso el reglamento pone un límite de **15 metros** a esa ventaja.',
objetivos:['Contar cómo pasó de actividad recreativa a deporte olímpico.','Distinguir piscina corta y larga, estilos y relevos.','Explicar la regla de los 15 metros y la de los bañadores.','Convertir tiempos en ritmos y velocidades.'],
requiere:[],abre:['08.02','08.03','08.04'],
origen:[
'La gente nada desde la prehistoria, pero la competición moderna creció en **Inglaterra** en el siglo XIX. Hacia 1837 una sociedad organizaba pruebas en seis piscinas de Londres.[^1] Entonces dominaba la braza.',
'Los estilos rápidos llegaron de fuera de Europa. En 1844, dos nativos americanos mostraron en Londres un nado con los brazos por el aire. John Trudgen popularizó otra versión en 1873, y la familia australiana **Cavill** contribuyó después a dar forma al crol.[^1]',
'Los hombres nadaron ya en los primeros Juegos modernos, en 1896. Las mujeres tuvieron que esperar hasta **1912**. La federación internacional, la FINA, nació en 1908 y se llama **World Aquatics** desde finales de 2022.[^1]'],
hitos:[[1896,'Natación masculina en los primeros Juegos modernos.'],[1908,'Se funda la federación internacional.'],[1912,'Primeras pruebas olímpicas femeninas.'],[1952,'La mariposa se separa de la braza.'],[1973,'Primeros campeonatos del mundo.'],[2010,'Se prohíben los bañadores de cuerpo entero.'],[2028,'Los Ángeles añadirá los 50 metros de espalda, braza y mariposa.']],
reglas:[
{t:'La piscina',p:['En los Juegos y los Mundiales se compite en **piscina larga**, de 50 metros. Mide 25 de ancho, tiene calles de al menos 2,5 metros y una profundidad mínima de 2.[^1] La **corta** es de 25 metros. Sus tiempos son mejores, porque hay el doble de virajes, y sus récords se guardan aparte.']},
{t:'Estilos y pruebas',p:[{tabla:{cab:['Estilo','Pruebas olímpicas en 2028'],filas:[['Libre','50, 100, 200, 400, 800 y 1.500 m'],['Espalda, braza y mariposa','50, 100 y 200 m'],['Estilos individual','200 y 400 m'],['Relevos','4 × 100 y 4 × 200 libre, 4 × 100 estilos']]}},'En la prueba **individual de estilos** se nada en este orden: mariposa, espalda, braza y libre. En el **relevo de estilos** cambia: espalda, braza, mariposa y libre.[^1] La razón es sencilla: la espalda sale desde el agua, y así no estorba a quien llega.']},
{t:'Los quince metros',p:['En libre, espalda y mariposa se puede ir sumergido hasta **15 metros** después de la salida y de cada viraje. Para entonces, la cabeza debe haber salido a la superficie.[^2] En braza se permite una sola acción larga de brazos bajo el agua, con una patada de delfín, antes de empezar a nadar.[^3]','La regla llegó porque algunos nadadores hacían casi todo el recorrido buceando.']},
{t:'Virajes, llegada y salida',p:['En libre y espalda basta con tocar la pared con cualquier parte del cuerpo; por eso se ve la **voltereta**. En braza y mariposa hay que tocar con **las dos manos a la vez**.[^8] Quien sale antes de la señal puede quedar descalificado.[^8]']},
{t:'El bañador',p:['Desde 2010, el bañador debe ser de tejido. En hombres cubre como máximo de la cintura a la rodilla; en mujeres, de los hombros a la rodilla.[^4] Se acabó así con los trajes de poliuretano, que ayudaron a batir más de 130 récords mundiales entre 2008 y 2009.[^4]']}],
tecnica:[
{t:'Salida y nado subacuático',p:['La salida es el momento más rápido. Se entra por un hueco pequeño y se avanza con patadas de delfín, con los brazos estirados. Hay que subir cuando la velocidad iguala a la de nado, ni antes ni después.']},
{t:'El nado',p:['Los cuatro estilos se explican en [[08.02]]. En todos hay que mantener el cuerpo largo y no acelerar los brazos a costa de resbalar.']},
{t:'El viraje',p:['Un buen viraje devuelve velocidad gratis. Se llega sin frenar, se gira compacto, se empuja con fuerza y se sale en línea recta. En 1.500 metros en piscina larga hay 29. Ganar dos décimas en cada uno son casi seis segundos.']}],
tactica:[
{t:'Repartir el esfuerzo',p:['En 50 metros se va al máximo desde el principio. En 100 se sale muy rápido y se intenta perder poco. De 400 en adelante conviene un ritmo casi constante, con un último tramo fuerte.']},
{t:'Leer a los rivales',p:['En la calle central se ve mejor a los demás, y la ocupan quienes hicieron los mejores tiempos previos. En libre se elige hacia qué lado respirar para vigilar a alguien. Con ocho calles, quien nada en una esquina a veces ataca sin que la vean.']},
{t:'Series y finales',p:['En una semana de campeonato se nadan series por la mañana y finales por la tarde. Hay que clasificarse sin vaciarse. Es difícil acertar: relajarse media décima de más puede dejarte fuera.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'La piscina pasará de 35 a 41 pruebas en 2028.[^5]',c:'Cada cuatro años'},
{n:'Campeonatos del Mundo de World Aquatics',q:'Piscina larga, junto a saltos, waterpolo, artística y aguas abiertas. Los de 2025 fueron en Singapur.[^7]',c:'Cada dos años'},
{n:'Mundial de piscina corta',q:'Pruebas en vaso de 25 metros.',c:'Cada dos años'},
{n:'Campeonatos de Europa y Panpacíficos',q:'Los grandes campeonatos regionales. En 2026 dieron varios récords mundiales.[^6]',c:'Según el calendario de cada organización'}],
cifras:[
{n:'Piscina larga',v:'50 m',d:'Obligatoria en Juegos y Mundiales.',f:1},
{n:'Límite sumergido',v:'15 m',d:'Tras la salida y cada viraje, en libre, espalda y mariposa.',f:2},
{n:'Ancho mínimo de calle',v:'2,5 m',d:'En una piscina de Mundial.',f:1},
{n:'Pruebas en Los Ángeles 2028',v:'41',d:'Solo en piscina. En París 2024 fueron 35.',f:5},
{n:'Braza al máximo nivel',v:'1,7 m/s',d:'Es el estilo más lento.',f:3},
{n:'Récords con bañadores no textiles',v:'Más de 130',d:'Hasta agosto de 2009.',f:4}],
vigentes:[
{n:'50 m libre, hombres',v:'20,88 s',d:'Cameron McEvoy, Australia. Shenzhen, marzo de 2026.',f:6,revisada:'2026-12-31'},
{n:'50 m libre, mujeres',v:'23,19 s',d:'Kate Douglass, Estados Unidos. Irvine, agosto de 2026.',f:6,revisada:'2026-12-31'},
{n:'100 m libre, hombres',v:'46,40 s',d:'Pan Zhanle, China. París, julio de 2024.',f:6,revisada:'2026-12-31'},
{n:'100 m libre, mujeres',v:'51,68 s',d:'Marrit Steenbergen, Países Bajos. Roma, junio de 2026.',f:6,revisada:'2026-12-31'},
{n:'1.500 m libre, hombres',v:'14 min 26,79 s',d:'Johannes Liebmann, Alemania. París, agosto de 2026.',f:6,revisada:'2026-12-31'},
{n:'1.500 m libre, mujeres',v:'15 min 20,48 s',d:'Katie Ledecky, Estados Unidos. Indianápolis, mayo de 2018.',f:6,revisada:'2026-12-31'},
{n:'400 m estilos, hombres',v:'4 min 02,50 s',d:'Léon Marchand, Francia. Fukuoka, julio de 2023.',f:6,revisada:'2026-12-31'},
{n:'400 m estilos, mujeres',v:'4 min 23,65 s',d:'Summer McIntosh, Canadá. Victoria, junio de 2025.',f:6,revisada:'2026-12-31'}],
practica:{t:'¿Dónde se escapan los segundos?',p:['Noa y Eva, inventadas, nadan 200 metros libres en piscina larga. Las dos tardan 32 segundos en cada 50 cuando solo se mide el nado. Noa pierde 0,6 segundos más que Eva en la salida y 0,5 más en cada viraje.'],preguntas:[
['¿Cuánto pierde Noa en total?',['En 200 metros con piscina de 50 hay tres virajes. 0,6 + 3 × 0,5 = **2,1 segundos**.','Con el mismo nado, llega más de tres metros por detrás.']],
['¿Y si la prueba fuera en piscina de 25 metros?',['Habría siete virajes: 0,6 + 7 × 0,5 = **4,1 segundos**. La piscina corta castiga más un mal viraje.','Noa debe entrenarlos en cada sesión, en lugar de descansar en la pared.']]]},
ejercicios:[
{p:'¿A qué velocidad media se nadan 100 metros en 46,40 segundos?',r:2.155,u:'m/s',tol:.01,pista:'Divide distancia entre tiempo.',sol:'100 / 46,40 = **2,16 m/s**, unos 7,8 km/h.'},
{p:'14 min 26,79 s en 1.500 metros. ¿Cuántos segundos son de media cada 100?',r:57.8,u:'s',tol:.1,pista:'Pasa el tiempo a segundos y divide entre 15.',sol:'866,79 / 15 = **57,8 segundos**.'},
{p:'Nadas 400 metros en 8 minutos. ¿Cuántos minutos tardas de media en cada 100?',r:2,u:'min',tol:.01,pista:'Son cuatro tramos.',sol:'8 / 4 = **2 minutos** por cada 100 metros.'}],
abierta:{p:'¿Hizo bien la federación al prohibir los bañadores de poliuretano? Argumenta con dos razones a favor y una en contra.',
rubrica:['Explico qué ventaja daban.','Doy dos razones para prohibirlos.','Reconozco un argumento contrario.','Termino con una postura propia.'],
modelo:'Aquellos trajes repelían el agua, comprimían el cuerpo y ayudaban a llevarlo más alto. En poco más de un año cayeron más de 130 récords. Creo que prohibirlos fue razonable por dos motivos. El primero es que ya no se sabía si ganaba la persona o la tela, y no a todo el mundo le ayudaban igual. El segundo es la igualdad: eran caros, se estropeaban pronto y quien tenía contrato con otra marca salía perdiendo. En contra se puede decir que todo deporte cambia con su material, y que en atletismo se aceptan zapatillas que también ayudan. Además, la decisión dejó récords muy difíciles de batir durante años, porque no se anularon. Aun así, prefiero la norma actual. Un límite claro y conocido antes de competir es más justo que una carrera entre fabricantes.'},
resumen:['La natación moderna nació en Inglaterra en el siglo XIX.','Las mujeres compiten en los Juegos desde 1912.','Bajo el agua se frena menos, y por eso hay un límite de 15 metros.','En braza y mariposa se toca la pared con las dos manos.','Los bañadores de cuerpo entero se prohibieron en 2010.','Los récords de piscina corta y larga se guardan por separado.'],
vocabulario:[['Piscina larga','La de 50 metros, usada en Juegos y Mundiales.'],['Piscina corta','La de 25 metros.'],['Viraje','Cambio de sentido en la pared.'],['Nado subacuático','Avance sumergido tras la salida o el viraje.'],['Estilos','Prueba que combina los cuatro estilos.'],['Poyete','Plataforma desde la que se sale.']],
test:[
['¿Qué límite tiene el nado sumergido en crol?',['Diez brazadas','15 metros','La mitad de la piscina'],1,'Se aplica tras la salida y cada viraje.'],
['¿Cuál es el orden del relevo de estilos?',['Espalda, braza, mariposa y libre','Mariposa, espalda, braza y libre','Braza, espalda, libre y mariposa'],0,'Empieza la espalda porque sale desde el agua.'],
['¿Por qué se nada más rápido en piscina corta?',['Porque el agua está más caliente','Porque las calles son más anchas','Porque hay más virajes'],2,'Cada impulso en la pared da velocidad.'],
['¿Cómo se toca la pared al virar en mariposa?',['Con un pie','Con las dos manos a la vez','Con la mano más cercana'],1,'La misma norma vale para la braza.'],
['¿Desde cuándo hay natación olímpica femenina?',['Desde 1912','Desde 1896','Desde 1952'],0,'La masculina empezó en 1896.'],
['¿Qué añade el programa de Los Ángeles 2028?',['Una travesía de 25 kilómetros','Los relevos de estilos','Los 50 metros de espalda, braza y mariposa'],2,'Son seis pruebas nuevas, tres por sexo.']],
fuentes:[
['Wikipedia. Natación de competición','https://en.wikipedia.org/wiki/Swimming_(sport)'],
['Wikipedia. Estilo libre','https://en.wikipedia.org/wiki/Freestyle_swimming'],
['Wikipedia. Braza','https://en.wikipedia.org/wiki/Breaststroke'],
['Wikipedia. Historia del bañador de competición','https://en.wikipedia.org/wiki/History_of_competitive_swimwear'],
['World Aquatics (2025). Nuevas pruebas para Los Ángeles 2028','https://www.worldaquatics.com/news/4246119/swimming-olympics-sports-programme-new-events-50m-backstroke-breaststroke-butterfly-los-angeles-2028-la28-ioc-executive-board'],
['Wikipedia. Récords mundiales de natación','https://en.wikipedia.org/wiki/List_of_world_records_in_swimming'],
['Wikipedia. Campeonatos del Mundo de World Aquatics','https://en.wikipedia.org/wiki/World_Aquatics_Championships'],
['World Aquatics. Reglamento de natación','https://media.specialolympics.org/resources/sports-essentials/swimming/m-e-r-c/World-Aquatics-Swimming-Rules-EN.pdf']]})

ampliar('08.02',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué nadar mejor suele servir más que nadar más fuerte?',
clave:'El agua frena muchísimo. Avanza más quien consigue **ofrecer poca resistencia** y **empujar agua hacia atrás**. Los cuatro estilos resuelven ese problema de formas distintas, con un reglamento que decide qué está permitido en cada uno.',
objetivos:['Explicar los dos problemas de todo estilo: resistencia y propulsión.','Describir los rasgos de crol, espalda, braza y mariposa.','Relacionar velocidad, frecuencia y distancia por ciclo.','Elegir un ejercicio de técnica según el error.'],
requiere:['08.01'],abre:['08.03','08.04','08.13'],
desarrollo:[
{t:'Primero, no frenar',p:['Cuando nadas, el agua te frena más cuanto más rápido vas. En una aproximación sencilla, la resistencia crece con el **cuadrado** de la velocidad: doblarla exige vencer cerca de cuatro veces más resistencia.','Por eso la postura va antes que la fuerza. Un cuerpo largo y horizontal atraviesa un hueco pequeño. Si las piernas se hunden, el hueco se hace grande y cada brazada rinde menos.',{lista:['Mira al fondo, no hacia delante.','Alarga el cuello y aprieta un poco el abdomen.','Impúlsate de la pared con brazos y piernas bien estirados.']},'La física completa está en [[08.13]].']},
{t:'Crol',p:['Es el estilo más rápido en la superficie. En las pruebas de **estilo libre** casi todo el mundo lo usa, aunque el reglamento permite otros.[^1] Los brazos se alternan, el cuerpo gira sobre su eje y las piernas baten arriba y abajo.',
{pasos:[['Entrada','La mano entra delante del hombro y se estira.'],['Agarre','La mano y el antebrazo se colocan para empujar hacia atrás.'],['Tracción','El brazo pasa bajo el cuerpo y acelera.'],['Recobro','El brazo sale relajado y vuelve por el aire.']]},
'Los **brazos** hacen casi todo el trabajo de avance. Un estudio con 23 nadadores jóvenes sujetos por una cuerda atribuyó a los brazos el 70 % de la fuerza en chicos y el 67 % en chicas.[^2] Otros trabajos, hechos con otros métodos, hablan de entre el 87 y el 90 %.[^3] La cifra exacta depende de cómo se mida; el orden, no.','Para respirar se gira la cabeza **con** el cuerpo. Levantarla hunde las piernas.']},
{t:'Espalda',p:['Se parece a un crol boca arriba. Respirar es fácil, pero no se ve adónde se va. Es el único estilo cuya salida se hace **desde el agua**.[^4] Los brazos se alternan, el cuerpo gira y la cadera debe ir alta. El error típico es sentarse en el agua, con la cadera hundida.','Las banderas colgadas sobre la piscina avisan de que se acerca la pared. Se cuentan las brazadas desde ellas hasta tocar.']},
{t:'Braza',p:['Es el más lento de los cuatro. Los mejores rondan **1,7 metros por segundo**.[^5] Brazos y piernas se mueven a la vez y de forma simétrica. La patada se parece a la de una rana y aporta mucho más avance que en crol.','Su velocidad sube y baja en cada ciclo, porque al recoger las piernas el cuerpo se frena. De ahí la importancia de **deslizar**: después de la patada se mantiene la postura larga un instante. El orden que se enseña es «brazos, respira, patada, desliza».','La patada de tijera, con una pierna distinta de la otra, no está permitida.[^5]']},
{t:'Mariposa',p:['Los dos brazos vuelven juntos por el aire y las piernas se mueven unidas, como la cola de un delfín. Hay **dos patadas por ciclo**: una al entrar las manos y otra al salir.','Nació de una rendija del reglamento de braza, que no prohibía devolver los brazos por encima del agua. Se separó como estilo propio en 1952 y llegó a los Juegos en 1956.[^6]','No sale a base de fuerza. El movimiento empieza en el pecho y pasa a la cadera. Los principiantes empujan hacia arriba para respirar, y basta con adelantar la barbilla.']},
{t:'Frecuencia y longitud',p:['La velocidad es el producto de dos cosas.',{cita:'Velocidad = distancia por ciclo × ciclos por segundo',de:'Relación básica para cualquier estilo'},
'Remar más deprisa acortando mucho cada brazada puede dejarte igual y más cansado. Contar los ciclos por largo es la forma más barata de vigilarlo. Los fondistas suelen buscar brazadas largas. Los velocistas aceptan acortarlas a cambio de más frecuencia.','En aguas abiertas, con olas y gente, una brazada algo más corta y frecuente puede ser más estable que una muy larga.']}],
debate:{probado:['La resistencia del agua crece mucho con la velocidad.','En crol, los brazos aportan la mayor parte del avance.','La braza es el estilo de competición más lento.'],
discutido:[['¿Cuánto ayudan las piernas en crol?',['En velocidad ayudan bastante y mantienen el cuerpo alto. En distancias largas cuestan mucho oxígeno para lo que empujan, y muchos fondistas y triatletas baten poco. La respuesta cambia con la prueba y con la persona.']],['¿Se avanza por empuje o por sustentación?',['Durante décadas se enseñó a dibujar una «S» con la mano para trabajar como una hélice. Hoy se insiste más en empujar hacia atrás con mano y antebrazo. En realidad actúan las dos fuerzas, y su reparto se sigue midiendo.']]]},
practica:{t:'Contar brazadas',p:['Lía, inventada, nada 25 metros a crol. Descontando el impulso de la pared, recorre 20 metros nadando.',{tabla:{cab:['Largo','Ciclos','Tiempo nadando'],filas:[['Normal','10','20 s'],['Muy rápida de brazos','14','20 s'],['Larga y con buen agarre','9','18 s']]}}],preguntas:[
['Calcula la distancia por ciclo en cada largo.',['20 / 10 = **2,0 m**. 20 / 14 = **1,43 m**. 20 / 9 = **2,22 m**.']],
['¿Qué aprende del segundo largo?',['Movió los brazos un 40 % más y tardó lo mismo. Perdió agarre: las manos resbalaron en lugar de empujar agua.','Para mejorar, primero conviene fijar la brazada larga y después subir la frecuencia poco a poco, sin perder más que unos centímetros por ciclo.']]]},
ejercicios:[
{p:'Un nadador avanza 2,2 metros por ciclo y hace 0,75 ciclos por segundo. ¿A qué velocidad va?',r:1.65,u:'m/s',tol:.01,pista:'Multiplica.',sol:'2,2 × 0,75 = **1,65 m/s**.'},
{p:'Si la resistencia crece con el cuadrado de la velocidad, ¿por cuánto se multiplica al pasar de 1,0 a 1,5 m/s?',r:2.25,u:'veces',tol:.01,pista:'Eleva 1,5 al cuadrado.',sol:'1,5² = **2,25 veces**.'},
{p:'A 1,7 m/s, ¿cuántos segundos se tardan en recorrer 50 metros sin contar salida ni viraje?',r:29.4,u:'s',tol:.1,pista:'Divide distancia entre velocidad.',sol:'50 / 1,7 = **29,4 s**.'}],
abierta:{p:'Una persona adulta nada crol muy cansada: levanta la cabeza para respirar y se le hunden las piernas. Ordena tres correcciones.',
rubrica:['Empiezo por la postura y la respiración.','Explico la causa y no solo la orden.','Propongo un ejercicio concreto.','No le pido más fuerza.'],
modelo:'Empezaría por la cabeza. Al levantarla, la cadera y las piernas bajan y el cuerpo se vuelve un freno. Le pediría que mire al fondo y que, para respirar, gire con todo el cuerpo hasta dejar una oreja en el agua. Lo practicaría batiendo piernas de lado, con un brazo estirado, seis patadas por cada lado. Lo segundo sería soltar el aire dentro del agua. Mucha gente lo aguanta, llega ahogada y por eso levanta la cabeza. Con unas burbujas continuas, la inspiración es más corta y tranquila. Lo tercero, el agarre: nadar despacio contando brazadas e intentar quitar una por largo. No le mandaría series duras todavía, porque repetiría el error cansándose más. Y le pondría tramos de 25 metros con descanso, para que cada uno salga bien.'},
resumen:['Antes de empujar más, hay que frenar menos.','En crol mandan los brazos y la respiración va con el giro.','La espalda facilita respirar y exige orientarse.','En braza se desliza tras la patada.','La mariposa lleva dos patadas por ciclo.','Velocidad es distancia por ciclo multiplicada por frecuencia.'],
vocabulario:[['Agarre','Momento en que mano y antebrazo se colocan para empujar agua.'],['Recobro','Vuelta del brazo a la posición inicial.'],['Batido','Movimiento alterno de las piernas en crol y espalda.'],['Ciclo','Una brazada completa de los dos brazos.'],['Ondulación','Movimiento de delfín con las piernas juntas.']],
test:[
['¿Qué ocurre si levantas la cabeza al respirar en crol?',['Entra menos agua en la nariz','Se hunden las piernas','Aumenta la distancia por ciclo'],1,'El cuerpo ofrece más resistencia.'],
['¿Qué estilo empieza desde dentro del agua?',['La espalda','La mariposa','La braza'],0,'Los demás salen desde el poyete.'],
['¿Cuántas patadas lleva un ciclo de mariposa?',['Una por cada brazo alterno','Seis','Dos'],2,'Una al entrar las manos y otra al salir.'],
['¿Por qué se desliza en braza?',['Porque el reglamento obliga a parar','Porque aprovecha la velocidad de la patada','Porque así se respira dos veces'],1,'Después la velocidad cae al recoger las piernas.'],
['¿Qué parte del cuerpo aporta más avance en crol?',['Los brazos','Las piernas','La cabeza'],0,'La cifra cambia según el método, pero no el orden.'],
['Si subes la frecuencia y no vas más rápido…',['Has mejorado la técnica','El reloj está adelantado','Ha bajado la distancia por ciclo'],2,'La velocidad es el producto de las dos.']],
fuentes:[
['Wikipedia. Estilo libre','https://en.wikipedia.org/wiki/Freestyle_swimming'],
['Morouço y otros (2015). Aportación de brazos y piernas en crol','https://pmc.ncbi.nlm.nih.gov/articles/PMC4619838/'],
['Romagnoli y otros (2025). Propulsión de los brazos en crol','https://pmc.ncbi.nlm.nih.gov/articles/PMC11768475'],
['Wikipedia. Espalda','https://en.wikipedia.org/wiki/Backstroke'],
['Wikipedia. Braza','https://en.wikipedia.org/wiki/Breaststroke'],
['Wikipedia. Mariposa','https://en.wikipedia.org/wiki/Butterfly_stroke']]})

ampliar('08.03',{
tipo:'tema',minutos:45,
pregunta:'¿Cuánto de una carrera de natación se decide sin dar una sola brazada?',
clave:'Bastante. En los 100 metros libres en piscina corta, los finalistas mundiales pasan cerca del **40 %** del tiempo saliendo, buceando o virando. Entrenar natación es entrenar también **la pared**, y repartir mucho volumen suave con poco trabajo muy intenso.',
objetivos:['Dividir una prueba en salida, nado, viraje y llegada.','Describir una buena fase subacuática.','Comparar el entrenamiento de velocistas y fondistas.','Leer y diseñar una sesión sencilla.'],
requiere:['08.02'],abre:['08.04'],
desarrollo:[
{t:'Una carrera por partes',p:['Los analistas miden por separado la salida (hasta los 15 metros), el nado, los virajes y la llegada. Un estudio comparó a finalistas mundiales con nadadores franceses en los 100 libres de piscina corta, que tiene tres virajes.',{tabla:{cab:['En 100 m libres','Finalistas','Franceses'],filas:[['Metros bajo el agua','37,5','≈ 32'],['Tiempo fuera del nado','39 %','≈ 34 %'],['Velocidad subacuática','2,54 m/s','2,38 a 2,46']],pie:'Pla y otros, 2021. 79 hombres. Los franceses se dividieron en dos grupos.'}},'Los mejores no solo buceaban más lejos: también iban más rápido.[^1] Bucear mucho, pero despacio, no sirve.']},
{t:'La salida',p:[{pasos:[['Posición','Un pie delante, cadera alta y manos en el borde.'],['Impulso','Brazos y piernas empujan hacia delante, no hacia arriba.'],['Entrada','Todo el cuerpo pasa por el mismo agujero.'],['Deslizamiento','Se mantiene la postura estirada un instante.'],['Patada de delfín','Se sube poco a poco sin perder velocidad.']]},'En un estudio con 14 mariposistas, la cabeza entraba en el agua a unos 4,6 metros por segundo tras la salida. Tras el viraje, el impulso inicial era de unos 3.[^2] Nadie nada tan rápido: todo consiste en **perder esa velocidad despacio**.']},
{t:'Bajo el agua',p:['La patada de delfín nace en el tronco. En un grupo de nadadores de élite, la frecuencia media fue de unas **1,9 patadas por segundo** y la velocidad, de unos 1,8 metros por segundo.[^3]','¿Cuándo salir? Justo antes de que la velocidad caiga por debajo de la de nado. Quien tiene mala patada debe salir pronto, aunque el reglamento le deje llegar a 15 metros.',{nota:'No hagas buceos repetidos aguantando la respiración ni respires muy deprisa antes de sumergirte. Puedes perder el conocimiento bajo el agua sin aviso. La fase subacuática se practica con vigilancia, distancias cortas y descanso completo.'}]},
{t:'El viraje',p:['En crol se hace una voltereta. Se acelera en los últimos metros, se gira cerca de la pared, se apoyan los pies y se empuja de lado mientras el cuerpo rota. En braza y mariposa se tocan las dos manos y se saca una por debajo y otra por encima.','Tres errores habituales: respirar en la última brazada, girar lejos y respirar en la primera brazada tras salir.']},
{t:'Cuánto se entrena',p:['Los nadadores hacen mucho volumen. En un grupo de élite británico, los fondistas sumaban unos **58 kilómetros por semana** y los velocistas, unos 43.[^4]','La mayor parte no es fuerte. En 127 nadadores franceses seguidos durante veinte años, entre el 86 y el 90 % se hizo con lactato de 4 milimoles por litro o menos.[^5]',{barras:{partes:['Suave','Media','Fuerte'],filas:[['Reparto típico',[43,45,12]]],pie:'Aproximación a los rangos del estudio francés: menos de 2, de 2 a 4 y más de 4 mmol/l.'}},'Hay más trabajo medio que en otros deportes de resistencia. Para comparar, ve a [[07.04]].']},
{t:'Una sesión y una temporada',p:['Una sesión se escribe con repeticiones, distancia y salida. «8 × 100 cada 2 min» quiere decir que empiezas una cada dos minutos. Si tardas 1 min 40 s, descansas 20 segundos.','En la mejor pauta de los velocistas franceses, la carga más alta llegaba unas cinco semanas antes de la mejor marca, y bajaba después entre dos y cuatro semanas.[^5] Es la **puesta a punto**, que se explica en [[07.06]].']}],
debate:{probado:['Los mejores en 100 metros recorren más distancia bajo el agua y más rápido.','La mayor parte del volumen de los nadadores de élite no es muy intensa.','Los fondistas nadan más kilómetros que los velocistas.'],
discutido:[['¿Hace falta tanto volumen para nadar 50 metros?',['Hay entrenadores que defienden poco volumen y mucha velocidad para los velocistas. En la cohorte francesa, el grupo más lento de velocistas fue el que más carga acumuló, pero es un estudio de observación: no demuestra que la carga los hiciera lentos.[^5]']],['¿Respirar cada menos brazadas mejora la resistencia?',['Los ejercicios con respiración restringida son tradicionales. Ayudan a practicar la técnica sin girar la cabeza. No equivalen a entrenar en altitud y llevarlos al límite es peligroso.']]]},
practica:{t:'Una sesión de 2.000 metros',p:['Vera, inventada, nada 100 metros en 1 min 50 s a ritmo cómodo. Tiene una hora y quiere mejorar los virajes sin acabar agotada.',{tabla:{cab:['Parte','Tarea','Metros'],filas:[['Calentar','400 suaves, estilos variados','400'],['Técnica','8 × 50 con viraje a media piscina o pared','400'],['Principal','8 × 100 cada 2 min 10 s','800'],['Soltar','400 suaves','400']]}}],preguntas:[
['¿Cuánto descansa en cada 100?',['2 min 10 s menos 1 min 50 s son **20 segundos**, si mantiene su ritmo.']],
['¿Dónde trabaja el viraje?',['En los 50 de técnica, con atención total. Y en la serie principal puede fijarse una sola norma, como no respirar en la primera brazada tras la pared.','Es mejor cuidar una cosa que pensar en seis.']]]},
ejercicios:[
{p:'Haces 10 × 100 saliendo cada 2 minutos y tardas 1 min 42 s en cada uno. ¿Cuántos segundos descansas cada vez?',r:18,u:'s',tol:.1,pista:'Resta los dos tiempos.',sol:'120 − 102 = **18 segundos**.'},
{p:'En 100 metros, un nadador hace 37,5 bajo el agua. ¿Cuántos metros nada en la superficie?',r:62.5,u:'m',tol:.1,pista:'Resta del total.',sol:'100 − 37,5 = **62,5 metros**.'},
{p:'Una nadadora hace 45 kilómetros por semana en 9 sesiones iguales. ¿Cuántos kilómetros son por sesión?',r:5,u:'km',tol:.01,pista:'Divide.',sol:'45 / 9 = **5 kilómetros**.'}],
abierta:{p:'Un velocista sale muy bien, pero llega a los 15 metros más tarde que sus rivales. Propón cómo averiguar la causa y qué entrenar.',
rubrica:['Separo impulso, entrada, buceo y salida a la superficie.','Propongo medir, no solo mirar.','Doy una tarea para cada causa.','Tengo en cuenta la seguridad.'],
modelo:'Lo grabaría de lado, con una cámara fuera y otra bajo el agua, y mediría los tiempos a los 5, 10 y 15 metros. Si a los 5 metros ya va por detrás, el problema está en el impulso o en la entrada, aunque la salida parezca buena: quizá salta alto y cae plano. Trabajaría fuerza de piernas y saltos hacia delante, buscando que todo el cuerpo entre por el mismo sitio. Si a los 5 va igual y a los 10 pierde, frena bajo el agua. Miraría si sube demasiado pronto, si mantiene los brazos estirados y si la patada es amplia y lenta. Le pondría series de 15 metros con aletas y sin ellas, con descanso completo y alguien vigilando. Y si pierde entre los 10 y los 15, probaría a salir antes, porque quizá nada más rápido de lo que bucea. Cambiaría una sola cosa y repetiría la medición dos semanas después.'},
resumen:['La pared decide buena parte de las pruebas cortas.','La salida da la velocidad más alta de la carrera.','Conviene emerger antes de ir más lento que nadando.','La patada de delfín nace en el tronco.','La mayoría del volumen no es muy intensa.','Nunca se practican apneas a solas.'],
vocabulario:[['Fase subacuática','Tramo sumergido tras la salida o el viraje.'],['Voltereta','Viraje de crol y espalda sin tocar con la mano.'],['Salida cada','Intervalo entre el comienzo de una repetición y la siguiente.'],['Apnea','Aguantar sin respirar.'],['Lactato','Sustancia que se mide en sangre para estimar la intensidad.']],
test:[
['¿Cuándo conviene salir a la superficie?',['Siempre a los 15 metros exactos','Antes de ir más lento que nadando','Cuando falta el aire'],1,'Los 15 metros son un límite, no un objetivo.'],
['En el estudio de 100 libres, los finalistas mundiales…',['Buceaban más metros y más rápido','Daban más brazadas','Buceaban menos'],0,'Sumaban 37,5 metros bajo el agua.'],
['«8 × 100 cada 2 min» significa que…',['Descansas dos minutos','Tardas dos minutos en total','Empiezas una repetición cada dos minutos'],2,'El descanso es lo que sobra.'],
['¿Quién hacía más kilómetros en el grupo británico?',['Los velocistas','Los fondistas','Todos los mismos'],1,'Unos 58 frente a 43 por semana.'],
['¿Qué riesgo tiene repetir apneas?',['Perder el conocimiento','Ganar demasiada flotación','Bajar la temperatura del agua'],0,'Puede ocurrir sin aviso.'],
['¿Cuál es un error habitual tras el viraje?',['Empujar con las piernas','Estirar los brazos','Respirar en la primera brazada'],2,'Se frena justo cuando más velocidad hay.']],
fuentes:[
['Pla y otros (2021). Nado subacuático y nivel en 100 m libres','https://pmc.ncbi.nlm.nih.gov/articles/PMC8442910'],
['Gonjo y Olstad (2020). Salida y viraje en mariposa','https://pmc.ncbi.nlm.nih.gov/articles/PMC7675631'],
['Matsuura y otros (2020). Músculos en el nado ondulatorio','https://pmc.ncbi.nlm.nih.gov/articles/PMC7739797'],
['Pollock y otros (2019). Entrenamiento de nadadores británicos','https://pmc.ncbi.nlm.nih.gov/articles/PMC6683628'],
['Hellard y otros (2019). Veinte años de entrenamiento en Francia','https://pmc.ncbi.nlm.nih.gov/articles/PMC6470949']]})

ampliar('08.04',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se gana una carrera sin calles, sin líneas en el fondo y con rivales tocándote los pies?',
clave:'En aguas abiertas se nada en el mar, en lagos o en ríos. Además de nadar bien hay que **orientarse, ir a rueda, comer en marcha y manejar la temperatura**. El más rápido en piscina no siempre gana.',
objetivos:['Distinguir competición, travesía popular y reto en solitario.','Explicar qué gana quien nada detrás de otro.','Conocer los límites de temperatura y el uso del neopreno.','Preparar un baño en aguas abiertas con seguridad.'],
requiere:['08.01'],abre:['07.13'],
origen:[
'Antes de las piscinas, nadar era nadar en aguas abiertas. Las pruebas de los Juegos de **1896** se disputaron en el mar, en una bahía cercana a Atenas.[^1]',
'La gran hazaña del siglo XIX fue el **canal de la Mancha**. Matthew Webb lo cruzó en 1875, en 21 horas y 45 minutos y nadando a braza. En 1926, con 19 años, **Gertrude Ederle** fue la primera mujer en lograrlo. Lo hizo a crol y rebajó en casi dos horas el mejor tiempo de los hombres.[^2]',
'Como competición regular llegó mucho más tarde. Está en los Mundiales desde 1991 y es disciplina olímpica propia desde Pekín 2008, con los 10 kilómetros.[^1]'],
hitos:[[1875,'Webb cruza el canal de la Mancha.'],[1896,'La natación olímpica se disputa en el mar.'],[1926,'Ederle, primera mujer en cruzar el canal.'],[1991,'Las aguas abiertas entran en los Mundiales.'],[2008,'Debut olímpico de los 10 kilómetros.'],[2025,'Primer Mundial con la prueba eliminatoria de 3 kilómetros.']],
reglas:[
{t:'Distancias',p:['En los Juegos se nadan **10 kilómetros**. Los Mundiales añaden 5 kilómetros, un relevo mixto de cuatro tramos de 1.500 metros y una eliminatoria de 3 kilómetros.[^3] Esta última se nada por rondas de 1.500, 1.000 y 500 metros, con unos diez minutos entre ellas.[^4]']},
{t:'Temperatura y neopreno',p:['En competición internacional el agua debe estar entre **16 y 31 grados**. Se mide dos horas antes, a 40 centímetros de profundidad.[^3]',{tabla:{cab:['Agua','Neopreno en estas pruebas'],filas:[['Menos de 16 °C','No se compite'],['De 16 a menos de 18 °C','Obligatorio'],['18 °C o más','Prohibido, salvo decisión arbitral'],['Más de 31 °C','No se compite']],pie:'Reglas de World Aquatics de 2025. Entre 18 y 20 °C el árbitro puede exigirlo si hay peligro.'}},'El **triatlón tiene sus propios límites**. Se ven en [[07.13]]. Las travesías populares también fijan los suyos, así que hay que leer el reglamento de cada una.']},
{t:'Contacto y sanciones',p:['El contacto casual es inevitable. Estorbar, hundir o tirar de alguien, no. La primera falta se señala con **bandera amarilla** y la segunda, con **roja**, que es descalificación.[^3]']},
{t:'Comida y llegada',p:['En las pruebas largas hay plataformas desde las que el equipo ofrece bebida con una **pértiga** de hasta 5 metros. Para terminar hay que tocar la placa de meta. Se lleva un transpondedor en cada muñeca.[^3]','Quien acaba muy lejos queda fuera de tiempo: hay 15 minutos por cada 5 kilómetros desde la llegada del primero, hasta un máximo de 120.[^3]']}],
tecnica:[
{t:'Mirar sin hundirse',p:['Cada pocas brazadas hay que **levantar los ojos** para buscar la boya. Se asoman solo las gafas, como un cocodrilo, y la respiración llega después, de lado. Si levantas toda la cabeza, bajan las piernas.','Busca también una referencia grande en tierra, alineada con la boya: un edificio o un monte. Se ve mejor desde el agua.']},
{t:'Adaptar el crol',p:['Conviene respirar por los dos lados, para evitar las olas y el sol. Con oleaje ayuda un recobro más alto y una brazada algo más frecuente. En las boyas se acorta el giro y se nada pegado, sin pararse.']}],
tactica:[
{t:'Ir a rueda',p:['Nadar detrás de otra persona ahorra mucho. En un experimento, situarse entre 0 y 50 centímetros detrás de los pies redujo la resistencia alrededor de un **20 %**. Al lado, el beneficio fue del 6 al 7 %.[^5]','Tiene pegas. Si quien va delante se desvía, tú también. Por eso hay que mirar igualmente de vez en cuando.']},
{t:'Colocarse y rematar',p:['Las boyas estrechan el grupo. Quien llega delante gira limpio y quien llega atrás frena y luego gasta para volver. Los 10 kilómetros suelen decidirse al final, con un cambio de ritmo.','El Europeo de 2026, en el Sena, es un ejemplo. Florian Wellbrock lideró buena parte de la carrera, perdió contacto cuando David Betlehem saltó a la cabeza y lo superó en los últimos 500 metros. Ganó por **2,2 segundos** tras casi dos horas.[^6]']},
{t:'Comer antes de necesitarlo',p:['Una prueba de dos horas a ritmo alto se nota en las reservas. Se toma energía en las plataformas y a veces se lleva un gel en el bañador. Las cantidades se tratan en [[13.07]].']}],
competiciones:[
{n:'Juegos Olímpicos',q:'10 kilómetros, una prueba por sexo. En París 2024 se nadaron en el Sena.',c:'Cada cuatro años'},
{n:'Campeonatos del Mundo',q:'5 y 10 kilómetros, eliminatoria de 3 y relevo mixto.',c:'Cada dos años'},
{n:'Campeonatos de Europa',q:'En 2026 se disputaron en París, también en el Sena.[^6]',c:'Cada dos años'},
{n:'Copa del Mundo',q:'Circuito internacional con varias sedes.',c:'Cada temporada'},
{n:'Travesías populares',q:'De unos cientos de metros a muchos kilómetros, abiertas a aficionados.',c:'Sobre todo en verano'}],
cifras:[
{n:'Distancia olímpica',v:'10 km',d:'Unas dos horas para los mejores.',f:3},
{n:'Agua permitida',v:'16 a 31 °C',d:'En competición de World Aquatics.',f:3},
{n:'Ahorro a rueda',v:'≈ 20 %',d:'Menos resistencia justo detrás de los pies.',f:5},
{n:'Canal de la Mancha',v:'34 km',d:'En línea recta. Las corrientes obligan a nadar más.',f:2},
{n:'Edad mínima',v:'14 años',d:'En pruebas de World Aquatics.',f:3}],
vigentes:[
{n:'Campeona olímpica de 10 km',v:'Sharon van Rouwendaal',d:'Países Bajos. París, 2024.',f:7,revisada:'2026-12-31'},
{n:'Campeón olímpico de 10 km',v:'Kristóf Rasovszky',d:'Hungría. París, 2024.',f:7,revisada:'2026-12-31'},
{n:'Campeona del mundo de 10 km',v:'Moesha Johnson',d:'Australia. Singapur, 2025. Ganó también los 5 km.',f:8,revisada:'2026-12-31'},
{n:'Campeón del mundo de 10 km',v:'Florian Wellbrock',d:'Alemania. Singapur, 2025. Ganó también 5 km, 3 km y el relevo mixto.',f:8,revisada:'2026-12-31'}],
practica:{t:'La primera travesía',p:['Iker, inventado, nada 1.500 metros en piscina en 30 minutos. Se apunta a una travesía de la misma distancia. En el agua zigzaguea y su reloj marca 1.650 metros.',{nota:'Nunca nades solo en aguas abiertas. Usa un gorro de color vivo y una boya de seguridad, elige una zona vigilada, mira el parte del mar y entra poco a poco. El agua fría puede cortar la respiración al entrar. Si pasa, flota boca arriba hasta recuperarla. Si tiritas o te sientes torpe, sal.'}],preguntas:[
['Al mismo ritmo, ¿cuánto tarda?',['Va a 2 minutos cada 100 metros. 16,5 × 2 = **33 minutos**. Los tres de más vienen del zigzag, no de la forma física.']],
['¿Qué entrenaría?',['La orientación: en piscina, levantar los ojos cada seis u ocho brazadas sin perder la postura.','También salidas en grupo y nado a rueda con compañeros. En el mar, con gente, puede practicar buscando una referencia fija en tierra.']]]},
ejercicios:[
{p:'El primero termina 10 kilómetros en 1 h 55 min. Con 15 minutos de margen por cada 5 kilómetros, ¿cuántos minutos en total tiene el resto para llegar?',r:145,u:'min',tol:.1,pista:'Suma 30 minutos al tiempo del ganador.',sol:'115 + 30 = **145 minutos**, es decir, 2 h 25 min.'},
{p:'Wellbrock nadó 10 kilómetros en 1 h 55 min 18 s. ¿Cuántos segundos son por cada 100 metros?',r:69.2,u:'s',tol:.2,pista:'Son 6.918 segundos y cien tramos.',sol:'6.918 / 100 = **69,2 segundos**.'},
{p:'Una travesía mide 2.000 metros y nadas 2.160. ¿Qué porcentaje has nadado de más?',r:8,u:'%',tol:.1,pista:'Divide los metros de más entre 2.000.',sol:'160 / 2.000 = **8 %**.'}],
abierta:{p:'Una amiga nada muy bien en piscina y quiere cruzar una bahía de 2 kilómetros el sábado, sola y al amanecer. ¿Qué le dirías?',
rubrica:['Le digo con claridad que no vaya sola.','Hablo de temperatura, corrientes y tráfico de barcos.','Propongo una alternativa concreta.','Reconozco lo que ya sabe hacer.'],
modelo:'Le diría que tiene nivel para nadar la distancia, pero que ese no es el riesgo principal. Sola no debe ir: un calambre o una corriente se resuelven con ayuda y se complican sin ella. Al amanecer, además, se la ve peor y puede haber barcos. Le propondría empezar dentro de una zona balizada, con otra persona a su nivel o con alguien en kayak, una boya de seguridad y un gorro de color vivo. Antes preguntaría a los socorristas o al club local por las corrientes y miraría la temperatura del agua, porque nadar a 16 grados no se parece a hacerlo a 26. También haría dos o tres baños cortos, para practicar la orientación y acostumbrarse. Si sale bien, puede cruzar la bahía en una travesía organizada, con embarcaciones de apoyo. No se trata de quitarle el plan, sino de hacerlo con margen.'},
resumen:['La distancia olímpica es de 10 kilómetros.','Se compite con el agua entre 16 y 31 grados.','Ir a rueda ahorra alrededor de un 20 % de resistencia.','Mirar bien evita nadar metros de más.','El neopreno tiene normas distintas en natación y triatlón.','No se nada solo en aguas abiertas.'],
vocabulario:[['Travesía','Prueba o recorrido a nado en un medio natural.'],['Boya','Marca flotante que señala el recorrido o hace visible al nadador.'],['Ir a rueda','Nadar en la estela de otra persona para gastar menos.'],['Pértiga','Vara con la que se ofrece bebida desde una plataforma.'],['Neopreno','Traje que abriga y ayuda a flotar.'],['Transpondedor','Aparato que registra los tiempos de paso.']],
test:[
['¿Qué distancia se nada en los Juegos?',['5 kilómetros','10 kilómetros','25 kilómetros'],1,'Es prueba olímpica desde 2008.'],
['¿Dónde se ahorra más al ir a rueda?',['Justo detrás de los pies','A dos metros por un lado','Delante del grupo'],0,'La resistencia baja alrededor de un 20 %.'],
['Con el agua a 17 °C en una prueba de World Aquatics, el neopreno…',['Está prohibido','Es decisión de cada uno','Es obligatorio'],2,'Lo es por debajo de 18 grados.'],
['¿Qué significa la bandera roja?',['Descalificación','Última vuelta','Primera advertencia'],0,'Llega tras una amarilla.'],
['¿Cómo se busca la boya sin perder la postura?',['Nadando a espalda','Asomando solo los ojos','Parándose cada 50 metros'],1,'Se respira después, de lado.'],
['¿Quién fue la primera mujer en cruzar a nado el canal de la Mancha?',['Moesha Johnson','Katie Ledecky','Gertrude Ederle'],2,'Lo hizo en 1926.']],
fuentes:[
['Wikipedia. Natación en aguas abiertas','https://en.wikipedia.org/wiki/Open_water_swimming'],
['Wikipedia. Maratón de natación','https://en.wikipedia.org/wiki/Marathon_swimming'],
['World Aquatics. Reglamento de aguas abiertas 2025','https://cdn.rfen.es/sectionFiles/1743674623_5843.pdf'],
['World Aquatics (2025). La eliminatoria de 3 km debuta en Singapur','https://www.worldaquatics.com/news/4316292/3km-knockout-sprints-to-make-world-aquatics-championship-debut-in-singapore'],
['Chatard y Wilson (2003). Distancia al nadar a rueda','https://pubmed.ncbi.nlm.nih.gov/12840639/'],
['European Aquatics (2026). Los 10 km del Europeo de París','https://europeanaquatics.org/paris-2026-wellbrock-and-taddeucci-take-10km-titles-as-open-water-swimming-programme-begins-with-a-bang/'],
['World Aquatics (2024). Resumen de los 10 km de París','https://www.worldaquatics.com/news/4079772/marathon-swimming-review-rouwendaal-and-rasovszky-clinch-golds-over-training-partners'],
['World Aquatics (2025). Resumen del Mundial de Singapur','https://www.worldaquatics.com/news/4332929/final-wrap']]})

ampliar('08.05',{
tipo:'deporte',minutos:40,
pregunta:'¿Cómo se puntúa una coreografía que ocurre a medias bajo el agua?',
clave:'La natación artística combina **resistencia, apnea, acrobacia y danza**. Con las reglas renovadas en 2022, cada equipo declara antes los elementos que va a hacer y su dificultad. Si falla uno, ese elemento cae a un valor mínimo. Eso ha cambiado las estrategias y los resultados.',
objetivos:['Contar su paso de ballet acuático a deporte olímpico.','Distinguir rutina técnica, libre y acrobática.','Explicar la dificultad declarada y la marca base.','Reconocer remadas, verticales y elevaciones.'],
requiere:['08.01'],abre:['16.04'],
origen:[
'Nació cerca del espectáculo. La australiana **Annette Kellerman** hizo popular el ballet acuático en Nueva York en 1917. En los años siguientes, **Katherine Curtis** formó uno de los primeros clubes, en la Universidad de Chicago.[^1]',
'Se mostró en los Juegos de 1952 y fue deporte olímpico oficial en **1984**. Empezó con solo y dúo. En 1996 los sustituyó el equipo, y el dúo volvió en 2000.[^1]',
'En 2017 la federación cambió el nombre de *natación sincronizada* por **natación artística**. Los hombres, que ya competían en dúos mixtos en los Mundiales desde 2015, pudieron formar parte de los equipos olímpicos en París 2024.[^1] En aquella edición ningún país seleccionó a ninguno.[^2]'],
hitos:[[1917,'Kellerman populariza el ballet acuático.'],[1952,'Exhibición en los Juegos de Helsinki.'],[1984,'Deporte olímpico oficial.'],[2015,'Primeros dúos mixtos en un Mundial.'],[2017,'Pasa a llamarse natación artística.'],[2024,'Los equipos olímpicos admiten hasta dos hombres.']],
reglas:[
{t:'Pruebas y rutinas',p:['Hay solo, dúo, dúo mixto y equipo de **ocho**. En los Juegos se compite en dúo femenino y equipo.',{tabla:{cab:['Rutina','Qué pide'],filas:[['Técnica','Elementos obligatorios'],['Libre','Más libertad para crear'],['Acrobática','Elevaciones y saltos en equipo']]}},'Suelen durar entre dos y tres minutos.[^1]']},
{t:'La hoja del entrenador',p:['Antes de competir se entrega una lista con cada elemento, su orden y su **dificultad declarada**. Los jueces puntúan la **ejecución** y la **impresión artística**, con un peso parecido.','Un grupo aparte, los controladores técnicos, comprueba que se haya hecho lo prometido. Puede revisar el vídeo. Si falta algo, hay un error o es más fácil de lo anunciado, el elemento recibe la **marca base** y pierde buena parte de su valor.[^3]']},
{t:'En el agua',p:['No se puede tocar el fondo para apoyarse en una elevación. Se compite con pinza en la nariz, bañador decorado y el pelo recogido con gelatina. **No se permiten gafas** en competición. La música suena también bajo el agua, por altavoces.[^1]']}],
tecnica:[
{t:'Sostenerse',p:['La **remada** de manos dibuja ochos cortos que empujan agua hacia abajo sin parar. Permite estar en vertical, con las piernas fuera. Cuanto más peso sale del agua, más hay que empujar, porque el agua deja de sostenerlo. La base física está en [[08.13]].','La **patada de batidora** mueve las piernas en círculos alternos. Libera los brazos y mantiene el pecho alto. También la usan los porteros de waterpolo.']},
{t:'Elevaciones',p:['El equipo se coloca bajo el agua en capas. Unas nadadoras empujan a otra, que sirve de base, y esta lanza a la voladora. Sin suelo, el impulso solo puede salir de las piernas y de estar todas a la vez.']}],
tactica:[
{t:'Arriesgar o asegurar',p:['El sistema premia la dificultad, pero solo si sale. Una rutina ambiciosa con dos marcas base puede quedar por detrás de otra más sencilla y limpia. Los equipos preparan versiones con distinta dificultad y eligen según el estado de forma y los rivales.']},
{t:'Repartir el aire',p:['La coreografía decide cuándo se respira. Poner los elementos más caros al principio evita hacerlos sin aire, pero un final flojo se recuerda. También importa **desplazarse**: el jurado ve si el equipo usa toda la piscina.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Dúo y equipo. Los Ángeles 2028 mantiene los equipos de ocho con hasta dos hombres.[^4]',c:'Cada cuatro años'},
{n:'Campeonatos del Mundo',q:'Once pruebas en 2025, con solos masculinos y dúos mixtos.',c:'Cada dos años'},
{n:'Campeonatos de Europa',q:'Con las demás disciplinas acuáticas.',c:'Según el calendario europeo'},
{n:'Copa del Mundo',q:'Varias paradas y una final.',c:'Cada temporada'}],
cifras:[
{n:'Nadadores por equipo',v:'8',d:'Hasta dos pueden ser hombres en los Juegos.',f:4},
{n:'Duración de una rutina',v:'2 a 3 min',d:'Depende de la prueba.',f:1},
{n:'Valor de la marca base',v:'≈ × 0,5',d:'En la mayoría de elementos se reduce la nota a la mitad.',f:3},
{n:'Pruebas en el Mundial de 2025',v:'11',d:'Entre solos, dúos y equipos.',f:5}],
vigentes:[
{n:'Campeonas olímpicas de dúo',v:'Wang Liuyi y Wang Qianyi',d:'China. París, 2024.',f:2,revisada:'2026-12-31'},
{n:'Campeón olímpico por equipos',v:'China',d:'París, 2024. Plata para Estados Unidos y bronce para España.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo de solo libre',v:'Iris Tió',d:'España. Singapur, 2025.',f:5,revisada:'2026-12-31'},
{n:'Campeonas del mundo de dúo libre',v:'Lilou Lluís e Iris Tió',d:'España. Singapur, 2025.',f:5,revisada:'2026-12-31'},
{n:'Campeones del mundo de dúo mixto libre',v:'Dennis González e Iris Tió',d:'España. Singapur, 2025.',f:5,revisada:'2026-12-31'}],
practica:{t:'¿Declarar más o declarar menos?',p:['Un equipo inventado puede elegir entre dos elementos. Suponemos una cuenta simplificada: dificultad por nota de ejecución. Si se falla, el resultado se reduce a la mitad.',{tabla:{cab:['Elemento','Dificultad','Ejecución','Sale'],filas:[['A','3,0','8','6 de cada 10'],['B','2,4','8','9 de cada 10']]}},'Es un ejemplo para pensar. El cálculo real tiene más factores.'],preguntas:[
['¿Cuántos puntos da cada uno de media?',['A: sale 24 y falla 12. De media, 0,6 × 24 + 0,4 × 12 = **19,2**. B: sale 19,2 y falla 9,6. De media, 0,9 × 19,2 + 0,1 × 9,6 = **18,24**.']],
['¿Elegirías siempre A?',['De media da algo más, pero varía mucho. Si vas primero, B protege la ventaja. Si necesitas remontar, A tiene sentido.','También cuenta entrenar A hasta que salga ocho de cada diez veces.']]]},
ejercicios:[
{p:'Un elemento vale 20 puntos si sale y la mitad si recibe marca base. ¿Cuántos se pierden con el fallo?',r:10,u:'puntos',tol:.01,pista:'Resta la mitad.',sol:'20 − 10 = **10 puntos**.'},
{p:'Una rutina dura 2 min 45 s y se pasan 99 segundos con la cara bajo el agua. ¿Qué porcentaje es?',r:60,u:'%',tol:.2,pista:'2 min 45 s son 165 segundos.',sol:'99 / 165 = **60 %**.'}],
abierta:{p:'¿El sistema nuevo hace la natación artística más justa? Razona con sus ventajas y sus problemas.',
rubrica:['Explico qué cambia respecto a un juicio global.','Doy una ventaja concreta.','Doy un problema concreto.','Reconozco que sigue habiendo juicio humano.'],
modelo:'Creo que la hace más comprensible. Antes, buena parte de la nota dependía de una impresión global, y a los países con prestigio podía costarles menos conseguirla. Ahora cada elemento tiene un valor conocido y un grupo distinto comprueba si se ha hecho. Cualquiera puede mirar la hoja y entender por qué un equipo ha caído. El problema es la dureza del castigo. Un pequeño error, como un giro algo corto, puede quitar tanto como un fallo enorme, y las clasificaciones dan saltos difíciles de explicar al público. Además, puede animar a coreografías pensadas para sumar elementos y menos para emocionar. Y no desaparece el juicio humano: la ejecución y la impresión artística las valoran personas. Yo mantendría la lista declarada, con descuentos graduales según el tamaño del error.'},
resumen:['Es olímpica desde 1984.','Cambió de nombre en 2017.','El equipo es de ocho y admite hasta dos hombres en los Juegos.','La dificultad se declara antes de competir.','Un fallo deja el elemento en la marca base.','Remada y patada de batidora sostienen el cuerpo.'],
vocabulario:[['Remada','Movimiento corto de las manos que sostiene el cuerpo.'],['Patada de batidora','Círculos alternos de las piernas para flotar alto.'],['Dificultad declarada','Valor de los elementos que se anuncian antes.'],['Marca base','Valor mínimo que recibe un elemento fallado.'],['Voladora','Nadadora a la que el equipo lanza o eleva.']],
test:[
['¿Qué ocurre si no se hace un elemento declarado?',['Se repite la rutina','Recibe la marca base','No pasa nada si gusta al público'],1,'Pierde buena parte de su valor.'],
['¿Desde cuándo es deporte olímpico oficial?',['Desde 1984','Desde 1952','Desde 2000'],0,'En 1952 fue solo una exhibición.'],
['¿Qué está prohibido en competición?',['La pinza de nariz','El maquillaje','Las gafas'],2,'La pinza, en cambio, es habitual.'],
['¿Cuántos hombres puede haber en un equipo olímpico?',['Ninguno','Hasta dos','Al menos cuatro'],1,'Se permite desde París 2024.'],
['¿Quién comprueba que se haga lo anunciado?',['Los controladores técnicos','Los entrenadores rivales','El público'],0,'Pueden revisar el vídeo.'],
['¿Para qué sirve la patada de batidora?',['Para bucear más hondo','Para avanzar en crol','Para mantener el cuerpo alto con las manos libres'],2,'Las piernas giran en círculos alternos.']],
fuentes:[
['Wikipedia. Natación artística','https://en.wikipedia.org/wiki/Synchronized_swimming'],
['Wikipedia. Natación artística en París 2024','https://en.wikipedia.org/wiki/Artistic_swimming_at_the_2024_Summer_Olympics'],
['COI. El nuevo sistema de jueces','https://olympics.com/en/news/paris-2024-olympic-games-new-artistic-swimming-judging-system'],
['LA28. Natación artística','https://la28.org/en/games-plan/olympics/artistic-swimming.html'],
['Wikipedia. Natación artística en el Mundial de 2025','https://en.wikipedia.org/wiki/Artistic_swimming_at_the_2025_World_Aquatics_Championships']]})

ampliar('08.06',{
tipo:'deporte',minutos:40,
pregunta:'¿Por qué un salto sencillo y perfecto puede perder contra otro difícil con fallos?',
clave:'En los saltos, los jueces puntúan la ejecución de 0 a 10 y esa suma se **multiplica por la dificultad**. Todo ocurre en menos de dos segundos y acaba en un detalle muy visible: cuánta agua salpica.',
objetivos:['Descifrar el código de un salto.','Calcular su puntuación.','Distinguir trampolín, plataforma, sincronizados y gran altura.','Entender los riesgos de la entrada en el agua.'],
requiere:[],abre:['16.04'],
origen:[
'Los saltos de competición nacieron en **Inglaterra** en la década de 1880, ligados a las salidas de las carreras de natación. La primera asociación propia se fundó en 1901.[^1]',
'Entraron en los Juegos en 1904. Las mujeres compiten desde 1912. En 1928 se unieron en una sola prueba los saltos sencillos y los de fantasía de plataforma.[^1]',
'Los **sincronizados** llegaron en Sídney 2000 y duplicaron el programa, de cuatro a ocho pruebas.[^2] Los saltos de gran altura se estrenaron en un Mundial en Barcelona 2013.[^3]'],
hitos:[[1904,'Primeros saltos olímpicos.'],[1912,'Primera prueba olímpica femenina.'],[2000,'Debutan los sincronizados.'],[2013,'La gran altura entra en el Mundial.'],[2024,'China gana las ocho pruebas de París.']],
reglas:[
{t:'Alturas',p:['El **trampolín** es una tabla flexible, a 1 o 3 metros. La **plataforma** es rígida. En Juegos y Mundiales se usa la de **10 metros**.[^1] El programa olímpico incluye trampolín de 3 y plataforma de 10, individuales y sincronizados.']},
{t:'El código de un salto',p:['Cada salto tiene un número y una letra. La primera cifra indica el grupo:',{tabla:{cab:['Cifra','Grupo'],filas:[['1','Hacia delante'],['2','Hacia atrás'],['3','Inverso'],['4','Hacia dentro'],['5','Con tirabuzón'],['6','En equilibrio de manos']]}},'La letra es la posición: **A** estirado, **B** carpado, **C** agrupado y **D** libre. El 203C es un salto atrás con una vuelta y media, agrupado.[^1] La tercera cifra cuenta medias vueltas: 3 medias son una y media.']},
{t:'La nota',p:['Con siete jueces se quitan las dos notas más altas y las dos más bajas. Se suman las **tres centrales** y se multiplica por el grado de dificultad.[^1]','En sincronizados hay hasta **once jueces**. Unos miran la ejecución de cada saltador y otros, la sincronía, que pesa más.[^1]']}],
tecnica:[
{t:'Despegar',p:['En trampolín hay que esperar a la tabla. Se pisa, baja, y al subir devuelve la energía. Quien salta antes de tiempo la pierde. En plataforma el impulso sale solo de las piernas, o de los brazos si se empieza en equilibrio.']},
{t:'Girar y abrir',p:['Agruparse acelera el giro; estirarse lo frena. Pasa lo mismo que con un patinador que cierra los brazos. El saltador busca el agua con la vista entre vuelta y vuelta y **abre** para entrar recto.','Desde 10 metros se llega al agua a unos **55 kilómetros por hora**.[^1]']},
{t:'Entrar sin salpicar',p:['Los brazos van estirados, con las manos planas y juntas. Las palmas abren un hueco y el cuerpo pasa por él. Al sumergirse, el saltador separa los brazos y tira del agua hacia abajo con él. Bien hecho, suena como un papel al rasgarse.']}],
tactica:[
{t:'Elegir la lista',p:['Cada deportista prepara una serie con saltos de grupos distintos. Subir la dificultad da más margen, pero un fallo en un salto caro hunde el total. Muchos dejan para el final uno en el que confían.']},
{t:'Manejar la espera',p:['Entre salto y salto pasan muchos minutos. Se mantiene el calor con toallas, agua caliente y ejercicios en seco. Mirar o no el marcador es una decisión personal: hay quien prefiere no saber qué necesita.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Ocho pruebas: trampolín de 3 y plataforma de 10, individuales y sincronizados.[^2]',c:'Cada cuatro años'},
{n:'Campeonatos del Mundo',q:'Añaden trampolín de 1 metro, pruebas mixtas y por equipos.[^4]',c:'Cada dos años'},
{n:'Copa del Mundo',q:'Circuito de World Aquatics.',c:'Cada temporada'},
{n:'Gran altura',q:'27 metros para hombres y 20 para mujeres en los Mundiales.[^3]',c:'Mundiales y circuitos propios'}],
cifras:[
{n:'Plataforma olímpica',v:'10 m',d:'Unos tres pisos de altura.',f:1},
{n:'Velocidad al entrar desde 10 m',v:'≈ 55 km/h',d:'Caer plano desde ahí es peligroso.',f:1},
{n:'Profundidad recomendada',v:'5 m',d:'Bajo una plataforma de 10 metros.',f:1},
{n:'Gran altura, hombres',v:'27 m',d:'Se entra normalmente de pie.',f:3},
{n:'Oros olímpicos de China',v:'55',d:'Hasta París 2024.',f:2}],
vigentes:[
{n:'Trampolín de 3 m, hombres',v:'Osmar Olvera',d:'México. Campeón del mundo en Singapur, 2025, con 529,55 puntos.',f:4,revisada:'2026-12-31'},
{n:'Trampolín de 3 m, mujeres',v:'Chen Yiwen',d:'China. Campeona olímpica en 2024 y mundial en 2025.',f:4,revisada:'2026-12-31'},
{n:'Plataforma de 10 m, hombres',v:'Cassiel Rousseau',d:'Australia. Campeón del mundo en 2025, con 534,89 puntos.',f:4,revisada:'2026-12-31'},
{n:'Plataforma de 10 m, mujeres',v:'Chen Yuxi',d:'China. Campeona del mundo en 2025, con 430,50 puntos.',f:4,revisada:'2026-12-31'},
{n:'Campeones olímpicos de plataforma',v:'Cao Yuan y Quan Hongchan',d:'China. París, 2024.',f:5,revisada:'2026-12-31'}],
practica:{t:'Dos saltos, una medalla',p:['Queda un salto. Los siete jueces puntúan así a dos saltadoras inventadas.',{tabla:{cab:['Saltadora','Notas','Dificultad'],filas:[['Mar','9 · 9 · 8,5 · 9 · 8,5 · 9 · 9,5','2,8'],['Lúa','7,5 · 7 · 7,5 · 8 · 7 · 7,5 · 7,5','3,4']]}},{nota:'No te tires de cabeza donde no conozcas la profundidad. Ríos, calas y piscinas poco hondas causan lesiones de cuello muy graves. Entra primero de pie, comprueba el fondo y aprende los saltos con un entrenador.'}],preguntas:[
['¿Qué nota obtiene cada una?',['Mar: se quitan dos altas y dos bajas y quedan 9, 9 y 9. 27 × 2,8 = **75,6**.','Lúa: quedan 7,5, 7,5 y 7,5. 22,5 × 3,4 = **76,5**.']],
['¿Qué enseña el resultado?',['Lúa gana con peor ejecución. La dificultad es un multiplicador, no un premio fijo.','Si Lúa hubiera fallado hasta 7 en las notas centrales, tendría 71,4 y ganaría Mar. El riesgo es real.']]]},
ejercicios:[
{p:'Las tres notas centrales son 8, 8,5 y 8, y la dificultad es 3,0. ¿Qué puntuación sale?',r:73.5,u:'puntos',tol:.01,pista:'Suma y multiplica.',sol:'24,5 × 3 = **73,5 puntos**.'},
{p:'¿Qué suma de notas centrales necesitas para lograr 90 puntos con dificultad 3,6?',r:25,u:'puntos',tol:.01,pista:'Divide.',sol:'90 / 3,6 = **25**. Por ejemplo, 8, 8,5 y 8,5.'},
{p:'En el código 107B, el 7 son medias vueltas. ¿Cuántas vueltas completas son?',r:3.5,u:'vueltas',tol:.01,pista:'Divide entre dos.',sol:'7 / 2 = **3,5 vueltas**, hacia delante y carpado.'}],
abierta:{p:'Explica a una persona que ve saltos por primera vez en qué fijarse durante los dos segundos.',
rubrica:['Separo despegue, vuelo y entrada.','Explico la dificultad como multiplicador.','Doy una pista visual para cada fase.','Aviso de lo que no se ve a simple vista.'],
modelo:'Mira tres momentos. Primero, el despegue: si sale alto y cerca de la tabla, tendrá tiempo para todo lo demás. Un salto bajo obliga a correr. Después, el vuelo: fíjate en si las piernas van juntas, las puntas estiradas y el cuerpo cerrado de verdad. Los mejores parecen acabar las vueltas antes de tiempo y les sobra un instante para estirarse. Por último, la entrada: debe ser vertical y con poca salpicadura. Si las piernas pasan de largo o se quedan cortas, los jueces lo ven enseguida. Lo que no se aprecia a simple vista es la dificultad. Un salto puede parecer más feo y ganar, porque la nota se multiplica por un número más alto. Por eso conviene mirar el código o la cifra que sale en pantalla antes del salto. Con un par de rondas empezarás a adivinar las notas.'},
resumen:['La nota es ejecución por dificultad.','Con siete jueces cuentan las tres notas centrales.','La primera cifra del código indica el grupo.','Agruparse acelera el giro.','Desde 10 metros se entra a unos 55 km/h.','Nunca hay que tirarse de cabeza en aguas desconocidas.'],
vocabulario:[['Trampolín','Tabla flexible a 1 o 3 metros.'],['Plataforma','Base rígida; la olímpica está a 10 metros.'],['Carpado','Cuerpo doblado por la cadera con las piernas rectas.'],['Agrupado','Cuerpo recogido con las rodillas al pecho.'],['Tirabuzón','Giro sobre el eje largo del cuerpo.'],['Grado de dificultad','Número por el que se multiplica la nota.']],
test:[
['¿Cómo se calcula la nota de un salto?',['Dificultad más ejecución','Notas centrales por dificultad','Media de todas las notas'],1,'La dificultad multiplica.'],
['En el 203C, ¿qué indica la C?',['Agrupado','Carpado','Estirado'],0,'La A es estirado y la B, carpado.'],
['¿Cuántas notas cuentan con siete jueces?',['Siete','Cinco','Tres'],2,'Se quitan las dos más altas y las dos más bajas.'],
['¿Qué hace un saltador para girar más rápido?',['Estirarse','Agruparse','Abrir los brazos'],1,'Acerca la masa al eje de giro.'],
['¿Desde cuándo hay sincronizados en los Juegos?',['Desde 2000','Desde 1904','Desde 2012'],0,'Debutaron en Sídney.'],
['¿Desde qué altura saltan los hombres en la gran altura del Mundial?',['10 metros','20 metros','27 metros'],2,'Las mujeres lo hacen desde 20.']],
fuentes:[
['Wikipedia. Saltos','https://en.wikipedia.org/wiki/Diving_(sport)'],
['Wikipedia. Saltos en los Juegos Olímpicos','https://en.wikipedia.org/wiki/Diving_at_the_Summer_Olympics'],
['Wikipedia. Saltos de gran altura','https://en.wikipedia.org/wiki/High_diving'],
['Wikipedia. Saltos en el Mundial de 2025','https://en.wikipedia.org/wiki/Diving_at_the_2025_World_Aquatics_Championships'],
['Wikipedia. Saltos en París 2024','https://en.wikipedia.org/wiki/Diving_at_the_2024_Summer_Olympics']]})

ampliar('08.07',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se compite de forma justa con barcos distintos, viento cambiante y sin pista marcada?',
clave:'La vela resuelve la justicia de tres maneras: **barcos iguales**, **muchas pruebas sumadas** y **reglas de paso** que dicen quién debe apartarse. Gana quien lee mejor el viento y comete menos errores a lo largo de varios días.',
objetivos:['Distinguir regata de flota, de duelo y por equipos.','Entender la puntuación por puestos.','Conocer las cuatro reglas básicas de paso.','Situar las clases olímpicas y la Copa América.'],
requiere:['08.13'],abre:['08.08','08.12'],
origen:[
'Navegar a vela es muy antiguo. Hacerlo por deporte es más reciente: las regatas organizadas se extendieron a partir del siglo XVIII.[^1]',
'La **Copa América** nació en 1851, cuando la goleta *America* ganó una regata alrededor de la isla de Wight. El trofeo tomó el nombre del barco, no del continente. El Club de Yates de Nueva York lo conservó **132 años**, hasta que un equipo australiano se lo quitó en 1983.[^2]',
'La vela figuraba en los Juegos de 1896, pero el mal tiempo obligó a cancelarla. Desde 1900 ha faltado solo en 1904. La primera prueba exclusiva para mujeres llegó en 1988.[^3] La federación internacional se fundó con otro nombre y hoy es **World Sailing**.[^1]'],
hitos:[[1851,'Primera Copa América.'],[1900,'Primeras regatas olímpicas disputadas.'],[1983,'Australia corta la racha de Nueva York.'],[1988,'Primera prueba olímpica solo para mujeres.'],[2024,'El kite entra en los Juegos.'],[2028,'Diez pruebas en Los Ángeles, repartidas en dos sedes.']],
reglas:[
{t:'Tres formas de competir',p:[{lista:['**Flota:** muchos barcos a la vez. Es la forma olímpica más habitual.','**Duelo** o *match race*: dos barcos. No importa el tiempo, solo ganar al otro. Así se decide la Copa América.','**Equipos:** normalmente tres barcos contra tres, y se suman los puestos.']}]},
{t:'Puntuar por puestos',p:['En flota, el primero suma 1 punto, el segundo 2, y así. **Gana quien menos suma**.[^1] Suele poder descartarse el peor resultado cuando se han corrido suficientes pruebas.','Las finales olímpicas cambian según la clase y la edición. En algunas, la clasificación previa solo da ventaja para una final a pocas pruebas. Conviene leer las instrucciones de cada regata.']},
{t:'Quién se aparta',p:['Hay cuatro reglas básicas.[^4]',{pasos:[['Distinta amura','El barco que recibe el viento por la izquierda (babor) se aparta del que lo recibe por la derecha (estribor).'],['Misma amura, uno al lado del otro','El que está más cerca del viento se aparta.'],['Misma amura, uno detrás','El de detrás se aparta.'],['Virando','Quien está virando se aparta de los demás.']]},'Aun con derecho a pasar, hay que evitar el choque. Quien comete una falta suele repararla con uno o dos **giros completos**. Si no lo hace, puede haber protesta y descalificación.[^4]']},
{t:'La salida',p:['Se sale en movimiento, cruzando una línea imaginaria entre un barco y una boya. Hay una cuenta atrás de **cinco minutos**, con señales a los cinco, cuatro y un minuto.[^5] Quien cruza antes de tiempo debe volver.']}],
tecnica:[
{t:'Equilibrar el barco',p:['El viento empuja la vela y tiende a volcar el barco. La tripulación saca el cuerpo por la borda para compensar. En los barcos pequeños eso es un trabajo físico enorme. Muchos llevan **trapecio**, un cable que permite colgarse.']},
{t:'Ajustar la vela',p:['Una vela se trabaja como un ala. Si está demasiado suelta, tiembla y no empuja. Si está demasiado cerrada, el aire se desprende y el barco se frena. La norma sencilla es soltar hasta que tiemble y cazar hasta que deje de hacerlo.']},
{t:'Maniobras',p:['**Virar** es cambiar de lado pasando la proa por el viento. **Trasluchar** es hacerlo por la popa. La segunda es más delicada: la vela cruza de golpe y la botavara puede golpear una cabeza.']}],
tactica:[
{t:'Regularidad',p:['Como se suman puestos, un sexto cada día vale más que dos victorias y dos naufragios. La primera parte de una regata suele premiar la prudencia. Solo al final compensa vigilar a un rival concreto.']},
{t:'Salir limpio',p:['Quien sale en primera fila navega con viento sin remolinos. Quien queda detrás recibe el aire revuelto por las velas ajenas y debe buscar un hueco. El resto de la táctica está en [[08.08]].']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Diez pruebas y 330 regatistas en 2028, mitad hombres y mitad mujeres.[^6]',c:'Cada cuatro años'},
{n:'Mundiales por clases',q:'Cada tipo de barco tiene el suyo. A veces se reúnen todos.',c:'Cada año'},
{n:'Copa América',q:'Duelo entre un defensor y el mejor aspirante.[^2]',c:'Sin periodicidad fija'},
{n:'Vendée Globe',q:'Vuelta al mundo en solitario.',c:'Cada cuatro años'},
{n:'The Ocean Race',q:'Vuelta al mundo por etapas con tripulación.',c:'Cada varios años'}],
cifras:[
{n:'Pruebas olímpicas en 2028',v:'10',d:'Cuatro de tabla y seis de barco.',f:6},
{n:'Regatistas en 2028',v:'330',d:'La mitad, mujeres.',f:6},
{n:'Racha del club de Nueva York',v:'132 años',d:'En la Copa América.',f:2},
{n:'Cuenta atrás de la salida',v:'5 min',d:'Procedimiento habitual.',f:5},
{n:'Oros olímpicos de España',v:'14',d:'Hasta París 2024.',f:3}],
vigentes:[
{n:'Copa América',v:'Emirates Team New Zealand',d:'Ganó 7 a 2 a INEOS Britannia en Barcelona, en 2024. La siguiente será en Nápoles, en 2027.',f:2,revisada:'2026-12-31'},
{n:'Campeones olímpicos de 49er',v:'Diego Botín y Florián Trittel',d:'España. Marsella, 2024.',f:7,revisada:'2026-12-31'},
{n:'Campeonas olímpicas de 49erFX',v:'Odile van Aanholt y Annette Duetz',d:'Países Bajos. Marsella, 2024.',f:7,revisada:'2026-12-31'},
{n:'Campeones olímpicos de Nacra 17',v:'Ruggero Tita y Caterina Banti',d:'Italia. Marsella, 2024.',f:7,revisada:'2026-12-31'},
{n:'Campeona olímpica de ILCA 6',v:'Marit Bouwmeester',d:'Países Bajos. Marsella, 2024.',f:7,revisada:'2026-12-31'},
{n:'Campeón olímpico de ILCA 7',v:'Matthew Wearn',d:'Australia. Marsella, 2024.',f:7,revisada:'2026-12-31'}],
practica:{t:'Tres días de regata',p:['Tres barcos inventados corren cinco pruebas. Se descarta el peor resultado.',{tabla:{cab:['Barco','Puestos'],filas:[['Alba','1 · 1 · 12 · 2 · 9'],['Brisa','4 · 3 · 4 · 5 · 3'],['Cierzo','2 · 6 · 2 · 3 · 15']]}}],preguntas:[
['¿Quién gana?',['Alba descarta el 12: 1 + 1 + 2 + 9 = **13**. Brisa descarta el 5: 4 + 3 + 4 + 3 = **14**. Cierzo descarta el 15: 2 + 6 + 2 + 3 = **13**.','Alba y Cierzo empatan. El desempate habitual mira quién tiene mejores puestos: Alba, con dos victorias.']],
['¿Qué cambia sin descarte?',['Alba suma 25, Brisa 19 y Cierzo 28. Ganaría Brisa, que no ganó ninguna prueba.','El descarte perdona un mal día. Sin él, la regularidad manda todavía más.']]]},
ejercicios:[
{p:'Un barco queda 3.º, 5.º, 1.º, 8.º y 4.º. Si descarta el peor, ¿cuántos puntos suma?',r:13,u:'puntos',tol:.01,pista:'Quita el 8.',sol:'3 + 5 + 1 + 4 = **13 puntos**.'},
{p:'Un barco va a 12 nudos. Un nudo son 1,852 km/h. ¿A cuántos kilómetros por hora va?',r:22.2,u:'km/h',tol:.1,pista:'Multiplica.',sol:'12 × 1,852 = **22,2 km/h**.'}],
abierta:{p:'Dos barcos se cruzan: el tuyo recibe el viento por estribor y el otro no se aparta. ¿Qué haces y por qué?',
rubrica:['Identifico quién tiene preferencia.','Pongo la seguridad por delante.','Explico qué puede hacerse después.','No doy por hecho que el otro me ha visto.'],
modelo:'Tengo preferencia, porque el barco que navega con viento por babor debe apartarse. Lo primero sería avisar con una voz clara, «¡estribor!», y con tiempo. Mientras tanto miraría a su tripulación: si nadie me mira, supondría que no me han visto. Tener derecho no me permite chocar. Cuando quedara claro que no se apartan, cambiaría el rumbo lo justo para evitar el golpe, aunque perdiera unos metros. Después diría que protesto y esperaría a que el otro barco hiciera sus giros de penalización. Si no los hace, presentaría la protesta en tierra, con testigos y un dibujo de las posiciones. Es una forma lenta de arbitrar, pero permite competir sin un juez en cada cruce. Y tener la razón no arregla un casco roto ni una mano pillada entre dos barcos.'},
resumen:['Hay regatas de flota, de duelo y por equipos.','En flota gana quien menos puntos suma.','Babor se aparta de estribor.','Tener preferencia no autoriza a chocar.','La salida se toma en movimiento.','La Copa América es la competición de vela con más historia.'],
vocabulario:[['Babor','Lado izquierdo mirando hacia la proa.'],['Estribor','Lado derecho mirando hacia la proa.'],['Amura','Lado por el que el barco recibe el viento.'],['Virar','Cambiar de amura pasando la proa por el viento.'],['Trasluchar','Cambiar de amura pasando la popa por el viento.'],['Cazar','Tensar la vela hacia el centro del barco.'],['Botavara','Palo horizontal que sujeta la vela por abajo.']],
test:[
['En una regata de flota, ¿quién gana?',['Quien suma más puntos','Quien suma menos puntos','Quien hace el mejor tiempo total'],1,'El primer puesto vale un punto.'],
['Dos barcos se cruzan con amuras distintas. ¿Quién se aparta?',['El que recibe el viento por babor','El más pequeño','El que va más rápido'],0,'Estribor tiene preferencia.'],
['¿De dónde viene el nombre de la Copa América?',['Del continente','De un club','De un barco'],2,'La goleta America ganó la primera.'],
['¿Cómo se repara una falta en el agua?',['Pagando una multa','Con uno o dos giros completos','Parando un minuto'],1,'Depende de la infracción y la regata.'],
['¿Por qué trasluchar exige cuidado?',['Porque la botavara cruza de golpe','Porque el barco se para','Porque está prohibido'],0,'Puede golpear a alguien.'],
['¿Cuántas pruebas de vela habrá en Los Ángeles 2028?',['Seis','Quince','Diez'],2,'Cuatro son de tabla con vela o cometa.']],
fuentes:[
['Wikipedia. Vela deportiva','https://en.wikipedia.org/wiki/Sailing_(sport)'],
['Wikipedia. Copa América','https://en.wikipedia.org/wiki/America%27s_Cup'],
['Wikipedia. Vela en los Juegos Olímpicos','https://en.wikipedia.org/wiki/Sailing_at_the_Summer_Olympics'],
['Wikipedia. Reglas de regata','https://en.wikipedia.org/wiki/Racing_Rules_of_Sailing'],
['Guía comentada de las reglas de regata','https://morgan3d.github.io/sailing/racing/rules.md.html'],
['Wikipedia. Vela en Los Ángeles 2028','https://en.wikipedia.org/wiki/Sailing_at_the_2028_Summer_Olympics'],
['Wikipedia. Vela en París 2024','https://en.wikipedia.org/wiki/Sailing_at_the_2024_Summer_Olympics']]})

ampliar('08.08',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo puede un velero avanzar hacia el lugar de donde viene el viento?',
clave:'No puede ir directo, pero sí **en zigzag**. La vela funciona como un ala y la quilla impide que el barco se vaya de lado. En una regata, saber cuándo cambiar de lado vale más que tener el barco más rápido.',
objetivos:['Nombrar los rumbos según el ángulo con el viento.','Distinguir viento real y aparente.','Aprovechar un role del viento al ceñir.','Entender el espacio en la baliza.'],
requiere:['08.07'],abre:['08.12'],
desarrollo:[
{t:'Los rumbos',p:['Todo se mide respecto a la dirección de la que viene el viento.[^1]',{tabla:{cab:['Rumbo','Ángulo','Vela'],filas:[['Zona muerta','0 a 45°','No empuja'],['Ceñida','≈ 45°','Muy cerrada'],['Través','90°','A medias'],['Largo','≈ 135°','Abierta'],['Popa','180°','Abierta del todo']]}},'La zona muerta suele medir entre 30 y 50 grados a cada lado, según el barco.[^1] Si te quedas en ella, el barco se para e incluso retrocede.']},
{t:'Una vela es un ala',p:['Salvo con el viento de popa, la vela no recoge aire como una bolsa: lo **desvía**. El aire sale empujado hacia un lado y, a cambio, empuja la vela hacia el otro.','Parte de esa fuerza va hacia delante y parte hacia el costado. La **quilla** o la **orza**, un ala bajo el agua, frena el movimiento lateral. Lo que queda es avance. Sin ella, el barco se deslizaría de lado.']},
{t:'Zigzag hacia el viento',p:['Para llegar a una boya situada justo contra el viento se navega en ceñida por un lado, se vira y se sigue por el otro. Cada tramo es un **bordo**. Con ángulos de 45 grados, el camino es un 41 % más largo que la línea recta.','A eso se añade lo que se pierde en cada virada. Pocas viradas ahorran tiempo; más viradas permiten reaccionar.']},
{t:'El viento que siente el barco',p:['Al ir en bicicleta sin viento notas aire en la cara. Con un barco pasa lo mismo. El **viento aparente** combina el real con el que crea el movimiento. Es el que trabaja en la vela.[^1]','De popa, cuanto más corres, menos viento sientes. Un barco normal no puede ir en línea recta a favor más rápido que el viento. Uno muy veloz sí puede ganarle bajando en zigzag, al largo.[^1]']},
{t:'Roles: el viento nunca es fijo',p:['El viento cambia de dirección sin parar. Cada cambio es un **role**. Si al ceñir gira de forma que puedes apuntar más hacia la boya, es favorable; si te obliga a separarte, es desfavorable.',{nota:'Norma básica: **vira cuando el viento te aleje de la boya**. Lo que es malo en un bordo es bueno en el otro.'},'Las nubes, la costa y la temperatura del agua ayudan a preverlos. Las rachas se ven venir: oscurecen y rizan la superficie.']},
{t:'Balizas y rivales',p:['Alrededor de cada boya hay una **zona** de tres esloras. Si dos barcos llegan a la par, el de fuera debe dejar sitio al de dentro. Desde las reglas de 2025, si no van solapados, tiene el espacio el que entró primero.[^2][^3]','Contra un rival concreto hay dos posturas. **Cubrir** es ponerse entre él y la boya, y copiar sus movimientos para que no te sorprenda. **Separarse** es irse al otro lado cuando vas perdiendo: haciendo lo mismo detrás no lo adelantarás.']}],
debate:{probado:['Ningún velero navega directo contra el viento.','El viento aparente es el que actúa en la vela.','Algunos barcos superan la velocidad del viento.'],
discutido:[['¿Por qué empuja una vela?',['Se suele explicar con la diferencia de presión entre sus dos caras o con el aire que se desvía. Son dos formas de describir lo mismo. La idea de que el aire de un lado «corre para llegar a la vez» al final es falsa, aunque se repite mucho.']],['¿Merece la pena arriesgar por un lado del campo?',['Irse a un extremo puede dar una gran ventaja si el viento gira hacia allí. También puede arruinar la prueba. Con muchas pruebas por delante, la mayoría prefiere quedarse cerca del centro.']]]},
practica:{t:'¿Viro o sigo?',p:['Nerea, inventada, ciñe hacia una boya. El viento viene del norte y ella navega con rumbo 45 grados. De pronto el viento pasa a venir de 10 grados, es decir, gira un poco hacia el este.'],preguntas:[
['Si mantiene 45 grados respecto al viento, ¿qué rumbo lleva ahora?',['10 + 45 = **55 grados**. Se aleja más del norte, donde está la boya. Es un role desfavorable.']],
['¿Y si vira?',['En el otro bordo su rumbo sería 10 − 45 = −35, es decir, **325 grados**. Se separa 35 grados del norte en vez de 55.','Vira, si el role parece estable y no hay nadie que se lo impida.']]]},
ejercicios:[
{p:'La boya está a 1.000 metros contra el viento. Ciñendo a 45 grados, el camino es la distancia por 1,414. ¿Cuántos metros navegas?',r:1414,u:'m',tol:2,pista:'Multiplica.',sol:'1.000 × 1,414 = **1.414 metros**, sin contar las viradas.'},
{p:'Vas en popa a 8 nudos con 14 nudos de viento real. ¿Cuántos nudos de viento sientes?',r:6,u:'nudos',tol:.01,pista:'Al ir a favor, se restan.',sol:'14 − 8 = **6 nudos**.'},
{p:'La zona de una baliza mide tres esloras. Con barcos de 4,7 metros, ¿cuántos metros son?',r:14.1,u:'m',tol:.05,pista:'Multiplica por tres.',sol:'3 × 4,7 = **14,1 metros**.'}],
abierta:{p:'Vas segundo en la última prueba y necesitas ganar al primero para llevarte la regata. Explica tu plan en la ceñida.',
rubrica:['Evito seguir el mismo camino por detrás.','Uso los roles para decidir.','Valoro el riesgo de separarme.','Explico qué hará seguramente el rival.'],
modelo:'Si voy detrás de él haciendo lo mismo, llegaré detrás. Además navegaré en el aire revuelto de su vela. Empezaría por buscar viento limpio, aunque tenga que hacer un bordo algo peor. Él intentará cubrirme: virará cada vez que vire yo. Por eso haría un par de viradas seguidas, para ver si le cuesta seguirme o si se equivoca en una. No viraría sin motivo, claro: elegiría los momentos en que el viento me aleja de la boya, para que cada cambio también me beneficie. Si me deja libre, iría hacia el lado donde vea más viento sobre el agua y me separaría lo suficiente para que un role me ayude a mí y no a él. Es un riesgo, porque también puede salir al revés. Pero el segundo puesto ya lo tengo y lo que busco es ganar. Si el tercero me amenazase, cambiaría el plan.'},
resumen:['Contra el viento se avanza en zigzag.','La vela desvía aire y la quilla evita la deriva.','El viento aparente es el que cuenta.','Se vira cuando el viento te aleja de la boya.','En la baliza hay una zona de tres esloras.','El que va delante cubre y el que va detrás se separa.'],
vocabulario:[['Ceñida','Rumbo lo más cerrado posible contra el viento.'],['Bordo','Tramo navegado entre dos viradas.'],['Role','Cambio de dirección del viento.'],['Viento aparente','El que siente un barco en movimiento.'],['Quilla','Pieza fija que evita que el barco se vaya de lado.'],['Cubrir','Colocarse entre el rival y la boya.']],
test:[
['¿Cómo llega un velero a una boya situada contra el viento?',['Yendo recto con la vela muy cerrada','Haciendo bordos en ceñida','Esperando a que cambie el viento'],1,'La zona muerta impide ir recto.'],
['¿Para qué sirve la quilla?',['Evita que el barco se deslice de lado','Empuja el barco hacia delante','Atrapa el viento'],0,'También ayuda a la estabilidad.'],
['Vas en popa y aceleras. ¿Qué viento sientes?',['Más','El mismo','Menos'],2,'Te mueves en su misma dirección.'],
['¿Cuándo conviene virar en ceñida?',['Cada minuto exacto','Cuando el viento te aleja de la boya','Cuando el rival sonríe'],1,'El role malo en un bordo es bueno en el otro.'],
['Dos barcos llegan solapados a la baliza. ¿Quién recibe espacio?',['El de dentro','El de fuera','El más grande'],0,'El de fuera debe dejar sitio.'],
['Vas primero y quieres conservar el puesto. ¿Qué haces?',['Irte al lado contrario','Parar el barco','Cubrir al segundo'],2,'Si navega el mismo viento, no puede sorprenderte.']],
fuentes:[
['Wikipedia. Rumbos de navegación','https://en.wikipedia.org/wiki/Point_of_sail'],
['Sailing Scuttlebutt (2024). La regla 18 en 2025-2028','https://www.sailingscuttlebutt.com/2024/11/07/rule-18-learn-the-2025-2028-racing-rules'],
['Guía comentada de las reglas de regata','https://morgan3d.github.io/sailing/racing/rules.md.html']]})

ampliar('08.09',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué ocho personas muy fuertes pueden perder contra ocho que reman mejor juntas?',
clave:'El remo combina **potencia, resistencia y sincronía** sobre un casco finísimo. Se avanza de espaldas y con todo el cuerpo: las piernas hacen la mayor parte del trabajo. La regata clásica mide 2.000 metros y dura entre cinco y medio y siete minutos y medio.',
objetivos:['Diferenciar remo de punta y de couple.','Leer los nombres de los barcos.','Describir las fases de la palada.','Explicar cómo se reparte el esfuerzo en 2.000 metros.'],
requiere:['08.13'],abre:['08.10'],
origen:[
'En el Támesis, los barqueros que llevaban viajeros ya competían en **1715** por la *Doggett\'s Coat and Badge*, que aún se disputa. La famosa regata entre **Oxford y Cambridge** nació en 1829.[^1]',
'La federación internacional se creó en 1892 y hoy se llama World Rowing. El remo estaba previsto en los Juegos de 1896, pero el mal tiempo lo canceló. Debutó en **1900**.[^2]',
'Las mujeres llegaron a los Juegos en **1976**, con pruebas de 1.000 metros. Desde 1988 reman 2.000, como los hombres.[^2] Entre 1996 y 2024 hubo también pruebas olímpicas para pesos ligeros.[^2]'],
hitos:[[1715,'Primera Doggett\'s Coat and Badge.'],[1829,'Primera regata entre Oxford y Cambridge.'],[1892,'Se funda la federación internacional.'],[1900,'Debut olímpico.'],[1976,'Entran las mujeres.'],[2028,'Estreno del remo de playa y regata clásica de 1.500 metros.']],
reglas:[
{t:'Punta y couple',p:['En **punta**, cada persona lleva **un remo** con las dos manos. En **couple**, lleva **dos**, uno en cada mano.[^1]',{tabla:{cab:['Barco','Nombre','Remos'],filas:[['1x','Skiff','Couple'],['2x','Doble scull','Couple'],['4x','Cuatro scull','Couple'],['2−','Dos sin timonel','Punta'],['4−','Cuatro sin timonel','Punta'],['8+','Ocho con timonel','Punta']],pie:'La x indica couple. El signo + indica timonel.'}}]},
{t:'La regata',p:['Lo normal son seis barcos en calles rectas, en agua tranquila, con salida parada. En Juegos y Mundiales la distancia ha sido de **2.000 metros**. Los Ángeles 2028 será una excepción: el canal de Long Beach solo permite **1.500**.[^2]','Hay eliminatorias, repescas y finales. La llegada se decide cuando la bola de la proa cruza la línea. No importa quién va sentado dónde.']},
{t:'El timonel',p:['En el ocho, una persona no rema: dirige, marca el ritmo y ve lo que los demás no ven, porque van de espaldas. Debe pesar al menos **55 kilos** o llevar lastre hasta alcanzarlos.[^1]']},
{t:'Remo de playa',p:['Es la novedad olímpica de 2028. Se corre por la arena hasta el barco, se reman unos **250 metros** hasta una boya, se gira y se vuelve. Acaba con otra carrera a pie. Compiten **dos barcos** en eliminación directa.[^3]']}],
tecnica:[
{t:'La palada',p:[{pasos:[['Ataque','La pala entra en el agua, con las piernas flexionadas.'],['Pasada','Empujan las piernas, después abre la espalda y al final tiran los brazos.'],['Extracción','La pala sale limpia.'],['Recuperación','Se vuelve en orden inverso: brazos, espalda y piernas.']]},'El asiento se desliza sobre carriles. Por eso el remo es un ejercicio de **piernas**. Tirar con los brazos desde el principio es el error clásico.']},
{t:'El barco avanza cuando nadie rema',p:['La tripulación pesa mucho más que el casco. Cuando se mueve hacia la popa en la recuperación, el barco corre por debajo de ella. Si lo hace con brusquedad, lo frena. Se busca una vuelta tranquila y a la vez.','Remar en el mismo instante importa más que remar cada uno lo más fuerte posible. Las variaciones de velocidad dentro de cada palada cuestan unos **cinco segundos** en 2.000 metros.[^4]']}],
tactica:[
{t:'Dividir en cuatro',p:['Se piensa en tramos de 500 metros. Casi todos salen más rápido de lo que podrán sostener. Se asientan en los dos centrales y aprietan en el último. En finales recientes, los medallistas llevaban un ritmo **más uniforme** que quienes acabaron del cuarto al sexto.[^5]']},
{t:'Ver sin ser visto',p:['Quien va delante ve a sus rivales, porque se rema de espaldas a la meta. El de detrás no los ve. Es una ventaja: se puede responder a un ataque sin girarse.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'En 2028 habrá 12 pruebas clásicas y 3 de playa.[^6]',c:'Cada cuatro años'},
{n:'Campeonatos del Mundo',q:'Los de 2026 fueron en Ámsterdam.[^7]',c:'Cada año, con programa reducido el año olímpico'},
{n:'Copa del Mundo',q:'Regatas de preparación.',c:'Entre primavera y verano'},
{n:'Oxford contra Cambridge',q:'Unos 6,8 kilómetros por el Támesis, en barcos de ocho.[^1]',c:'Cada primavera'},
{n:'Henley Royal Regatta',q:'Duelos de dos barcos en 2.112 metros.[^1]',c:'Cada verano'}],
cifras:[
{n:'Distancia clásica',v:'2.000 m',d:'En Los Ángeles serán 1.500.',f:2},
{n:'Potencia media, hombres',v:'450 a 550 W',d:'Durante la regata, en la élite.',f:4},
{n:'Energía aeróbica',v:'67 a 88 %',d:'Según el estudio y la prueba.',f:4},
{n:'Entrenamiento semanal',v:'20 a 25 h',d:'Habitual en la élite.',f:4},
{n:'Peso mínimo del timonel',v:'55 kg',d:'Si pesa menos, lleva lastre.',f:1}],
vigentes:[
{n:'Mejor marca, ocho masculino',v:'5 min 17,75 s',d:'Países Bajos. Ámsterdam, agosto de 2026.',f:8,revisada:'2026-12-31'},
{n:'Mejor marca, ocho femenino',v:'5 min 51,88 s',d:'Rumanía. Ámsterdam, agosto de 2026.',f:8,revisada:'2026-12-31'},
{n:'Mejor marca, skiff masculino',v:'6 min 30,74 s',d:'Robbie Manson, Nueva Zelanda. Poznan, 2017.',f:8,revisada:'2026-12-31'},
{n:'Mejor marca, skiff femenino',v:'7 min 07,71 s',d:'Rumiana Neikova, Bulgaria. Sevilla, 2002.',f:8,revisada:'2026-12-31'},
{n:'Campeón del mundo de skiff',v:'Oliver Zeidler',d:'Alemania. Ámsterdam, 2026. Es su cuarto título.',f:7,revisada:'2026-12-31'},
{n:'Campeona del mundo de skiff',v:'Lauren Henry',d:'Reino Unido. Ámsterdam, 2026.',f:7,revisada:'2026-12-31'}],
practica:{t:'Dos maneras de hacer el mismo tiempo',p:['Dos tripulaciones inventadas reman 2.000 metros. Estos son sus parciales de 500 metros, en segundos.',{tabla:{cab:['Tramo','Roble','Sauce'],filas:[['1.º','88','92'],['2.º','94','93'],['3.º','97','93'],['4.º','95','91']]}},{nota:'Se habla de **mejores marcas** y no de récords porque el viento y la temperatura del agua cambian mucho los tiempos entre dos días.'}],preguntas:[
['¿Cuánto tarda cada una?',['Roble: 88 + 94 + 97 + 95 = 374 s, **6 min 14 s**. Sauce: 92 + 93 + 93 + 91 = 369 s, **6 min 09 s**.']],
['¿Por qué puede ir peor quien salió más rápido?',['Frenar cuesta muchísimo en el agua: la potencia crece con el cubo de la velocidad. Los segundos ganados al principio salen caros, y Roble los devuelve con intereses en el tercer tramo.','A veces conviene salir fuerte de todos modos, para ver a los rivales y no tragar sus olas.']]]},
ejercicios:[
{p:'Un ocho recorre 2.000 metros en 5 min 17,75 s. ¿Cuál es su velocidad media?',r:6.29,u:'m/s',tol:.02,pista:'Son 317,75 segundos.',sol:'2.000 / 317,75 = **6,29 m/s**, unos 22,7 km/h.'},
{p:'Remas 2.000 metros en 8 minutos en una máquina. ¿Cuántos segundos son por cada 500 metros?',r:120,u:'s',tol:.1,pista:'Son cuatro tramos.',sol:'480 / 4 = **120 segundos**, un ritmo de 2:00.'},
{p:'Una tripulación da 36 paladas por minuto durante 6 minutos. ¿Cuántas paladas da?',r:216,u:'paladas',tol:.1,pista:'Multiplica.',sol:'36 × 6 = **216 paladas**.'}],
abierta:{p:'Un gimnasio tiene remoergómetros. Explica a un principiante cómo remar para no hacerse daño y aprovecharlo.',
rubrica:['Explico el orden de piernas, espalda y brazos.','Corrijo el error de tirar con los brazos.','Doy un ritmo tranquilo para empezar.','Hablo de la postura de la espalda.'],
modelo:'Piensa que empujas el suelo con los pies, no que tiras de una cuerda. Primero estiras las piernas con los brazos rectos. Cuando casi están estiradas, abres un poco la espalda hacia atrás. Al final llevas el agarre al abdomen. Para volver, haz lo contrario: brazos, espalda y piernas. Tarda el doble en volver que en empujar; ahí descansas. La espalda debe ir larga, sin encorvarse, y el giro sale de la cadera. Empieza con dieciocho o veinte paladas por minuto, y no intentes ir más deprisa hasta que cada una salga igual. No pongas la palanca al máximo: no indica un nivel mejor y castiga la zona lumbar. Haz tres bloques de cinco minutos con dos de pausa. Si notas dolor en la espalda, para y revisa la postura, porque casi siempre viene de redondearla al principio del empuje.'},
resumen:['En punta se lleva un remo y en couple, dos.','Las piernas hacen la mayor parte del trabajo.','La sincronía vale tanto como la fuerza.','La mayoría de la energía es aeróbica.','Un ritmo uniforme suele dar mejores resultados.','En 2028 debutará el remo de playa.'],
vocabulario:[['Skiff','Barco para una sola persona con dos remos.'],['Couple','Modalidad con dos remos por persona.'],['Punta','Modalidad con un remo por persona.'],['Timonel','Quien dirige el barco sin remar.'],['Palada','Ciclo completo del remo.'],['Carro','Asiento móvil sobre carriles.']],
test:[
['¿Qué significa la x en 4x?',['Que lleva timonel','Que cada persona usa dos remos','Que es un barco mixto'],1,'Es la señal del couple.'],
['¿Qué parte del cuerpo empieza la pasada?',['Las piernas','Los brazos','El cuello'],0,'Después van la espalda y los brazos.'],
['¿Qué distancia clásica se remará en Los Ángeles 2028?',['1.000 metros','2.000 metros','1.500 metros'],2,'El canal no permite más.'],
['¿Quién ve mejor a sus rivales?',['El último','Quien va delante','Nadie'],1,'Se rema de espaldas a la meta.'],
['En finales recientes, los medallistas…',['Repartían mejor el ritmo','Salían siempre los últimos','Remaban sin timonel'],0,'Su ritmo era más uniforme.'],
['¿Por qué se habla de «mejor marca» en vez de récord?',['Porque no se cronometra','Porque cada barco pesa distinto','Porque el viento y el agua cambian los tiempos'],2,'Dos días no son comparables.']],
fuentes:[
['Wikipedia. Remo','https://en.wikipedia.org/wiki/Rowing_(sport)'],
['Wikipedia. Remo en los Juegos Olímpicos','https://en.wikipedia.org/wiki/Rowing_at_the_Summer_Olympics'],
['Team GB. Qué es el remo de playa','https://www.teamgb.com/article/what-is-the-newest-olympic-rowing-discipline-beach-sprint/YwLu1b2rJLX5Bf4xb3Ej8'],
['Treff y otros (2021). Remo olímpico de 2.000 metros','https://www.germanjournalsportsmedicine.com/fileadmin/content/archiv2021/Heft_4/DtschZSportmed_Review_Treff_Olympic_Rowing_over_2000_Meters_2021-4.pdf'],
['Volianitis y otros (2022). Avances en fisiología del remo','https://pmc.ncbi.nlm.nih.gov/articles/PMC9196263'],
['World Rowing (2026). A dos años de Los Ángeles','https://worldrowing.com/2026/07/14/two-years-to-go-until-la28-rowing-set-to-make-history-in-los-angeles/'],
['World Rowing (2026). Cierre del Mundial de Ámsterdam','https://worldrowing.com/2026/08/30/historic-sunday-brings-2026-world-rowing-championships-to-a-close/'],
['Wikipedia. Mejores marcas mundiales de remo','https://en.wikipedia.org/wiki/List_of_world_best_times_in_rowing']]})

ampliar('08.10',{
tipo:'deporte',minutos:45,
pregunta:'¿Qué tienen en común una recta de aguas quietas y un río lleno de puertas?',
clave:'El piragüismo olímpico son dos deportes con la misma raíz. El **esprint** busca velocidad pura en línea recta. El **eslalon** busca leer un río y pasar por puertas sin tocarlas. En ambos hay **kayak**, con pala doble, y **canoa**, con pala simple.',
objetivos:['Distinguir kayak y canoa a simple vista.','Leer nombres como K4 500 o C1.','Aplicar las penalizaciones del eslalon.','Explicar cómo funciona el kayak cross.'],
requiere:['08.13'],abre:['08.11'],
origen:[
'La piragua es un medio de transporte antiquísimo. El kayak viene de los pueblos del Ártico, y la canoa abierta, de otros muchos, entre ellos los de Norteamérica. La competición moderna arrancó en **1867**, con una carrera de un club británico.[^1]',
'El esprint fue exhibición en los Juegos de 1924 y deporte oficial en **1936**. Las mujeres compiten desde 1948.[^1]',
'El **eslalon** nació en Suiza en 1933, primero en aguas tranquilas e inspirado en el esquí. Fue olímpico en Múnich 1972, con el canal en Augsburgo. Después desapareció durante veinte años y volvió en Barcelona 1992, en **La Seu d\'Urgell**, para quedarse.[^2] En París 2024 se estrenó el *kayak cross*.[^3]'],
hitos:[[1867,'Primera regata moderna.'],[1933,'Nace el eslalon en Suiza.'],[1936,'El esprint entra en los Juegos.'],[1972,'Debut olímpico del eslalon.'],[1992,'El eslalon vuelve en La Seu d\'Urgell.'],[2024,'Primeras medallas de kayak cross.']],
reglas:[
{t:'Kayak o canoa',p:[{tabla:{cab:['','Kayak','Canoa'],filas:[['Postura','Sentado','De rodillas'],['Pala','Dos hojas','Una hoja'],['Letra','K','C']]}},'El número indica cuántas personas van. **K4 500** es un kayak de cuatro en 500 metros. En esprint, el kayak lleva timón, que se mueve con los pies. La canoa no: se corrige con la pala.[^1]']},
{t:'Esprint',p:['Ocho o nueve calles rectas, separadas por boyas. Las distancias internacionales son 200, 500, 1.000 y 5.000 metros.[^1] En los Juegos se usan solo algunas. Gana el primero en cruzar.','La de **5.000** es distinta: salen todos juntos, dan vueltas y desde 2023 deben bajarse y **correr con el barco** en varios tramos.[^1]']},
{t:'Eslalon',p:['Un recorrido de aguas bravas con **18 a 25 puertas** numeradas. Las **verdes** se pasan a favor de la corriente; las **rojas**, a contracorriente. Hay seis u ocho rojas.[^2]',{lista:['Tocar un palo: **2 segundos** más.','Saltarse una puerta, pasarla al revés o fuera de orden: **50 segundos** más.','Por cada puerta cuenta solo la penalización mayor.']},'Se sale de uno en uno y gana el menor tiempo total.']},
{t:'Kayak cross',p:['Cuatro kayaks se lanzan a la vez desde una rampa. Deben pasar unas boyas y hacer un **esquimotaje**, es decir, volcar y darse la vuelta. El contacto se permite si no es peligroso. Primero se ordena a quienes no han cometido faltas.[^2]']}],
tecnica:[
{t:'Palear con el tronco',p:['En kayak, la fuerza sale de **girar el tronco** y de empujar con la pierna del mismo lado. Los brazos transmiten. Las palas modernas tienen forma de ala y se separan un poco del barco al tirar.[^1]','En canoa se palea siempre por el mismo lado. Para que no gire, cada palada acaba con un pequeño gancho hacia fuera, la **palada en J**.[^1]']},
{t:'Leer el río',p:['Detrás de una roca el agua gira y casi se para. Es una **contra**. El palista la usa para frenar, descansar o girar hacia una puerta roja. La línea más corta no siempre es la más rápida: lo que importa es dónde empuja el agua.']}],
tactica:[
{t:'Esprint',p:['En 200 metros se va a tope. En 500 y 1.000 se sale fuerte, se asienta el ritmo y se remata. En la de 5.000 se navega en la **ola** de otro barco, que ahorra esfuerzo, y se elige bien el momento de correr con el barco a cuestas.']},
{t:'Eslalon',p:['Se estudia el recorrido a pie, sin poder probarlo. Cada deportista decide su línea y la repite con las manos y los ojos cerrados. La gran decisión es cuánto acercarse a los palos: apurar ahorra décimas y un roce cuesta dos segundos.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'En 2028 habrá 10 pruebas de esprint y 6 de eslalon. El eslalon será en Oklahoma City.[^4]',c:'Cada cuatro años'},
{n:'Mundial de esprint',q:'En 2026 se disputó en Poznan, Polonia.[^5]',c:'Cada año, salvo excepciones olímpicas'},
{n:'Mundial de eslalon',q:'En 2026 fue en Oklahoma City, en la sede olímpica.[^6]',c:'Cada año, salvo excepciones olímpicas'},
{n:'Copas del Mundo',q:'Una para cada disciplina.',c:'Cada temporada'}],
cifras:[
{n:'Puertas en eslalon',v:'18 a 25',d:'Seis u ocho a contracorriente.',f:2},
{n:'Tocar un palo',v:'+ 2 s',d:'Con el barco, la pala o el cuerpo.',f:2},
{n:'Saltarse una puerta',v:'+ 50 s',d:'En la práctica, adiós a la medalla.',f:2},
{n:'Bajada de eslalon',v:'80 a 120 s',d:'Tiempo de los mejores.',f:2},
{n:'Peso mínimo de un K1 de eslalon',v:'9 kg',d:'Con 3,5 metros de largo como mínimo.',f:2}],
vigentes:[
{n:'Campeona del mundo de K1 eslalon',v:'Jessica Fox',d:'Australia. Oklahoma City, 2026. También es la campeona olímpica.',f:6,revisada:'2026-12-31'},
{n:'Campeón del mundo de K1 eslalon',v:'Jakub Krejčí',d:'Chequia. Oklahoma City, 2026.',f:6,revisada:'2026-12-31'},
{n:'Campeón del mundo de C1 eslalon',v:'Miquel Travé',d:'España. Oklahoma City, 2026.',f:6,revisada:'2026-12-31'},
{n:'Campeón del mundo de K1 1.000 m',v:'Fernando Pimenta',d:'Portugal. Poznan, 2026. Ganó también los 5.000.',f:5,revisada:'2026-12-31'},
{n:'Campeona del mundo de K1 500 m',v:'Pauline Jagsch',d:'Alemania. Poznan, 2026.',f:5,revisada:'2026-12-31'},
{n:'Campeona olímpica de K1 500 m',v:'Lisa Carrington',d:'Nueva Zelanda. París, 2024, en 1 min 47,36 s.',f:3,revisada:'2026-12-31'}],
practica:{t:'Rápida o limpia',p:['Tres palistas inventadas terminan su bajada de eslalon.',{tabla:{cab:['Palista','Tiempo','Faltas'],filas:[['Ona','94,1 s','2 toques'],['Pía','96,8 s','Ninguna'],['Rut','92,5 s','1 puerta saltada']]}},{nota:'No bajes un río sin compañía ni formación. Casco, chaleco y calzado son obligatorios en la práctica, y una crecida lo cambia todo. Si caes, flota boca arriba con los pies por delante y no intentes ponerte de pie en la corriente: un pie puede quedar atrapado.'}],preguntas:[
['¿Cómo queda la clasificación?',['Pía: **96,8**. Ona: 94,1 + 4 = **98,1**. Rut: 92,5 + 50 = **142,5**.','Gana la que menos corrió, pero no tocó nada.']],
['¿Hizo mal Rut en seguir sin repetir la puerta?',['Volver a contracorriente puede costar 10 o 15 segundos, menos que 50. Casi siempre conviene intentarlo.']]]},
ejercicios:[
{p:'Bajas en 101,3 segundos con tres toques. ¿Cuál es tu tiempo final?',r:107.3,u:'s',tol:.01,pista:'Cada toque son 2 segundos.',sol:'101,3 + 6 = **107,3 segundos**.'},
{p:'Lisa Carrington ganó 500 metros en 107,36 segundos. ¿A qué velocidad media?',r:4.66,u:'m/s',tol:.02,pista:'Divide distancia entre tiempo.',sol:'500 / 107,36 = **4,66 m/s**, casi 17 km/h.'}],
abierta:{p:'El kayak cross enfrenta a cuatro personas a la vez y permite el contacto. ¿Ayuda al piragüismo o lo desvirtúa?',
rubrica:['Comparo con el eslalon clásico.','Doy una razón a favor y otra en contra.','Hablo del público y de los deportistas.','Llego a una conclusión.'],
modelo:'Creo que lo ayuda, si no sustituye al eslalon clásico. En el formato tradicional cada persona baja sola y hay que mirar un reloj y sumar penalizaciones para saber quién gana. Es precioso, pero exige saber qué se está viendo. En el kayak cross se entiende a la primera: salen cuatro, gana la que llega antes sin faltas. Eso atrae público y televisión, que pagan buena parte de los canales y los viajes. En contra, el azar pesa más. Un choque en la primera boya puede eliminar a la mejor palista del mundo sin que haya hecho nada mal. También hay mayor riesgo de golpes. A mí me parece bien que convivan. El eslalon mide precisión y lectura del río; el cross, decisión y contacto. Lo que no querría es que la prueba nueva dejara sin plazas ni dinero a la antigua, porque de ella salen las técnicas de las dos.'},
resumen:['Kayak: sentado y con pala doble. Canoa: de rodillas y con pala simple.','El esprint va en línea recta y el eslalon, entre puertas.','Tocar un palo cuesta 2 segundos.','Saltarse una puerta cuesta 50.','En el kayak cross bajan cuatro a la vez.','El tronco hace el trabajo y los brazos lo transmiten.'],
vocabulario:[['Contra','Zona de agua que gira o va al revés detrás de un obstáculo.'],['Esquimotaje','Maniobra para enderezarse tras volcar sin salir del barco.'],['Palada en J','Gesto que corrige el rumbo en canoa.'],['Puerta','Dos palos colgados entre los que hay que pasar.'],['Aguas bravas','Corriente rápida con olas y obstáculos.']],
test:[
['¿Cómo se reconoce una canoa de competición?',['Se rema de espaldas','Se va de rodillas con pala de una hoja','Lleva siempre dos personas'],1,'En kayak se va sentado, con pala doble.'],
['¿Qué indica una puerta roja?',['Que se pasa a contracorriente','Que es la última','Que no puntúa'],0,'Las verdes se pasan a favor.'],
['Tocas dos veces el mismo palo de una puerta. ¿Cuánto suman?',['50 segundos','4 segundos','2 segundos'],2,'Por puerta cuenta solo la penalización mayor.'],
['¿Dónde volvió el eslalon a los Juegos?',['En Augsburgo','En La Seu d\'Urgell','En Poznan'],1,'Fue en los Juegos de Barcelona 1992.'],
['¿Cuántos kayaks bajan a la vez en el kayak cross?',['Cuatro','Dos','Ocho'],0,'Salen juntos desde una rampa.'],
['¿Qué es especial en los 5.000 metros de esprint?',['Se nadan','Se reman de noche','Hay tramos a pie con el barco'],2,'Se añadieron en 2023.']],
fuentes:[
['Wikipedia. Piragüismo de esprint','https://en.wikipedia.org/wiki/Canoe_sprint'],
['Wikipedia. Piragüismo de eslalon','https://en.wikipedia.org/wiki/Canoe_slalom'],
['Wikipedia. Piragüismo en París 2024','https://en.wikipedia.org/wiki/Canoeing_at_the_2024_Summer_Olympics'],
['Wikipedia. Piragüismo en Los Ángeles 2028','https://en.wikipedia.org/wiki/Canoeing_at_the_2028_Summer_Olympics'],
['Wikipedia. Mundial de esprint de 2026','https://en.wikipedia.org/wiki/2026_ICF_Canoe_Sprint_World_Championships'],
['Wikipedia. Mundial de eslalon de 2026','https://en.wikipedia.org/wiki/2026_ICF_Canoe_Slalom_World_Championships']]})

ampliar('08.11',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se puntúa un deporte en el que nadie recibe la misma ola?',
clave:'En el surf, el mar reparte las oportunidades. Cada ola se puntúa de 0 a 10 y cuentan **las dos mejores**. Ganar exige surfear bien, pero también elegir, esperar y saber **quién tiene la prioridad**.',
objetivos:['Contar el origen polinesio del surf y su expansión.','Calcular la puntuación de una manga.','Explicar la prioridad y la interferencia.','Reconocer y salir de una corriente de retorno.'],
requiere:['08.13'],abre:['08.12','16.04'],
origen:[
'Deslizarse sobre las olas es una práctica **polinesia** de muchos siglos. En **Hawái** se convirtió en parte de la vida social y se perfeccionó la forma de hacerlo de pie.[^1]',
'Su gran embajador fue **Duke Kahanamoku**, hawaiano y campeón olímpico de natación en 1912 y 1920. Sus exhibiciones lo llevaron a otras costas de Estados Unidos y a Australia.[^1]',
'La tabla corta cambió el estilo a finales de los años sesenta: permitía girar mucho más. Más tarde, el australiano **Simon Anderson** creó la tabla de **tres quillas**, que sigue siendo habitual.[^1] El primer circuito mundial profesional empezó en 1976.[^2] El surf fue olímpico por primera vez en los Juegos de Tokio.'],
hitos:[[1912,'Kahanamoku, campeón olímpico de natación y embajador del surf.'],[1976,'Primer circuito mundial profesional.'],[2015,'El circuito pasa a llamarse World Surf League.'],[2021,'Estreno olímpico, en los Juegos de Tokio 2020.'],[2024,'Los Juegos llevan el surf a Teahupo\'o, en Tahití.'],[2026,'El título mundial vuelve a decidirse por puntos en Pipeline.']],
reglas:[
{t:'La manga',p:['Dos, tres o cuatro surfistas comparten el agua durante un tiempo fijado, muchas veces **unos 30 minutos**. Pueden coger varias olas, pero solo suman las dos mejores. El máximo es 20.']},
{t:'La nota de una ola',p:['Cinco jueces puntúan de 0,1 a 10. Se quitan la más alta y la más baja y se hace la **media de las tres** restantes.[^3]','Miran el compromiso y la dificultad, la innovación, la combinación de maniobras, la variedad, y la velocidad, potencia y fluidez.[^2]',{tabla:{cab:['Nota','Valoración'],filas:[['0 a 1,9','Pobre'],['2 a 3,9','Regular'],['4 a 5,9','Media'],['6 a 7,9','Buena'],['8 a 10','Excelente']]}}]},
{t:'Prioridad',p:['Quien tiene la **prioridad** puede coger la ola que quiera. Al remar por una, la pierde y pasa a otra persona.[^2] Si alguien sin prioridad estorba, comete una **interferencia**. Cuando cuentan dos olas, su segunda nota puede quedar en la mitad.[^2]']}],
tecnica:[
{t:'Remar y ponerse en pie',p:['La mayor parte del tiempo se rema tumbado o se espera sentado. Para coger la ola hay que ir casi a su velocidad cuando llega. Después se empuja la tabla, se colocan los pies de un salto y se **flexionan las rodillas**.']},
{t:'Maniobras',p:[{lista:['***Bottom turn*:** giro en la base de la ola. Prepara todo lo demás.','***Cutback*:** giro hacia atrás para volver a la zona con fuerza.','***Floater*:** pasar por encima de la espuma.','**Aéreo:** salir por encima de la ola y aterrizar en ella.','**Tubo:** ir dentro de la ola mientras rompe. Es la más valorada.']}]},
{t:'Leer la ola',p:['El viento crea olas en alta mar. Su tamaño depende de la fuerza, la duración y la distancia en la que sopla. Al llegar a poca profundidad, la base se frena y la ola **rompe**. El fondo decide la forma: arena, roca o arrecife.[^1]']}],
tactica:[
{t:'Esperar o ir',p:['Las olas llegan en **series**. Quien va perdiendo necesita dos notas, no una perfecta. Coger pronto dos olas correctas quita presión. Con la prioridad se puede esperar a la mejor y obligar al rival a conformarse.']},
{t:'Usar la prioridad para defender',p:['En los últimos minutos, quien gana puede ponerse al lado del otro y remar por la ola que le serviría. Es legal y muy eficaz. A cambio, si la coge, pierde la prioridad.']}],
competiciones:[
{n:'World Surf League',q:'Circuito mundial. En 2026 tuvo 12 pruebas y acabó en Pipeline, Hawái, con más puntos en juego.[^4]',c:'Cada año'},
{n:'Juegos Olímpicos',q:'En 2028 se surfeará en Trestles, California.[^5]',c:'Cada cuatro años'},
{n:'Mundial ISA',q:'Por selecciones nacionales. Ayuda a repartir plazas olímpicas.',c:'Cada año'},
{n:'Olas grandes',q:'Pruebas especiales que se convocan cuando llega el temporal.',c:'Según el mar'}],
cifras:[
{n:'Olas que cuentan',v:'2',d:'Las mejores de cada manga.',f:3},
{n:'Puntuación máxima',v:'20',d:'Dos olas de 10.',f:3},
{n:'Tabla corta',v:'180 a 210 cm',d:'La larga ronda los 270 a 300.',f:1},
{n:'Corriente de retorno',v:'0,5 a 2,5 m/s',d:'La más rápida supera a cualquier nadador.',f:6},
{n:'Títulos de Kelly Slater',v:'11',d:'Récord masculino del circuito.',f:2},
{n:'Títulos de Stephanie Gilmore',v:'8',d:'Récord femenino del circuito.',f:2}],
vigentes:[
{n:'Campeón mundial',v:'Gabriel Medina',d:'Brasil. Temporada 2026. Es su cuarto título.',f:7,revisada:'2026-12-31'},
{n:'Campeona mundial',v:'Molly Picklum',d:'Australia. Temporada 2026. Segundo título seguido.',f:7,revisada:'2026-12-31'},
{n:'Campeón olímpico',v:'Kauli Vaast',d:'Francia. París 2024, en Teahupo\'o.',f:8,revisada:'2026-12-31'},
{n:'Campeona olímpica',v:'Caroline Marks',d:'Estados Unidos. París 2024, en Teahupo\'o.',f:8,revisada:'2026-12-31'}],
practica:{t:'Diez minutos para remontar',p:['Quedan diez minutos. Estas son las olas de dos surfistas inventados.',{tabla:{cab:['Surfista','Notas','Prioridad'],filas:[['Teo','6,5 · 5,0 · 3,2','Sí'],['Bruno','7,0 · 2,5 · 4,0','No']]}},{nota:'Si te arrastra una **corriente de retorno**, no nades contra ella. Flota, pide ayuda y nada en paralelo a la playa hasta salir. Suele verse como un pasillo de agua más lisa o turbia entre zonas donde rompen olas.[^6] Aprende en una playa vigilada, con escuela y con olas pequeñas.'}],preguntas:[
['¿Quién va ganando?',['Teo: 6,5 + 5,0 = **11,5**. Bruno: 7,0 + 4,0 = **11,0**.']],
['¿Qué nota necesita Bruno?',['Más de 4,5, porque sustituiría a su 4,0. Con 4,6 llegaría a 11,6.','Es una nota media, muy alcanzable. Teo debe usar la prioridad para quitarle las olas buenas o mejorar su propio 5,0.']]]},
ejercicios:[
{p:'Los jueces dan 7,5 · 8,0 · 7,0 · 7,8 · 8,2 a una ola. ¿Qué nota recibe?',r:7.77,u:'puntos',tol:.01,pista:'Quita la más alta y la más baja y haz la media.',sol:'(7,5 + 8,0 + 7,8) / 3 = **7,77**.'},
{p:'Tienes un 6,8 y un 4,1. Tu rival suma 13,5. ¿A partir de qué nota empatas?',r:6.7,u:'puntos',tol:.01,pista:'La nueva ola sustituye al 4,1.',sol:'13,5 − 6,8 = **6,7**. Necesitas algo más para ganar.'}],
abierta:{p:'Un amigo empieza a surfear y va a una playa con mucha gente. Explícale las normas de convivencia y seguridad.',
rubrica:['Explico quién tiene preferencia en una ola.','Digo qué hacer con la tabla.','Hablo de corrientes y de nivel propio.','Uso un tono amable y claro.'],
modelo:'Empieza donde rompen las olas pequeñas y haya espacio, aunque el sitio de moda parezca mejor. La regla principal es que en cada ola va una persona: la que está más cerca de donde rompe. Si alguien ya baja por ella, no la cojas, aunque creas que cabéis los dos. Cuando remes hacia dentro, rodea la zona donde surfean los demás en vez de cruzarla. Nunca sueltes la tabla si hay alguien detrás; es dura y va atada a ti, así que puede golpear a otra persona. Y al caer, cúbrete la cabeza al salir a la superficie. Antes de entrar, mira el mar diez minutos y pregunta a los socorristas dónde está la corriente. Si te arrastra, no luches contra ella: flota y nada de lado hasta salir. Si te equivocas y molestas a alguien, pide perdón. Casi todo el mundo lo entiende, porque todos empezamos igual.'},
resumen:['El surf procede de Polinesia y Hawái.','Cuentan las dos mejores olas de la manga.','Cada ola es la media de tres notas centrales.','La prioridad da derecho a elegir ola.','El fondo decide cómo rompe la ola.','De una corriente de retorno se sale nadando de lado.'],
vocabulario:[['Manga','Enfrentamiento de duración fija.'],['Prioridad','Derecho a elegir ola antes que los rivales.'],['Interferencia','Falta por estorbar a quien tiene derecho a la ola.'],['Tubo','Hueco que forma la ola al romper.'],['Serie','Grupo de olas mayores que llegan seguidas.'],['Invento','Cuerda que une la tabla al tobillo.']],
test:[
['¿Cuántas olas suman en una manga?',['Todas','Las dos mejores','La última'],1,'El máximo posible es 20.'],
['¿Quién popularizó el surf fuera de Hawái?',['Duke Kahanamoku','Kelly Slater','Simon Anderson'],0,'Era además campeón olímpico de natación.'],
['¿Qué ocurre cuando quien tiene prioridad coge una ola?',['Gana un punto extra','Acaba la manga','La pierde y pasa a otra persona'],2,'Por eso hay que gastarla bien.'],
['¿Qué haces si te arrastra una corriente de retorno?',['Nadar fuerte hacia la orilla','Flotar y salir en paralelo a la playa','Bucear hasta el fondo'],1,'Nadar en contra agota.'],
['¿Dónde se surfeará en los Juegos de 2028?',['En Trestles','En Teahupo\'o','En Pipeline'],0,'Está en California.'],
['¿Por qué rompe una ola?',['Porque choca con otra','Porque el viento se para','Porque la base se frena en poca profundidad'],2,'La parte alta sigue y cae.']],
fuentes:[
['Wikipedia. Surf','https://en.wikipedia.org/wiki/Surfing'],
['Wikipedia. World Surf League','https://en.wikipedia.org/wiki/World_Surf_League'],
['NBC Olympics. Cómo se puntúa el surf','https://www.nbcolympics.com/news/surfing-101-scoring'],
['Wikipedia. World Surf League 2026','https://en.wikipedia.org/wiki/2026_World_Surf_League'],
['LA28. Playa de Trestles','https://la28.org/en/games-plan/venues/trestles-beach.html'],
['Wikipedia. Corriente de retorno','https://en.wikipedia.org/wiki/Rip_current'],
['SurferToday (2026). Medina y Picklum, campeones','https://www.surfertoday.com/surfing/molly-picklum-gabriel-medina-crowned-2026-wsl-champions'],
['Wikipedia. Surf en París 2024','https://en.wikipedia.org/wiki/Surfing_at_the_2024_Summer_Olympics']]})

ampliar('08.12',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo puede alguien ir sobre el agua más rápido que el propio viento?',
clave:'El windsurf une una tabla y una **vela que se inclina**. El kitesurf usa una **cometa** que vuela a unos veinte metros. En la versión olímpica los dos llevan **hidroala**: la tabla sale del agua, casi desaparece el freno y se navega en silencio.',
objetivos:['Diferenciar windsurf, kitesurf y wingfoil.','Explicar cómo se dirige una tabla sin timón.','Entender el formato de las finales olímpicas.','Conocer los riesgos de una cometa.'],
requiere:['08.08'],abre:['16.01'],
origen:[
'**Newman Darby** construyó en Pensilvania una tabla con vela en 1964. A finales de esa década, el ingeniero **Jim Drake** y **Hoyle Schweitzer** crearon en California la versión con el mástil articulado, que se puede inclinar hacia todos los lados. La patentaron en 1970.[^1]',
'El windsurf se vio en los Juegos de 1984, como exhibición según parte de las fuentes, y se consolidó después.[^1] Una patente neerlandesa de 1977 describía ya una tabla con cometa. El salto llegó con los hermanos franceses **Legaignoux**, que diseñaron en los ochenta una **cometa hinchable** capaz de volver a despegar desde el agua.[^2]',
'En París 2024 los dos deportes olímpicos fueron voladores: la clase **iQFOiL** sustituyó a la tabla de windsurf anterior y la **Formula Kite** se estrenó.[^3]'],
hitos:[[1964,'Darby construye una tabla con vela.'],[1970,'Patente de la tabla con mástil articulado.'],[1984,'El windsurf aparece en los Juegos.'],[2012,'Un velero supera los 65 nudos en Namibia.'],[2024,'Debut olímpico de la iQFOiL y la Formula Kite.']],
reglas:[
{t:'El material olímpico',p:[{tabla:{cab:['','iQFOiL','Formula Kite'],filas:[['Motor','Vela con mástil','Cometa'],['Tabla','2,2 m','Hasta 1,55 m'],['Hidroala','Sí','Sí'],['Material','El mismo para todos','A elegir entre modelos aprobados']],pie:'Datos de las fichas de cada clase.'}},'En iQFOiL todos compiten con equipos iguales. Desde 2025 la vela mide 8 metros cuadrados para hombres y 7,3 para mujeres.[^4] En Formula Kite se eligen entre modelos admitidos, con un máximo de superficie.[^5]']},
{t:'La competición',p:['Primero hay varias regatas en las que se suman puestos, como en [[08.07]]. Los mejores pasan a unas eliminatorias cortas.','En el Mundial de iQFOiL de 2026 hubo cuartos, semifinal y final. En cada ronda se podían ganar puntos de partido, y **se proclamaba campeón el primero en llegar a dos**. Quien llegaba con ventaja necesitaba ganar menos veces.[^6]']},
{t:'Reglas de paso',p:['Se aplican las de la vela: babor se aparta de estribor y quien está más cerca del viento, de quien está más lejos. A más de 50 kilómetros por hora hay que decidir mucho antes.']}],
tecnica:[
{t:'Dirigir sin timón',p:['En windsurf se inclina la vela. Hacia **delante**, la tabla se aleja del viento. Hacia **atrás**, se acerca. A gran velocidad se gira cargando el peso en un canto.[^1]','El **arnés** cuelga el cuerpo de la vela. Así trabajan la espalda y el peso, y no solo los antebrazos.']},
{t:'Pilotar una cometa',p:['La cometa vuela en un cuarto de esfera a favor del viento, la **ventana**. En el borde tira poco. En el centro, con mucha fuerza. Se maneja con una barra que cambia su ángulo y su potencia.[^2]']},
{t:'Volar sobre el hidroala',p:['Al coger velocidad, el ala sumergida levanta la tabla. A partir de ahí se equilibra con movimientos mínimos de los pies. Si sube demasiado, el ala asoma, pierde apoyo y la tabla cae de golpe.']}],
tactica:[
{t:'Más velocidad, menos maniobras',p:['Al volar, el viento aparente se adelanta y se navega casi siempre en un ángulo cerrado, también al bajar. Caer del hidroala cuesta muchos metros. Por eso interesa maniobrar poco y sin salir del vuelo.']},
{t:'Elegir el tamaño',p:['En kite, elegir la cometa es media regata. Con una grande se vuela con poco viento, pero no se controla si arrecia. Con una pequeña pasa al revés. La decisión se toma en la playa y no siempre puede corregirse.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Cuatro pruebas en 2028, dos de iQFOiL y dos de Formula Kite, en Belmont Shore.[^7]',c:'Cada cuatro años'},
{n:'Mundial de iQFOiL',q:'En 2026 se disputó en Weymouth.[^6]',c:'Cada año'},
{n:'Mundial de Formula Kite',q:'Organizado por la asociación internacional de la clase.',c:'Cada año'},
{n:'Circuitos de olas, estilo libre y eslalon',q:'Pruebas profesionales al margen de los Juegos.',c:'Cada temporada'}],
cifras:[
{n:'Viento para planear en windsurf',v:'≈ 12 nudos',d:'Unos 22 km/h, con material moderno sin hidroala.',f:1},
{n:'Líneas de la cometa',v:'≈ 20 m',d:'Pueden ir de 7 a 33.',f:2},
{n:'Superficie máxima en Formula Kite',v:'21 y 19 m²',d:'Hombres y mujeres.',f:5},
{n:'Tabla de iQFOiL',v:'11,25 kg',d:'Con 95 centímetros de ancho.',f:4}],
vigentes:[
{n:'Campeona del mundo de iQFOiL',v:'Tamar Steinberg',d:'Israel. Weymouth, 2026.',f:6,revisada:'2026-12-31'},
{n:'Campeón del mundo de iQFOiL',v:'Luuc van Opzeeland',d:'Países Bajos. Weymouth, 2026.',f:6,revisada:'2026-12-31'},
{n:'Campeona del mundo de Formula Kite',v:'Lauriane Nolot',d:'Francia. 2026.',f:5,revisada:'2026-12-31'},
{n:'Campeón del mundo de Formula Kite',v:'Max Maeder',d:'Singapur. 2026.',f:5,revisada:'2026-12-31'},
{n:'Campeones olímpicos de iQFOiL',v:'Marta Maggetti y Tom Reuveny',d:'Italia e Israel. Marsella, 2024.',f:3,revisada:'2026-12-31'},
{n:'Campeones olímpicos de Formula Kite',v:'Ellie Aldridge y Valentin Bontus',d:'Reino Unido y Austria. Marsella, 2024.',f:3,revisada:'2026-12-31'},
{n:'Récord de velocidad a vela, 500 m',v:'65,45 nudos',d:'Paul Larsen, con el Vestas Sailrocket 2. Namibia, noviembre de 2012.',f:8,revisada:'2026-12-31'}],
practica:{t:'¿Salgo hoy?',p:['Hugo, inventado, lleva diez clases de kite. Llega a una playa con 16 nudos de media, rachas de 28 y viento que sopla hacia mar adentro. No hay nadie más en el agua.',{nota:'El kitesurf puede causar accidentes muy graves. Una cometa puede levantarte o arrastrarte contra un obstáculo. Aprende en una escuela, lleva suelta rápida, casco y chaleco, y deja espacio libre a favor del viento. No salgas con tormenta, con rachas fuertes ni con viento de tierra.'}],preguntas:[
['¿Qué señales de alarma hay?',['Las **rachas** casi doblan la media, así que la fuerza de la cometa cambiará de golpe.','El viento de tierra lo alejaría de la costa si algo fallase. Además está solo, sin nadie que le ayude.']],
['¿Cuánta más fuerza hace una racha de 28 nudos que un viento de 16?',['La fuerza crece aproximadamente con el cuadrado: (28 / 16)² = 1,75² = **3,1 veces**.','No es «un poco más de viento». Hugo debe quedarse en tierra.']]]},
ejercicios:[
{p:'El récord de vela es de 65,45 nudos. Con 1,852 km/h por nudo, ¿a cuántos kilómetros por hora equivale?',r:121.2,u:'km/h',tol:.2,pista:'Multiplica.',sol:'65,45 × 1,852 = **121,2 km/h**.'},
{p:'El viento pasa de 10 a 20 nudos. Si la fuerza crece con el cuadrado, ¿por cuánto se multiplica?',r:4,u:'veces',tol:.01,pista:'El viento se duplica.',sol:'2² = **4 veces**.'},
{p:'Vas a 24 nudos con 12 de viento. ¿Cuántas veces la velocidad del viento llevas?',r:2,u:'veces',tol:.01,pista:'Divide.',sol:'24 / 12 = **2 veces**.'}],
abierta:{p:'Explica a alguien escéptico cómo puede una tabla con hidroala ir más rápido que el viento que la empuja.',
rubrica:['Aclaro que no va en línea recta a favor del viento.','Uso la idea de viento aparente.','Explico el papel del hidroala.','No recurro a magia ni a energía gratis.'],
modelo:'La trampa está en la palabra «empuja». Si fueras recto a favor del viento, como una bolsa de plástico, nunca podrías ganarle: al llegar a su velocidad dejarías de sentirlo. Pero la tabla navega de lado. Al hacerlo, el aire que nota no es solo el que sopla, sino también el que crea ella misma al avanzar, como cuando vas en bici. Ese viento combinado es más fuerte, y la vela saca fuerza de él. Cuanto más corre, más viento siente, hasta que el freno la detiene. En una tabla normal, el agua frena enseguida. El hidroala levanta el casco y deja mojada solo una pieza pequeña. Con tan poco freno, el equilibrio llega a una velocidad mucho mayor, que puede ser el doble de la del viento. No hay energía gratis: la tabla recoge aire de una franja muy ancha y lo deja un poco más lento de lo que venía.'},
resumen:['El windsurf usa vela y el kitesurf, cometa.','La tabla se dirige inclinando la vela o con los cantos.','El hidroala levanta la tabla y reduce el freno.','Las finales se deciden por puntos de partido.','La fuerza del viento crece con el cuadrado.','Una cometa sin formación es peligrosa.'],
vocabulario:[['Hidroala','Ala sumergida que levanta la tabla. También se llama foil.'],['Ventana de viento','Zona del cielo donde puede volar la cometa.'],['Arnés','Cinturón que une el cuerpo a la vela o la cometa.'],['Suelta rápida','Sistema para anular la tracción en una emergencia.'],['Wingfoil','Modalidad con un ala que se sujeta con las manos.'],['Nudo','Unidad de velocidad: 1,852 kilómetros por hora.']],
test:[
['En windsurf, ¿qué pasa si inclinas la vela hacia atrás?',['La tabla se para','La tabla se acerca al viento','La tabla vuelca'],1,'Hacia delante, se aleja.'],
['¿Qué aportaron los hermanos Legaignoux?',['Una cometa hinchable que vuelve a despegar','El mástil articulado','El primer hidroala olímpico'],0,'Hizo mucho más práctico el kitesurf.'],
['¿Dónde tira más una cometa?',['En el borde de la ventana','Cuando está en el suelo','En el centro de la ventana'],2,'En el borde tira poco.'],
['Si el viento se duplica, la fuerza…',['Se duplica','Se multiplica por cuatro','No cambia'],1,'Crece con el cuadrado.'],
['¿Por qué es peligroso el viento de tierra?',['Te aleja de la costa','Trae más olas','Es siempre más frío'],0,'Si algo falla, te lleva mar adentro.'],
['¿Qué hace el hidroala?',['Sujetar la vela','Frenar en las llegadas','Levantar la tabla del agua'],2,'Así baja mucho la resistencia.']],
fuentes:[
['Wikipedia. Windsurf','https://en.wikipedia.org/wiki/Windsurfing'],
['Wikipedia. Kitesurf','https://en.wikipedia.org/wiki/Kitesurfing'],
['Wikipedia. Vela en París 2024','https://en.wikipedia.org/wiki/Sailing_at_the_2024_Summer_Olympics'],
['Wikipedia. iQFOiL','https://en.wikipedia.org/wiki/IQFoil'],
['Wikipedia. Formula Kite','https://en.wikipedia.org/wiki/Formula_Kite'],
['Live Sail Die (2026). Mundial de iQFOiL en Weymouth','https://archive.livesaildie.com/2026-iqfoil-world-championships-tamar-steinberg-and-luuc-van-opzeeland-crowned-world-champions-in-weymouth'],
['World Sailing (2025). Programa de vela de Los Ángeles 2028','https://www.sailing.org/2025/11/13/la28-kicks-off-with-kites-olympic-sailing-event-programme-and-schedule-announced'],
['Wikipedia. Récords de velocidad a vela','https://en.wikipedia.org/wiki/Speed_sailing_record']]})

ampliar('08.13',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué moverse en el agua cuesta tanto, y qué comparten un nadador, un remero y un velero?',
clave:'En el agua hay tres problemas: **no hundirse, no frenarse y tener algo que empujar**. El mismo líquido que sostiene el cuerpo lo frena, y además se escapa al empujarlo. Casi toda la técnica de los deportes acuáticos sale de ahí.',
objetivos:['Explicar por qué un cuerpo flota y por qué se hunden las piernas.','Distinguir resistencia de fricción, de forma y de oleaje.','Relacionar velocidad, resistencia y potencia.','Entender por qué un hidroala o un casco fino cambian las reglas.'],
requiere:['08.01'],abre:['08.07','08.09','08.12'],
desarrollo:[
{t:'Flotar',p:['El principio de Arquímedes dice que un cuerpo sumergido recibe hacia arriba una fuerza igual al **peso del agua que desplaza**.[^1] Si su densidad media es menor que la del agua, flota. Por eso flota un barco de acero: por dentro está lleno de aire.','Las personas estamos cerca del equilibrio. Con los pulmones llenos solemos flotar y al vaciarlos bajamos un poco. Los pulmones están en el pecho, y las piernas, con hueso y músculo, pesan más. El cuerpo tiende a girar: **el pecho sube y los pies se hunden**.','Con práctica se corrige en parte. En un estudio en postura estirada y con los pulmones llenos, el giro que hundía las piernas era de 6,5 newtons metro en personas que no nadaban y de 2,1 en juveniles de nivel internacional.[^2]']},
{t:'Tres frenos',p:[{tabla:{cab:['Freno','De dónde sale','Cómo se reduce'],filas:[['Fricción','Agua que roza la superficie','Piel o casco lisos'],['Forma','Remolinos detrás del cuerpo','Postura larga y estrecha'],['Oleaje','Energía gastada en levantar olas','Ir sumergido o usar cascos finos']]}},'En natación, la fricción suele ser el freno menor. La forma y las olas se llevan casi todo.[^3] Eso explica dos cosas: que la postura importe tanto y que convenga ir bajo el agua tras la salida.','Un nadador en movimiento se frena más que uno remolcado sin moverse. Las estimaciones habituales hablan de entre **1,5 y 2 veces** más, aunque los métodos no coinciden.[^3]']},
{t:'El precio de ir más rápido',p:['En una aproximación útil, la resistencia crece con el cuadrado de la velocidad.[^3] La **potencia** es fuerza por velocidad, así que crece con el **cubo**.',{tabla:{cab:['Velocidad','Resistencia','Potencia'],filas:[['La misma','× 1','× 1'],['10 % más','× 1,21','× 1,33'],['Doble','× 4','× 8']]}},'Mejorar un 10 % la velocidad exige un 33 % más de potencia si nada más cambia. Reducir la resistencia suele salir más barato.']},
{t:'Empujar algo que se escapa',p:['En tierra, el suelo no se mueve al empujarlo. El agua sí. Parte de tu energía acaba en agua en movimiento y no en avance. Por eso nadar gasta mucho más que correr a la misma velocidad: hay más freno y menos eficacia al empujar.[^4]','Conviene mover **mucha agua despacio** y no poca muy deprisa. De ahí las palas grandes, las aletas y el gesto de empujar con mano y antebrazo juntos.']},
{t:'El muro de las olas',p:['Todo casco que aparta agua levanta una ola en la proa. Al ir más rápido, la ola se alarga. Cuando mide lo mismo que el barco en la línea de flotación, este parece subir una cuesta y el freno crece de golpe. Se llama **velocidad de casco** y se estima así:',{cita:'Nudos ≈ 2,43 × raíz cuadrada de la eslora en la flotación, en metros',de:'Regla práctica'},'No es una barrera física.[^5] Los cascos muy finos, como los de remo y piragua, la superan porque levantan olas pequeñas.']},
{t:'Escapar del agua',p:['Hay tres trucos para romper ese límite.',{lista:['**Afinar:** cascos largos y estrechos, como en remo.','**Planear:** ir tan rápido que el casco se apoye sobre la superficie en vez de abrirse paso.','**Volar:** un ala bajo el agua, el *hidroala* o *foil*, levanta el casco. Solo queda mojada el ala.']},'El aire es unas 800 veces menos denso que el agua. Sacar el casco de ella elimina buena parte del freno. Se ve en la vela olímpica, en [[08.12]].']}],
debate:{probado:['Un cuerpo sumergido recibe un empuje igual al peso del agua desplazada.','La resistencia sube mucho más deprisa que la velocidad.','Nadar gasta más energía que correr a la misma velocidad.'],
discutido:[['¿Cuánta resistencia sufre de verdad un nadador?',['Medir a alguien que se mueve es difícil. Los métodos se apoyan en supuestos distintos y dan valores diferentes. No hay uno de referencia aceptado por todos.[^3] Los estudios sirven mejor para comparar a la misma persona que para dar una cifra absoluta.']],['¿Sirve la velocidad de casco?',['Es buena para entender por qué un velero pesado se atasca. El diseño naval actual usa otras medidas, porque el freno sube de forma progresiva y depende de la forma del casco.[^5]']]]},
practica:{t:'Dos barcos, una regata',p:['Un velero de crucero tiene 9 metros de eslora en la flotación. Otro, igual de pesado, tiene 16. Sopla viento de sobra para los dos. Ninguno planea.'],preguntas:[
['¿Qué velocidad orientativa alcanza cada uno?',['El primero: 2,43 × √9 = 2,43 × 3 = **7,3 nudos**. El segundo: 2,43 × 4 = **9,7 nudos**.','Un nudo son 1,852 kilómetros por hora. Son 13,5 y 18 km/h.']],
['¿Ganará el largo siempre?',['No. Con poco viento manda la fricción, y el barco largo tiene más superficie mojada si es más grande. Además, para igualar barcos distintos hay regatas con tiempos compensados.']]]},
ejercicios:[
{p:'Si la potencia crece con el cubo de la velocidad, ¿por cuánto se multiplica al ir un 20 % más rápido?',r:1.728,u:'veces',tol:.01,pista:'Calcula 1,2 × 1,2 × 1,2.',sol:'1,2³ = **1,73 veces**.'},
{p:'Un cuerpo de 70 kg flota quieto. ¿Cuántos kilos de agua desplaza?',r:70,u:'kg',tol:.1,pista:'Al flotar, el empuje iguala al peso.',sol:'Desplaza su propio peso: **70 kg** de agua.'},
{p:'Calcula la velocidad de casco orientativa de un barco con 6,25 metros en la flotación.',r:6.08,u:'nudos',tol:.05,pista:'La raíz de 6,25 es 2,5.',sol:'2,43 × 2,5 = **6,1 nudos**.'}],
abierta:{p:'Explica a alguien que empieza a nadar por qué su monitor insiste en la postura antes que en la fuerza.',
rubrica:['Nombro el freno de forma.','Uso la relación entre velocidad y potencia.','Explico por qué se hunden las piernas.','Lo cuento sin fórmulas innecesarias.'],
modelo:'Imagina que sacas la mano por la ventanilla del coche. De canto casi no notas el aire; con la palma abierta te la empuja hacia atrás. En el agua pasa lo mismo, mucho más fuerte. Tus piernas pesan más que tu pecho, que lleva los pulmones llenos de aire, así que tienden a hundirse. Si las dejas caer, nadas con la palma abierta: el agua choca con todo el cuerpo y deja remolinos detrás. Podrías compensarlo con fuerza, pero sale carísimo. Para ir un diez por ciento más rápido necesitas alrededor de un tercio más de potencia. En cambio, si te estiras, miras al fondo y mantienes la cadera arriba, el mismo esfuerzo te lleva más lejos. Primero hacemos el barco fino y después le ponemos un motor mejor. Cuando la postura salga sola, cada mejora de fuerza se notará de verdad.'},
resumen:['Se flota si el agua desplazada pesa lo mismo que tú.','Las piernas se hunden porque el aire está en el pecho.','Los frenos son fricción, forma y oleaje.','La potencia crece con el cubo de la velocidad.','El agua se escapa al empujarla.','Planear y volar evitan parte del freno.'],
vocabulario:[['Densidad','Masa por unidad de volumen.'],['Empuje','Fuerza hacia arriba que ejerce el agua.'],['Resistencia de forma','Freno causado por los remolinos detrás de un cuerpo.'],['Velocidad de casco','Velocidad a la que la ola de proa mide lo que el barco.'],['Hidroala','Ala sumergida que levanta el casco.'],['Planear','Deslizarse sobre la superficie en vez de abrir el agua.']],
test:[
['¿Por qué flota un barco de acero?',['Porque el acero pesa poco','Porque su densidad media, con el aire de dentro, es menor que la del agua','Porque se mueve'],1,'Cuenta el conjunto, no solo el material.'],
['¿Qué freno suele pesar menos en natación?',['La fricción','El oleaje','La forma'],0,'Los otros dos se llevan la mayor parte.'],
['Si duplicas la velocidad, la potencia necesaria se multiplica por…',['Dos','Cuatro','Ocho'],2,'Crece con el cubo.'],
['¿Qué parte del cuerpo tiende a hundirse?',['El pecho','Las piernas','Las manos'],1,'Los pulmones sostienen el tronco.'],
['¿Qué consigue un hidroala?',['Sacar el casco del agua','Aumentar el peso','Evitar que haga viento'],0,'Así desaparece casi todo su freno.'],
['¿Qué conviene para empujar agua con eficacia?',['Mover poca muy deprisa','Mover aire','Mover mucha despacio'],2,'Se pierde menos energía en agitarla.']],
fuentes:[
['Wikipedia. Flotabilidad','https://en.wikipedia.org/wiki/Buoyancy'],
['Watanabe y otros (2017). Respiración y postura horizontal','https://pmc.ncbi.nlm.nih.gov/articles/PMC5423637'],
['Revisión de métodos para medir la resistencia activa (2022)','https://pmc.ncbi.nlm.nih.gov/articles/PMC9630912/'],
['Revisión (2020). El coste energético de nadar','https://pubmed.ncbi.nlm.nih.gov/31807901/'],
['Wikipedia. Velocidad de casco','https://en.wikipedia.org/wiki/Hull_speed']]})

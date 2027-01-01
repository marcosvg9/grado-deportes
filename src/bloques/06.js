// Bloque 06 · Atletismo y gimnasia
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('06.01',{
tipo:'deporte',minutos:45,
pregunta:'¿Qué tienen en común un martillo, una pértiga y un maratón?',
clave:'Los tres miden lo mismo: **hasta dónde, hasta qué altura o en cuánto tiempo** llega una persona. El atletismo casi no necesita jueces que opinen. Se corre, se salta y se lanza, y una cinta o un reloj dicen quién gana.',
objetivos:['Ordenar las pruebas por familias.','Entender una reunión de atletismo.','Saber cómo se clasifica un atleta.','Conocer el calendario y sus novedades.'],
requiere:[],abre:['06.02','06.04','06.07','06.09'],
origen:[
'Los Juegos de la antigua **Olimpia** se fechan en el **776 antes de Cristo**, y la primera prueba era una carrera.[^1] El atletismo moderno se ordenó en el siglo XIX en colegios y clubes británicos. Estuvo en los primeros Juegos modernos, en **1896**, solo con hombres.',
'Las mujeres entraron en los Juegos en **1928**.[^1] La federación internacional nació en **1912** y hoy se llama **World Athletics**. El primer Mundial propio fue el de **Helsinki, en 1983**. En España, el oro olímpico de **Fermín Cacho** en los 1.500 metros de Barcelona 1992 sigue siendo la imagen más recordada.'],
hitos:[[1896,'Atletismo en los Juegos de Atenas.'],[1912,'Se funda la federación internacional.'],[1928,'Primeras pruebas olímpicas femeninas.'],[1983,'Primer Mundial, en Helsinki.'],[1992,'Oro de Fermín Cacho.'],[2009,'Usain Bolt corre en 9,58.'],[2026,'Primer Ultimate Championship, en Budapest.']],
reglas:[
{t:'Las familias',p:[{tabla:{cab:['Familia','Pruebas'],filas:[['Velocidad','100, 200, 400 y relevos'],['Vallas','100 o 110, 400 y obstáculos'],['Medio fondo y fondo','Del 800 al maratón'],['Saltos','Altura, pértiga, longitud, triple'],['Lanzamientos','Peso, disco, jabalina, martillo'],['Otras','Marcha y pruebas combinadas']],pie:'Programa habitual al aire libre.'}}]},
{t:'La pista',p:['Mide **400 metros** por la calle interior y se corre en sentido contrario al reloj. Hasta los 400 metros cada cual va por **su calle**. Para compensar las curvas, las salidas están escalonadas. En pista cubierta la cuerda es de 200 metros.']},
{t:'Concursos',p:['En longitud y lanzamientos hay **tres intentos** y los ocho mejores tienen otros tres. En altura y pértiga se sigue hasta **fallar tres veces seguidas**. Cuenta la mejor marca. Si hay empate, decide la segunda mejor o los fallos.']},
{t:'Clasificarse',p:['Se llega a un Mundial o a unos Juegos por **marca mínima** o por **clasificación mundial**, con un máximo de tres atletas por país y prueba, con alguna excepción para campeones. Las series pasan por puestos y por tiempos.']}],
tecnica:[
{t:'Correr bien',p:['El pie cae casi debajo del cuerpo, los brazos van de atrás adelante y los hombros quedan sueltos. Más velocidad no es dar zancadas enormes, sino **empujar más en menos tiempo**.']},
{t:'Acelerar y frenar',p:['En saltos y lanzamientos todo es lo mismo: coger velocidad y **bloquear** un apoyo para convertirla en altura o en distancia. Una pierna que se dobla en ese momento se traga la marca.']}],
tactica:[{t:'Elegir bien los intentos',p:['En los concursos conviene **asegurar el primero** y arriesgar después. En las series de carreras, pasar gastando lo justo. Competir es también administrar.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'La cita mayor.',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'Al aire libre, en años impares.',c:'Cada dos años'},
{n:'Ultimate Championship',q:'Solo campeones y mejores del año. Se estrenó en Budapest en 2026.[^2]',c:'Cada dos años'},
{n:'Liga de Diamante',q:'Reuniones de un día por todo el mundo.',c:'De primavera a otoño'},
{n:'Campeonato de Europa',q:'En 2026, en Birmingham. España ganó ocho medallas.[^3]',c:'Cada dos años'}],
cifras:[
{n:'Primeros Juegos modernos',v:'1896',d:'Con atletismo desde el principio.',f:1},
{n:'Pruebas del Ultimate 2026',v:'28',d:'En tres tardes.',f:2},
{n:'Premios del Ultimate 2026',v:'10 millones de dólares',d:'A repartir.',f:2},
{n:'España en el Europeo de 2026',v:'8 medallas',d:'Dos oros, dos platas y cuatro bronces.',f:3}],
vigentes:[
{n:'Récord de 100 metros masculino',v:'9,58',d:'Usain Bolt, 2009.',f:4,revisada:'2026-12-31'},
{n:'Récord de 100 metros femenino',v:'10,49',d:'Florence Griffith Joyner, 1988.',f:4,revisada:'2026-12-31'},
{n:'Campeones de Europa españoles',v:'Paul McGrath y María Pérez',d:'2026. Los dos en medio maratón marcha.',f:3,revisada:'2026-12-31'}],
practica:{t:'La primera tarde en la pista',p:['Tu hija de diez años quiere «hacer atletismo». El club le ofrece especializarse ya en velocidad.',{nota:'A estas edades conviene probar de todo. Zapatilla normal, agua, gorra y sin prisas con las zapatillas de clavos. Dolor que dura más de unos días: se para y se consulta.'}],preguntas:[
['¿Qué contestas?',['Que prefiero que **salte, lance y corra** durante unos años. Ganará coordinación y se aburrirá menos.']],
['¿Cómo sabrás que va bien?',['Porque quiere volver. Las marcas a los diez años dicen muy poco: crecen a ritmos distintos.']]]},
ejercicios:[
{p:'Una atleta corre 400 metros en 52 segundos. ¿Cuál es su velocidad media en km/h?',r:27.7,u:'km/h',tol:.1,pista:'400 / 52 por 3,6.',sol:'7,69 × 3,6 = **27,7 km/h**.'},
{p:'La calle 2 va 1,22 metros más afuera que la 1. ¿Cuántos metros de más mide una vuelta completa? Usa π = 3,14.',r:7.66,u:'m',tol:.02,pista:'2 × π × 1,22.',sol:'2 × 3,14 × 1,22 = **7,66 metros**. Por eso se escalonan las salidas.'},
{p:'Un equipo gana 2 oros, 2 platas y 4 bronces. ¿Qué porcentaje de sus medallas son de oro?',r:25,u:'%',tol:0,pista:'2 entre 8.',sol:'**25 %**.'}],
abierta:{p:'Explica a alguien que nunca ha ido a un estadio cómo disfrutar una tarde de atletismo.',
rubrica:['Doy una forma de no perderse.','Elijo una prueba lenta y otra rápida.','Explico un detalle que no se ve en televisión.','Propongo algo asequible.'],
modelo:'Lo primero: no intentes verlo todo. En un estadio pasan cuatro cosas a la vez y acabarás mareada. Elige una prueba de concurso y quédate con ella. Mi favorita es la altura. Siéntate cerca del listón y apunta en un papel quién pasa y quién falla. A la tercera ronda ya tendrás una favorita y sufrirás con ella. Entre salto y salto, levanta la vista para las carreras, que duran poco. Cuando salga el cien, no mires a quien va primero. Mira los brazos de quien va cuarto: ahí se ve la tensión. Hay una cosa que la televisión no enseña, y es el ruido. El silencio antes del disparo, las pisadas de ocho personas y las palmas del público cuando un saltador las pide. Tampoco enseña lo amables que son entre rivales: se prestan la cinta y se aplauden. Para empezar no hace falta ir a un Mundial. En mi ciudad hay un control los sábados, gratis, donde compiten niñas de doce años y señores de setenta. Lleva gorra, agua y un bocadillo. Y si te animas, la pista suele abrir al final.'},
resumen:['El atletismo mide tiempo, altura y distancia.','La pista tiene 400 metros.','En los concursos cuenta la mejor marca.','Se compite por marca mínima o clasificación.','En 2026 se estrenó el Ultimate Championship.','De pequeños conviene probar de todo.'],
vocabulario:[['Concurso','Prueba de saltos o lanzamientos.'],['Calle','Carril de la pista.'],['Marca mínima','Resultado exigido para participar.'],['Serie','Carrera previa para pasar de ronda.'],['Cuerda','Borde interior de la pista.'],['Pista cubierta','Atletismo bajo techo, en 200 metros.']],
test:[
['¿Cuánto mide la vuelta por la calle interior?',['200 metros','400 metros','500 metros'],1,'Al aire libre.'],
['¿Cuándo entraron las mujeres en el atletismo olímpico?',['En 1928','En 1896','En 1983'],0,'En Ámsterdam.'],
['¿Cuántos fallos seguidos eliminan en altura?',['Uno','Dos','Tres'],2,'También en pértiga.'],
['¿Por qué se escalona la salida del 400?',['Por estética','Porque la curva exterior es más larga','Para ver mejor'],1,'Así todos corren lo mismo.'],
['¿Qué se estrenó en 2026?',['El Ultimate Championship','El Mundial','La Liga de Diamante'],0,'En Budapest.'],
['¿Cuántos intentos tienen los ocho mejores en longitud?',['Tres','Cuatro','Seis'],2,'Tres y otros tres.']],
fuentes:[
['Wikipedia. Atletismo','https://en.wikipedia.org/wiki/Sport_of_athletics'],
['Wikipedia. Ultimate Championship de 2026','https://en.wikipedia.org/wiki/2026_World_Athletics_Ultimate_Championship'],
['Wikipedia. España en el Europeo de 2026','https://en.wikipedia.org/wiki/Spain_at_the_2026_European_Athletics_Championships'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.02',{
tipo:'tema',minutos:45,
pregunta:'¿Quién gana los 100 metros: el que más acelera o el que menos frena?',
clave:'Los dos. Nadie acelera durante cien metros: se alcanza la velocidad máxima hacia la mitad y después **todo el mundo pierde**. Gana quien llega muy rápido y se cae menos. En el relevo, además, el que debe ir deprisa es **el testigo**.',
objetivos:['Dividir los 100 metros en fases.','Explicar la salida y el tiempo de reacción.','Diferenciar 100, 200 y 400.','Entender la entrega del relevo.'],
requiere:['06.01'],abre:['06.03','06.12'],
desarrollo:[
{t:'La salida',p:['Se sale de **tacos**, con las caderas más altas que los hombros y el peso en las manos. Los sensores miden cuándo empuja el pie. Si lo hace antes de **0,100 segundos**, es salida nula, porque nadie puede oír y reaccionar tan deprisa.[^1] Desde 2010, **una sola salida nula te elimina**.']},
{t:'Las fases del 100',p:[{pasos:[['0 a 30 metros','se empuja inclinado, con contactos largos'],['30 a 60','el cuerpo se levanta y se llega al máximo'],['60 a 100','se intenta perder lo menos posible']]},'El récord de **Usain Bolt**, 9,58 segundos en Berlín en 2009, se hizo con una reacción de 0,146, nada especial.[^1] Lo suyo fue la velocidad máxima y mantenerla.']},
{t:'Zancada por frecuencia',p:['La velocidad es la **longitud de la zancada por el número de pasos por segundo**. Alargar la zancada a la fuerza hace que el pie caiga delante y frene. Lo que se entrena es aplicar **mucha fuerza en muy poco tiempo**: el contacto dura menos de una décima.']},
{t:'El 200 y el 400',p:['En los **200** se corre la curva, y las calles interiores aprietan más. En los **400** nadie puede ir a tope: se corre la primera mitad uno o dos segundos más rápido que la segunda. El final duele porque los músculos ya no consiguen energía con la misma rapidez. Los récords son **43,03** de Wayde van Niekerk y **47,60** de Marita Koch.[^2]']},
{t:'El 4 x 100: entregar sin mirar',p:['Cada entrega se hace dentro de una zona de **30 metros**.[^3] Quien recibe empieza a correr cuando el compañero pisa una marca en el suelo. Al oír la voz, estira la mano atrás **sin volverse**. El testigo debe perder la menor velocidad posible.','Por eso un equipo bien compenetrado gana a cuatro velocistas mejores que no han ensayado.']},
{t:'El 4 x 400',p:['Aquí se mira, porque quien llega viene agotado. El primer relevo va por calles; después se busca la cuerda. El **relevo mixto**, con dos hombres y dos mujeres, es olímpico desde Tokio. En 2026 se corrió también un 4 x 100 mixto en grandes campeonatos.']},
{t:'Los isquios, el punto débil',p:['La lesión típica del velocista es la rotura detrás del muslo, al ir a máxima velocidad. Se previene con **fuerza excéntrica**, sprints frecuentes en dosis pequeñas y sin volver antes de tiempo.']}],
debate:{probado:['Reaccionar antes de 0,100 se considera salida nula.','La velocidad baja al final de los 100 metros.','La zona de entrega del 4 x 100 mide 30 metros.'],
discutido:[['¿Es justo eliminar a la primera?',['Agiliza la carrera y evita trampas. También ha dejado fuera de una final a la gran favorita de la noche. Algunos proponen avisar una vez al grupo.']],['¿Qué hacer con el récord de Griffith Joyner?',['Sus 10,49 se corrieron con un anemómetro que marcó 0,0 mientras en otras pruebas soplaba mucho. La marca sigue vigente, con dudas razonables.']]]},
practica:{t:'Un relevo escolar que se cae siempre',p:['Tu clase pierde el testigo en dos de cada tres carreras. El más rápido sale parado y mirando atrás.'],preguntas:[
['¿Qué cambias primero?',['La **marca de salida**. Que eche a correr cuando el compañero pise una cinta a unos cinco metros, y que no se vuelva.']],
['¿Cómo lo mides?',['Cronometro solo la zona de entrega, desde que entra el testigo hasta que sale. Es lo que hay que mejorar.','Haríamos diez entregas andando, diez al trote y cinco rápidas.']]]},
ejercicios:[
{p:'Bolt corrió 100 metros en 9,58. ¿Cuál fue su velocidad media en km/h?',r:37.58,u:'km/h',tol:.05,pista:'100 / 9,58 por 3,6.',sol:'10,44 × 3,6 = **37,58 km/h**. La máxima fue mayor.'},
{p:'Un velocista da 4,4 pasos por segundo con zancada de 2,5 metros. ¿Qué velocidad lleva?',r:11,u:'m/s',tol:0,pista:'Multiplica.',sol:'4,4 × 2,5 = **11 m/s**.'},
{p:'Cuatro corredores suman 42,0 segundos en sus mejores 100 metros. El equipo hace 39,6. ¿Cuántos segundos ganan?',r:2.4,u:'s',tol:.01,pista:'Resta.',sol:'**2,4 segundos**. Tres de ellos salen lanzados.'}],
abierta:{p:'Diseña tres sesiones para que un grupo de adultos pruebe la velocidad sin lesionarse.',
rubrica:['Hay calentamiento progresivo.','El volumen es pequeño.','Descansos largos.','Explico cuándo parar.'],
modelo:'El grupo tiene entre treinta y cincuenta años y casi nadie ha corrido a tope desde el instituto. Mi miedo son los isquios, así que iría despacio. Primer día: quince minutos de trote, movilidad y técnica, y después seis carreras de cuarenta metros en una cuesta suave, al 70 %. La cuesta acorta la zancada y protege. Dos minutos andando entre una y otra. Segundo día, tres días después: el mismo calentamiento, algo de fuerza para la parte de atrás del muslo y cinco progresiones de sesenta metros en llano, acelerando poco a poco hasta el 80 %. Tercer día: cuatro salidas de veinte metros desde parado y tres progresiones hasta el 90 %. Cien por cien, ninguna. Parece poco, y lo es a propósito: mañana deben poder bajar escaleras. La regla para parar es sencilla. Si alguien nota un pinchazo o que un muslo «tira», ha terminado, aunque diga que no es nada. Si el tiempo empeora dos veces seguidas, también. Los descansos no se recortan para sudar más: quien quiera sudar, que venga el jueves. Al final haría un relevo por equipos, porque es lo que recordarán.'},
resumen:['La velocidad máxima llega hacia la mitad de los 100 metros.','Reaccionar antes de 0,100 es nulo.','La velocidad es zancada por frecuencia.','En el 400 hay que repartir.','En el 4 x 100 se recibe sin mirar.','Los isquiotibiales se cuidan con fuerza y paciencia.'],
vocabulario:[['Tacos','Apoyos para la salida.'],['Tiempo de reacción','Lo que se tarda en empujar tras el disparo.'],['Testigo','Tubo que se pasan los relevistas.'],['Zona de entrega','Tramo donde se puede pasar el testigo.'],['Frecuencia','Número de pasos por segundo.']],
test:[
['¿Qué reacción se considera salida nula?',['Menos de 0,200','Menos de 0,100','Menos de 0,150'],1,'Nadie reacciona tan rápido.'],
['¿Qué ocurre en los últimos metros del 100?',['Todos pierden velocidad','Se acelera más','Se cambia de calle'],0,'Gana quien pierde menos.'],
['¿Cuánto mide la zona de entrega del 4 x 100?',['10 metros','20 metros','30 metros'],2,'Desde finales de 2017.'],
['¿Cómo se recibe en el 4 x 100?',['Mirando atrás','Sin mirar, tras la voz','Parado'],1,'Para no perder velocidad.'],
['¿Cuál es el récord de Bolt en 100?',['9,58','9,72','9,69'],0,'En Berlín, en 2009.'],
['¿Qué se lesiona más en velocidad?',['El hombro','La muñeca','La parte de atrás del muslo'],2,'Al ir a tope.']],
fuentes:[
['Wikipedia. 100 metros','https://en.wikipedia.org/wiki/100_metres'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics'],
['Wikipedia. Relevo 4 x 100','https://en.wikipedia.org/wiki/4_%C3%97_100_metres_relay']]})

ampliar('06.03',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué un vallista no salta?',
clave:'Porque saltar es perder tiempo en el aire. La valla se **pasa corriendo**: una zancada más larga, el tronco inclinado y el pie otra vez en el suelo cuanto antes. Entre valla y valla, el número de pasos es fijo, y de ahí sale todo.',
objetivos:['Distinguir vallas altas, 400 vallas y obstáculos.','Explicar el paso de la valla.','Entender el ritmo de pasos.','Conocer los récords de 2026.'],
requiere:['06.02'],abre:[],
desarrollo:[
{t:'Tres pruebas distintas',p:[{tabla:{cab:['Prueba','Vallas','Altura'],filas:[['110 hombres','10','1,067 m'],['100 mujeres','10','0,838 m'],['400 hombres','10','0,914 m'],['400 mujeres','10','0,762 m'],['3.000 obstáculos','28 y 7 rías','0,914 y 0,762 m']],pie:'Medidas de categoría absoluta, [^1] [^2].'}},'Tirar una valla **no está penalizado** si no se hace a propósito, pero frena.']},
{t:'El paso de la valla',p:['Se ataca desde unos **dos metros** antes y se cae poco más de uno después. La **pierna de ataque** sube con la rodilla y baja enseguida. La **de arrastre** pasa de lado, con la rodilla hacia la axila. El tronco se inclina para que la cadera apenas suba.','La señal de que va bien es que **la cabeza casi no cambia de altura**.']},
{t:'Tres pasos, siempre tres',p:['En las vallas cortas se dan **siete u ocho pasos** hasta la primera y **tres** entre las demás. No hay espacio para otra cosa. Quien llega demasiado rápido se echa encima de la valla y tiene que **acortar**. Por eso el buen vallista es velocista, pero con los pasos atados.']},
{t:'El 400 vallas',p:['Hay **35 metros** entre vallas. Los mejores hombres dan **trece pasos**; las mejores mujeres, catorce o quince. Cuando llega el cansancio hay que añadir uno o dos, y para eso conviene saber atacar **con las dos piernas**. Atacar con la izquierda ayuda en la curva, porque permite ir pegado a la cuerda.[^1]']},
{t:'Obstáculos: 3.000 metros con agua',p:['Las barreras son **fijas**: si tropiezas, te caes tú. Se pueden pisar o pasar por encima. En total son **28 barreras y siete rías**. La ría mide **3,66 metros** de lado y es más honda junto a la barrera.[^2] Pisar arriba y empujar lejos evita el frenazo y el agua fría.']},
{t:'2026, el año de las vallas',p:['Según la lista consultada, cayeron varios récords: **Ja\'Kobe Tharp** corrió los 110 en **12,75**; **Masai Russell**, los 100 en **12,09**; y **Alison dos Santos**, los 400 en **45,80**. El de mujeres en 400 sigue siendo de **Sydney McLaughlin-Levrone**, con **50,37**.[^3] En España, la referencia es **Asier Martínez**, campeón de Europa en 2022.']},
{t:'Aprender sin miedo',p:['Se empieza con vallas **bajas o de espuma** y poca distancia, para encontrar el ritmo antes que la altura. El golpe de tobillo y de rodilla es habitual. Quien falla por miedo suele frenar antes, y justo eso provoca la caída.']}],
debate:{probado:['Las vallas caen al golpearlas; los obstáculos, no.','Hay 35 metros entre vallas en el 400.','Entre vallas cortas se dan tres pasos.'],
discutido:[['¿Son demasiado bajas las vallas femeninas?',['En los 100 metros, las mejores apenas tienen que elevarse. Subirlas daría más peso a la técnica. En contra: aumentaría las lesiones y dejaría de ser comparable con el pasado.']],['¿Cuánto viene de las zapatillas y la pista?',['Las marcas han mejorado mucho desde 2021. También hay más entrenamiento específico. Nadie ha separado bien cada parte.']]]},
practica:{t:'Se para antes de cada valla',p:['Un chico de quince años es rápido, pero da pasitos antes de cada valla y salta muy alto.'],preguntas:[
['¿Qué problema hay debajo?',['Despega **demasiado cerca**, así que tiene que subir mucho. Y probablemente, miedo al golpe.']],
['¿Qué harías en una sesión?',['Vallas bajas de espuma con menos separación, y una cinta en el suelo a **dos metros** para despegar antes de ella.','Cuando el ritmo salga solo, subo la altura un punto. Nunca altura y distancia a la vez.']]]},
ejercicios:[
{p:'Entre vallas del 400 hay 35 metros. Una atleta da 15 pasos. ¿Cuánto mide de media cada uno?',r:2.33,u:'m',tol:.01,pista:'Divide.',sol:'35 / 15 = **2,33 metros**.'},
{p:'Un corredor de obstáculos hace 3.000 metros en 8 minutos y 20 segundos. ¿Qué ritmo por kilómetro es, en segundos?',r:166.7,u:'s',tol:.1,pista:'500 entre 3.',sol:'**166,7 segundos**, 2 minutos y 47 segundos por kilómetro.'},
{p:'Cada valla cuesta 0,06 segundos de más por mala técnica. En diez vallas, ¿cuánto se pierde?',r:.6,u:'s',tol:0,pista:'Multiplica.',sol:'**0,6 segundos**: la diferencia entre ganar y no pasar de serie.'}],
abierta:{p:'Describe a alguien que no ve la televisión cómo es una carrera de 110 vallas.',
rubrica:['Uso el ritmo y el sonido.','Explico un error y su efecto.','No uso palabras técnicas sin aclararlas.','Soy breve.'],
modelo:'Imagina ocho personas que corren en paralelo, cada una en su pasillo. A los trece metros hay una barrera que te llega por la cintura, luego nueve más, y todas a la misma distancia. Lo primero que notas es el ritmo. Suena a música: pam, pam, pam, silencio; pam, pam, pam, silencio. Los tres golpes son los pasos y el silencio es el cuerpo pasando por encima. Ocho ritmos casi iguales a la vez. Nadie parece saltar. Las cabezas van a la misma altura, como si fueran en un tren. De pronto uno roza la cuarta valla con el pie. No se cae, pero su silencio dura un poco más. Aterriza torcido, los tres pasos ya no le llegan y la quinta valla se le echa encima. En dos segundos ha pasado de primero a sexto. Eso es lo cruel de la prueba: un error pequeño no se queda donde ocurre, viaja contigo. Todo dura trece segundos. Al final se tiran con el pecho hacia delante, se oye la última valla que se balancea y nadie sabe quién ha ganado. Entonces todo el estadio mira la misma pantalla.'},
resumen:['Las vallas se pasan corriendo.','Entre vallas cortas se dan tres pasos.','En el 400 hay que decidir cuántos pasos aguantas.','Los obstáculos son fijos y hay una ría.','En 2026 cayeron varios récords de vallas.','Se aprende con vallas bajas y ritmo.'],
vocabulario:[['Pierna de ataque','La que pasa primero la valla.'],['Pierna de arrastre','La que pasa después, de lado.'],['Ría','Foso con agua tras una barrera.'],['Intervalo','Espacio entre dos vallas.'],['Despegue','Último apoyo antes de la valla.']],
test:[
['¿Cuántos pasos se dan entre vallas de 110?',['Cinco','Tres','Siete'],1,'El intervalo no permite más.'],
['¿Qué pasa si tiras una valla sin querer?',['Nada en el reglamento, pero pierdes tiempo','Te descalifican','Sumas un segundo'],0,'Las vallas caen hacia delante.'],
['¿Cuántas rías hay en los 3.000 obstáculos?',['28','Diez','Siete'],2,'Y 28 barreras.'],
['¿Qué ventaja da atacar con la izquierda en el 400?',['Se salta más alto','Se corre pegado a la cuerda en curva','Ninguna'],1,'El cuerpo se inclina hacia dentro.'],
['¿Quién tiene el récord femenino de 400 vallas?',['Sydney McLaughlin-Levrone','Masai Russell','Femke Bol'],0,'50,37 segundos.'],
['¿Qué indica una cabeza que sube mucho?',['Buena técnica','Más velocidad','Que se está saltando de más'],2,'Tiempo perdido en el aire.']],
fuentes:[
['Wikipedia. 400 metros vallas','https://en.wikipedia.org/wiki/400_metres_hurdles'],
['Wikipedia. 3.000 metros obstáculos','https://en.wikipedia.org/wiki/3000_metres_steeplechase'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.04',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué las finales son más lentas que los récords?',
clave:'Porque en una final nadie corre contra el reloj. Se corre contra **las demás personas**. Ir delante gasta más, así que muchas carreras empiezan despacio y se deciden en la última vuelta. En una reunión con **liebres** ocurre justo lo contrario.',
objetivos:['Situar las pruebas del 800 al 10.000.','Explicar una carrera táctica.','Entender qué es una liebre.','Calcular un parcial.'],
requiere:['06.01'],abre:['06.06'],
desarrollo:[
{t:'Las pruebas',p:['El **medio fondo** va del 800 al 3.000. El **fondo** en pista son el 5.000 y el 10.000, con doce vueltas y media y **25 vueltas**.[^1] El 800 femenino entró en los Juegos en **1928**, pero se retiró hasta **1960** con la excusa de que era demasiado para ellas.[^2]']},
{t:'El 800: un esprint que no se acaba',p:['Se sale por calles y se entra en la cuerda tras la primera curva. Casi todos corren la primera vuelta **más rápida** que la segunda. El récord de **David Rudisha**, 1.40,91, lo hizo **en cabeza de principio a fin** en la final olímpica de 2012, algo rarísimo.[^3]']},
{t:'El 1.500: ajedrez a 24 por hora',p:['Cabe todo: paso lento, codazos y una última vuelta brutal. Estar **encerrado** en la cuerda es el gran peligro: cuando alguien ataca, no puedes salir. Fermín Cacho ganó en Barcelona 1992 porque encontró un hueco por dentro. Récords: **3.26,00** de Hicham El Guerrouj y **3.48,68** de Faith Kipyegon.[^3]']},
{t:'El 5.000 y el 10.000',p:['Los mejores hacen los últimos 400 metros en menos de **55 segundos** después de media hora corriendo. Hay dos maneras de ganar: endurecer desde lejos para **quitar el sprint** a los rápidos o esperar y confiar en el propio. **Joshua Cheptegei** tiene los dos récords masculinos y **Beatrice Chebet**, los dos femeninos.[^3]']},
{t:'Liebres y luces',p:['Una **liebre** corre delante a un ritmo pactado y se retira. Está permitida en reuniones, no en campeonatos. Desde hace unos años, una fila de **luces** en el borde marca el ritmo previsto. Las dos cosas ayudan a repartir mejor el esfuerzo.']},
{t:'El aire también cuenta',p:['Ir detrás de alguien reduce la resistencia. A 24 km/h el ahorro es pequeño, pero en un 5.000 se nota. También cuesta menos **decidir**. Quien va primero lleva el viento y la responsabilidad.']},
{t:'Cómo se entrena',p:['Mucho kilómetro **suave**, algo de ritmo controlado y un poco de series rápidas. Las proporciones se explican en [[07.03]]. En el medio fondo se añade velocidad y fuerza. El error más común es hacer fuerte lo que debía ser suave: se llega cansado a los días importantes y se confunde estar agotado con haber entrenado bien.']}],
debate:{probado:['Las finales suelen ser más lentas que las reuniones con liebre.','Correr detrás reduce la resistencia del aire.','El 800 femenino desapareció de los Juegos durante décadas.'],
discutido:[['¿Estropean las luces las carreras?',['Ayudan al público a entender si va a caer un récord. Para otros convierten la carrera en una persecución de bombillas.']],['¿Qué valor tiene un récord con liebre?',['Casi todos los récords de fondo las han tenido. Hay quien pide contarlos aparte. Como en casi todo, lo importante es saber cómo se hicieron.']]]},
practica:{t:'Tu primera carrera de 1.500',p:['Has hecho 5 minutos y 30 segundos entrenando. Compites con doce personas y la salida va a ser rápida.'],preguntas:[
['¿Cómo la planteas?',['Parciales de unos **88 segundos por vuelta**. Salgo en medio, por la calle 2, y no me meto en la cuerda hasta que se calme.']],
['A falta de 300 metros vas encerrada. ¿Qué haces?',['Aflojar **un paso**, salir por fuera y cambiar fuerte. Empujar hacia los lados puede descalificarme.','La próxima vez me coloco antes: a falta de 500, ya por fuera.']]]},
ejercicios:[
{p:'El récord de Rudisha es 1.40,91. Si pasó los 400 en 49,28, ¿cuánto tardó en la segunda vuelta?',r:51.63,u:'s',tol:.01,pista:'100,91 menos el parcial.',sol:'100,91 - 49,28 = **51,63 segundos**.'},
{p:'Quieres correr 5.000 metros en 20 minutos. ¿Cuántos segundos por vuelta de 400?',r:96,u:'s',tol:0,pista:'1.200 entre 12,5.',sol:'**96 segundos**.'},
{p:'El récord masculino de 10.000 es 26.11,00. ¿Qué velocidad media es en km/h?',r:22.9,u:'km/h',tol:.05,pista:'10 entre 0,4364 horas.',sol:'1.571 segundos; 10.000 / 1.571 × 3,6 = **22,9 km/h**.'}],
abierta:{p:'Narra la última vuelta de una final inventada de 1.500 desde dentro de la cabeza de la que acaba cuarta.',
rubrica:['Se entiende la táctica.','Aparece un error concreto.','Hay cansancio físico creíble.','Acaba sin drama falso.'],
modelo:'Suena la campana y sigo tercera, que es donde quería estar. Lo malo es que estoy por dentro. Delante tengo a la keniana y a mi derecha, pegada, a la portuguesa. Me digo que en la contrarrecta se abrirá. Siempre se abre. Entonces la keniana cambia y la portuguesa se va con ella, y durante cuatro pasos me quedo mirando dos espaldas sin sitio para pasar. Cuatro pasos. Cuando salgo ya hay seis metros. Aprieto y los recupero en la curva, y me alegro, y eso también es un error, porque me he gastado ahí lo que iba a usar en la recta. A cien de meta las piernas dejan de ser mías. Los brazos todavía obedecen, así que pienso en los brazos. Me pasa alguien por fuera, no sé quién, un dorsal verde. Veo el bronce como se ve un autobús que se va. Cuarta. Cuatro minutos y cinco. En la zona mixta me preguntan si me ha faltado fuerza. Digo que no, que me ha faltado un metro a la derecha cuando sonó la campana. Mi entrenador se ríe. Lo apuntamos: a falta de quinientos, por fuera.'},
resumen:['En los campeonatos se corre contra rivales, no contra el reloj.','Quedarse encerrado cuesta medallas.','Las liebres ayudan a los récords.','El 10.000 son 25 vueltas.','Ir detrás ahorra algo de energía.','La mayor parte del entrenamiento es suave.'],
vocabulario:[['Liebre','Quien marca el ritmo y se retira.'],['Parcial','Tiempo de un tramo.'],['Encerrada','Sin sitio para adelantar.'],['Cambio','Aumento brusco de ritmo.'],['Campana','Aviso de la última vuelta.']],
test:[
['¿Dónde se permiten liebres?',['En los Juegos','En reuniones','En ningún sitio'],1,'En campeonatos no las hay.'],
['¿Cuántas vueltas tiene un 10.000?',['25','20','12 y media'],0,'En pista de 400.'],
['¿Qué riesgo tiene ir por la cuerda en un grupo?',['Correr más metros','Tener más viento','Quedarse encerrado'],2,'No puedes responder a un ataque.'],
['¿Qué tuvo de raro el récord de Rudisha?',['Fue bajo techo','Lideró toda la final olímpica','Llevó liebre'],1,'En Londres 2012.'],
['¿Por qué se dejó de correr el 800 femenino tras 1928?',['Por prejuicios sobre su esfuerzo','Por falta de pista','Por la guerra'],0,'Volvió en 1960.'],
['¿Cómo se quita el sprint a una rival rápida?',['Esperando','Saliendo despacio','Endureciendo desde lejos'],2,'Así llega cansada al final.']],
fuentes:[
['Wikipedia. 10.000 metros','https://en.wikipedia.org/wiki/10,000_metres'],
['Wikipedia. Medio fondo','https://en.wikipedia.org/wiki/Middle-distance_running'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.05',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se puede andar a 15 kilómetros por hora?',
clave:'Con dos reglas y mucha cadera. Siempre debe **parecer** que un pie toca el suelo, y la pierna que apoya tiene que estar **recta** hasta pasar por debajo del cuerpo. Dentro de eso, la gente de élite anda más rápido de lo que corre la mayoría.',
objetivos:['Explicar las dos reglas.','Saber cómo funcionan las tarjetas.','Conocer las nuevas distancias de 2026.','Apreciar la tradición española.'],
requiere:['06.01'],abre:[],
origen:[
'En la Inglaterra de los siglos XVIII y XIX se apostaba por ver quién andaba más lejos. De ahí salió una prueba de atletismo con reglas. Es olímpica desde principios del siglo XX. Las mujeres no entraron hasta **1992**, tras años de presión de las propias marchadoras.[^1]',
'España es una potencia. **Jordi Llopart** ganó en 1980 la **primera medalla olímpica del atletismo español**. Después llegaron Dani Plaza, oro en Barcelona 1992, Valentí Massana, Jesús Ángel García Bragado, Miguel Ángel López y **María Pérez**, oro en París 2024 en el relevo con Álvaro Martín.'],
hitos:[[1980,'Jordi Llopart, primera medalla olímpica del atletismo español.'],[1992,'Oro de Daniel Plaza y estreno femenino.'],[2021,'Últimos 50 kilómetros olímpicos.'],[2024,'Oro de Álvaro Martín y María Pérez en relevo mixto.'],[2026,'Nuevas distancias: medio maratón y maratón.']],
reglas:[
{t:'Contacto',p:['No puede verse que los dos pies estén en el aire. Se juzga **a simple vista**: en las fotos casi todos vuelan unos milisegundos, y eso no cuenta.[^1]']},
{t:'Rodilla bloqueada',p:['La pierna que avanza debe estar **estirada desde que toca el suelo** hasta que queda vertical. Si se dobla, es correr.']},
{t:'Paletas y tarjetas',p:['Los jueces enseñan una **paleta amarilla** como aviso. Si ven una falta clara, mandan una **tarjeta roja**. Con rojas de **tres jueces distintos**, descalificación.[^1] En muchas pruebas, antes hay que cumplir un tiempo en la **zona de penalización**. Un tablero enseña cuántas lleva cada cual.']},
{t:'Distancias desde 2026',p:['World Athletics cambió los 20 kilómetros por el **medio maratón** y los 35 por el **maratón**, desde el 1 de enero de **2026**.[^1] La idea es que el público pueda compararlo con las carreras populares.']}],
tecnica:[
{t:'La cadera',p:['Gira y baja hacia el lado libre. No es un adorno: **alarga el paso** sin levantar el cuerpo. Los pies caen casi en una misma línea.']},
{t:'Los brazos',p:['Doblados, bajos y rápidos. Si los hombros suben, el cuerpo sube con ellos y se pierde contacto. Los buenos parecen ir **sobre ruedas**.']}],
tactica:[
{t:'Llevar las tarjetas en la cabeza',p:['Con dos rojas no se puede atacar igual. Muchos bajan el ritmo para **limpiar la técnica** y vuelven después. En los últimos kilómetros el cansancio dobla rodillas y caen las descalificaciones.']},
{t:'Grupo y circuito',p:['Se compite en vueltas de uno o dos kilómetros, con puestos de agua y esponjas. En grupo hay menos viento, pero los jueces ven peor y se copian los errores del de al lado.']}],
competiciones:[
{n:'Juegos Olímpicos y Mundial',q:'Las grandes citas.',c:'Cada ciclo'},
{n:'Mundial por equipos',q:'En 2026, en Brasilia. Ganaron el medio maratón Francesco Fortunato y Kimberly García.[^2]',c:'Cada dos años'},
{n:'Campeonato de Europa',q:'En Birmingham 2026, cuatro medallas españolas en marcha.[^3]',c:'Cada dos años'}],
cifras:[
{n:'Rojas para la descalificación',v:'3',d:'De jueces distintos.',f:1},
{n:'Medallas españolas en marcha',v:'4 de 8',d:'En el Europeo de 2026.',f:3},
{n:'Récord masculino de medio maratón marcha',v:'1.20.34',d:'A casi 15,7 km/h.',f:4},
{n:'Entrada de las mujeres en los Juegos',v:'1992',d:'En Barcelona.',f:1}],
vigentes:[
{n:'Récord femenino de medio maratón marcha',v:'1.30.06',d:'María Pérez, Birmingham, agosto de 2026.',f:4,revisada:'2026-12-31'},
{n:'Récord masculino de maratón marcha',v:'2.55.14',d:'Masatora Kawano, octubre de 2026.',f:4,revisada:'2026-12-31'},
{n:'Campeón de Europa de medio maratón marcha',v:'Paul McGrath',d:'2026.',f:3,revisada:'2026-12-31'},
{n:'Campeona de Europa de medio maratón marcha',v:'María Pérez',d:'2026.',f:3,revisada:'2026-12-31'}],
practica:{t:'Un plan para quien no puede correr',p:['Un hombre de 58 años dejó de correr por dolor de rodilla. Anda media hora al día y le parece poco.',{nota:'Empieza con tramos de un minuto. Las espinillas se cargan mucho los primeros días. Si el dolor de rodilla aumenta o hay hinchazón, consulta. Zapatilla baja y flexible.'}],preguntas:[
['¿Le sirve la marcha?',['Puede servirle. Hay menos golpe que al correr y el corazón trabaja de verdad.[^1]']],
['¿Cómo empezaría?',['**Diez veces un minuto** de marcha y uno de paseo, dos días por semana. Sin pensar en la cadera: brazos doblados y paso corto.','A las cuatro semanas, tramos de tres minutos.']]]},
ejercicios:[
{p:'María Pérez hizo 21,0975 kilómetros en 1 hora, 30 minutos y 6 segundos. ¿Qué velocidad es?',r:14.05,u:'km/h',tol:.02,pista:'21,0975 entre 1,5017.',sol:'**14,05 km/h**, andando.'},
{p:'Un marchador da 200 pasos por minuto y avanza 250 metros por minuto. ¿Cuánto mide cada paso?',r:1.25,u:'m',tol:0,pista:'Divide.',sol:'250 / 200 = **1,25 metros**.'},
{p:'Una sanción de dos minutos en un ritmo de 4 minutos por kilómetro, ¿a cuántos metros equivale?',r:500,u:'m',tol:0,pista:'Medio kilómetro.',sol:'**500 metros**.'}],
abierta:{p:'Contesta con respeto a quien dice que la marcha «es ridícula».',
rubrica:['Admito por qué sorprende.','Explico la cadera con una razón.','Doy un dato comparable.','Cierro con una invitación.'],
modelo:'Entiendo la risa. La primera vez que la vi yo también pensé que les pasaba algo en la cadera. Luego un amigo me explicó el porqué. No pueden levantar los dos pies ni doblar la rodilla al apoyar, así que la única manera de alargar el paso es girar la pelvis. Lo que parece un contoneo es un motor. Después me dio un dato que me calló la boca. María Pérez hizo este verano un medio maratón marcha a catorce kilómetros por hora. En la carrera de mi barrio, corriendo, ganaría a casi todo el mundo. Y mientras lo hace hay jueces mirándole los pies, a ver si se equivoca. Imagina correr un examen de noventa minutos en el que no puedes despeinarte. Tampoco es una rareza de otros: buena parte de las medallas del atletismo español vienen de ahí, y salen de pueblos pequeños donde había un entrenador convencido. No te pido que te guste. Te propongo una prueba: intenta andar lo más rápido posible desde aquí hasta la farola, sin doblar la rodilla. Si llegas sin reírte y sin agujetas mañana, hablamos.'},
resumen:['Siempre debe verse un pie en el suelo.','La rodilla que apoya va recta.','Tres rojas de jueces distintos descalifican.','Desde 2026 se compite en medio maratón y maratón.','La cadera alarga el paso.','España tiene una tradición enorme.'],
vocabulario:[['Pérdida de contacto','Tener los dos pies en el aire a la vista.'],['Flexión','Doblar la rodilla de apoyo.'],['Paleta','Cartel de aviso del juez.'],['Tarjeta roja','Propuesta de descalificación.'],['Zona de penalización','Lugar donde se cumple un tiempo parado.']],
test:[
['¿Cómo juzgan los jueces el contacto?',['Con cámara lenta','A simple vista','Con sensores'],1,'Unos milisegundos de vuelo no se ven.'],
['¿Qué rodilla debe estar recta?',['La de la pierna que apoya','La de la que va en el aire','Ninguna'],0,'Hasta quedar vertical.'],
['¿Qué distancia sustituyó a los 20 kilómetros?',['El maratón','Los 10 kilómetros','El medio maratón'],2,'Desde 2026.'],
['¿Para qué sirve girar la cadera?',['Para la foto','Para alargar el paso','Para frenar'],1,'Sin elevar el cuerpo.'],
['¿Cuántas rojas descalifican?',['Tres','Una','Cinco'],0,'De tres jueces distintos.'],
['¿Quién ganó el Europeo femenino de medio maratón marcha en 2026?',['Kimberly García','Antonella Palmisano','María Pérez'],2,'Con récord del mundo.']],
fuentes:[
['Wikipedia. Marcha atlética','https://en.wikipedia.org/wiki/Racewalking'],
['Wikipedia. Mundial de marcha por equipos de 2026','https://en.wikipedia.org/wiki/2026_World_Athletics_Race_Walking_Team_Championships'],
['Wikipedia. España en el Europeo de 2026','https://en.wikipedia.org/wiki/Spain_at_the_2026_European_Athletics_Championships'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.06',{
tipo:'deporte',minutos:40,
pregunta:'¿Para qué sirve una carrera sin tiempos comparables?',
clave:'Para competir de verdad. En el **campo a través**, o cross, hay barro, cuestas y curvas, y cada circuito es distinto. Las marcas no significan nada: solo cuenta **el puesto**. Por eso se juntan atletas de 1.500 y de maratón en la misma salida.',
objetivos:['Explicar cómo se puntúa por equipos.','Saber adaptar el esfuerzo al terreno.','Conocer las grandes pruebas.','Preparar una primera carrera.'],
requiere:['06.04'],abre:[],
origen:[
'El cross nació en los colegios británicos del siglo XIX, a partir de un juego en el que unos dejaban un rastro de papeles y otros los perseguían por el campo. El primer campeonato nacional inglés fue en **1876**.[^1]',
'Fue olímpico entre 1912 y **1924**, cuando el calor y el mal recorrido de París dejaron a muchos corredores tirados. No ha vuelto. El **Mundial** se celebra desde **1973**, y Kenia y Etiopía lo dominan desde los ochenta. En España, los crosses de **Lasarte, Elgoibar, Atapuerca o Itálica** reúnen a los mejores cada invierno.'],
hitos:[[1876,'Primer campeonato inglés.'],[1912,'Cross en los Juegos de Estocolmo.'],[1924,'Última vez en los Juegos.'],[1973,'Primer Mundial con su nombre actual.'],[2017,'Aparece el relevo mixto en el Mundial.'],[2026,'Mundial en Tallahassee.']],
reglas:[
{t:'El recorrido',p:['Entre **3 y 12 kilómetros** por hierba, tierra o barro, en un circuito con vueltas de uno a dos kilómetros.[^1] Puede haber troncos, arena o rampas artificiales. No hay calles: se sale en una línea muy ancha y todo el mundo busca sitio en los primeros metros.']},
{t:'Por equipos',p:['Se suman **los puestos**: el primero suma uno, el segundo dos. Gana el equipo con **menos puntos**. Según la prueba cuentan cuatro, cinco o seis personas.[^1] El cuarto de un equipo puede valer más que el primero.']},
{t:'Desempate',p:['Si dos equipos empatan, suele ganar aquel cuyo **último corredor que puntúa** haya quedado mejor. Nadie puede relajarse.']}],
tecnica:[
{t:'Correr en barro',p:['Paso **corto y rápido**, pie plano y mirada a unos metros. Las zapatillas llevan **clavos** de 9 a 15 milímetros según el suelo. En las curvas resbaladizas se frena antes, no dentro.']},
{t:'Subir y bajar',p:['En cuesta se mantiene el **esfuerzo**, no el ritmo. Se empuja con los brazos. Al bajar, el cuerpo va perpendicular al suelo y se deja correr, sin clavar talones.']}],
tactica:[
{t:'Salir fuerte y calmarse',p:['Tras la salida, el camino se estrecha. Quien se queda atrás pierde segundos en **atascos**. Lo habitual es correr rápido 200 metros y bajar enseguida al ritmo propio.']},
{t:'Correr para el equipo',p:['Ir en pareja con un compañero ayuda a no rendirse. En los últimos 500 metros, adelantar a cinco personas son **cinco puntos** menos.']}],
competiciones:[
{n:'Mundial de Campo a Través',q:'En 2026 se corrió en Tallahassee, Estados Unidos.[^2]',c:'Cada dos años'},
{n:'Campeonato de Europa',q:'Con categorías sub-20 y sub-23.',c:'Cada diciembre'},
{n:'World Cross Country Tour',q:'Con varias pruebas en España.',c:'De otoño a primavera'},
{n:'Campeonato de España',q:'Por clubes y federaciones.',c:'Cada invierno'}],
cifras:[
{n:'Distancias habituales',v:'de 3 a 12 km',d:'Según la categoría.',f:1},
{n:'Participantes en el Mundial de 2026',v:'485',d:'De 52 federaciones.',f:2},
{n:'Primer campeonato inglés',v:'1876',d:'El más antiguo de un país.',f:1},
{n:'Ventaja de Kiplimo en 2026',v:'18 segundos',d:'28.18 frente a 28.36.',f:2}],
vigentes:[
{n:'Campeón del mundo',v:'Jacob Kiplimo',d:'Tallahassee 2026.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo',v:'Agnes Ngetich',d:'Tallahassee 2026.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo de relevo mixto',v:'Australia',d:'Tallahassee 2026.',f:2,revisada:'2026-12-31'}],
practica:{t:'El primer cross de tu vida',p:['Corres diez kilómetros en asfalto en 50 minutos. Te apuntas a un cross de seis con previsión de lluvia.',{nota:'Con frío y mojado, cámbiate de ropa nada más acabar. Revisa los tobillos si vienes de un esguince. Si no tienes clavos, mejor zapatillas de montaña que de asfalto.'}],preguntas:[
['¿Qué tiempo esperas?',['**Ninguno**. Puedo tardar un minuto más por kilómetro. Me guío por la respiración.']],
['¿Dónde haces el calentamiento?',['En el propio circuito: una vuelta trotando para ver dónde resbala y dónde se estrecha.','Y cuatro rectas rápidas, porque la salida no perdona.']]]},
ejercicios:[
{p:'Un equipo coloca a sus cuatro primeros en los puestos 3, 8, 11 y 20. ¿Cuántos puntos suma?',r:42,u:'puntos',tol:0,pista:'Suma.',sol:'3 + 8 + 11 + 20 = **42 puntos**.'},
{p:'El rival suma 1, 2, 15 y 27. ¿Por cuántos puntos pierde o gana?',r:3,u:'puntos',tol:0,pista:'Total 45.',sol:'45 frente a 42: **pierde por 3**, aunque tenga a los dos primeros.'},
{p:'Un circuito tiene 2 kilómetros con 30 metros de subida. En cinco vueltas, ¿cuántos metros se suben?',r:150,u:'m',tol:0,pista:'Multiplica.',sol:'**150 metros** en diez kilómetros.'}],
abierta:{p:'Propón cómo devolver el cross a los Juegos Olímpicos sin que parezca un pegote.',
rubrica:['Explico una razón deportiva.','Propongo formato y fecha.','Reconozco un problema real.','Pienso en el público.'],
modelo:'Lo llevaría a los Juegos de Invierno o a los de verano, pero con una condición: que sea por equipos. En las pruebas individuales ya sabemos quién corre mucho. Lo bonito del cross es que el cuarto de tu país decida la medalla. Mi formato sería un relevo mixto de cuatro personas, dos kilómetros cada una, en un circuito de un kilómetro dentro de un parque, con hierba, una subida y un tramo de arena. Dura veinticinco minutos y el público ve pasar la carrera ocho veces. El problema serio es el programa: los Juegos de verano están llenos y cada plaza nueva quita otra. Por eso usaría atletas que ya están allí, los del 1.500, el 5.000 y los obstáculos, sin cupo extra. También está el calor. En 1924 fue un desastre, así que lo pondría a las ocho de la mañana. En los de invierno tendría otra ventaja: entrarían países de África que hoy casi no participan. Me dirán que no hay nieve ni hielo. Es verdad. También hay barro, frío y piernas, y eso en invierno no desentona.'},
resumen:['En el cross cuenta el puesto, no la marca.','Por equipos gana quien suma menos.','El último que puntúa decide mucho.','En cuesta se mantiene el esfuerzo.','Salir rápido evita atascos.','Kiplimo y Ngetich ganaron el Mundial de 2026.'],
vocabulario:[['Cross','Campo a través.'],['Clavos','Puntas metálicas para agarrar.'],['Puntuar','Contar para el resultado del equipo.'],['Atasco','Retención cuando el camino se estrecha.'],['Relevo mixto','Equipo con hombres y mujeres.']],
test:[
['¿Cómo gana un equipo de cross?',['Con más puntos','Con la menor suma de puestos','Con el mejor individual'],1,'Cada puesto es un punto.'],
['¿Por qué no se comparan marcas?',['Cada circuito es distinto','No hay cronómetro','Está prohibido'],0,'Barro, cuestas y curvas.'],
['¿Cuándo fue olímpico por última vez?',['En 1912','En 1973','En 1924'],2,'En París.'],
['¿Qué se mantiene en una cuesta?',['La velocidad','El esfuerzo','La zancada larga'],1,'El ritmo bajará.'],
['¿Quién ganó el Mundial masculino de 2026?',['Jacob Kiplimo','Joshua Cheptegei','Berihu Aregawi'],0,'En Tallahassee.'],
['¿Por qué se sale rápido?',['Para batir el récord','Para calentar','Para evitar atascos'],2,'El camino se estrecha enseguida.']],
fuentes:[
['Wikipedia. Campo a través','https://en.wikipedia.org/wiki/Cross_country_running'],
['Wikipedia. Mundial de Campo a Través de 2026','https://en.wikipedia.org/wiki/2026_World_Athletics_Cross_Country_Championships']]})

ampliar('06.07',{
tipo:'tema',minutos:45,
pregunta:'¿Se puede pasar un listón sin que tu cuerpo pase de media por encima?',
clave:'Sí. Al arquearse, el **centro de gravedad** puede quedar por debajo del listón mientras cada parte del cuerpo pasa por encima. Eso logra el estilo Fosbury. En pértiga, la idea es otra: convertir la **velocidad de carrera** en altura usando un muelle larguísimo.',
objetivos:['Explicar el estilo Fosbury.','Entender la energía en la pértiga.','Leer un concurso de altura.','Resolver un empate.'],
requiere:['06.01'],abre:['06.11'],
desarrollo:[
{t:'Reglas comunes',p:['El listón sube poco a poco. Cada atleta elige **en qué altura empieza** y puede pasar turno. Tres fallos seguidos eliminan. En altura hay que despegar con **un solo pie**.[^1]','Si hay empate, gana quien tenga **menos fallos en la última altura** superada; después, menos fallos en total. Si siguen igual, pueden desempatar o **compartir** la victoria, como hicieron Tamberi y Barshim en Tokio.']},
{t:'La revolución de 1968',p:['Hasta entonces se pasaba boca abajo o de lado. **Dick Fosbury** ganó el oro en México **de espaldas**.[^1] Fue posible porque ya había colchonetas altas: antes se caía en arena. En pocos años casi todos lo copiaron. La canadiense **Debbie Brill** llegó a la misma idea por su cuenta.']},
{t:'El salto de altura por partes',p:[{pasos:[['Carrera en curva','ocho o diez pasos, los últimos inclinándose hacia dentro'],['Batida','pie exterior, firme y delante del cuerpo'],['Giro','la rodilla libre sube y ayuda a ponerse de espaldas'],['Arco','cadera arriba y, al final, piernas fuera']]},'La curva da el giro. Sin ella, el saltador **se tira hacia el listón** en lugar de subir.']},
{t:'La pértiga: un muelle',p:['Correr con ella, clavarla en el **cajetín** y doblarla. La pértiga guarda energía y la devuelve cuando el cuerpo ya está boca abajo. Las primeras eran de madera y **bambú**; en los años sesenta llegó la **fibra de vidrio** y las marcas se dispararon.[^2]','Quien corre más rápido puede usar una pértiga **más dura y más larga**.']},
{t:'Una cuenta sencilla',p:['La energía de la velocidad se convierte en altura: **v² / 2g**. A 10 metros por segundo son unos **5,1 metros**. Si sumas el metro largo que ya tiene el centro de gravedad y el empuje final de los brazos, salen alturas de seis metros.']},
{t:'Los récords',p:['**Javier Sotomayor** saltó 2,45 en Salamanca en **1993**. **Yaroslava Mahuchikh**, 2,10 en 2024, tras 37 años con la misma marca. En pértiga, **Armand Duplantis** ha ido centímetro a centímetro hasta **6,31** en marzo de 2026. El femenino, 5,06 de Yelena Isinbáyeva, es de 2009.[^3]']},
{t:'Seguridad',p:['La pértiga exige **colchoneta grande, cajetín protegido** y alguien que enseñe. Nunca se aprende solo. Se empieza agarrando abajo y cayendo en arena. Una pértiga demasiado dura te devuelve al pasillo; una demasiado blanda puede romperse.']}],
debate:{probado:['En el Fosbury el centro de gravedad puede pasar por debajo del listón.','La fibra permitió saltar mucho más con pértiga.','La altura alcanzable depende de la velocidad de carrera.'],
discutido:[['¿Subir el récord de centímetro en centímetro?',['Da primas y titulares cada vez, y mantiene viva la prueba. Otros querrían ver cuál es su techo de verdad un solo día.']],['¿Compartir el oro?',['Fue un gesto bonito entre amigos. Para otros, una final debe tener un ganador. El reglamento deja elegir.']]]},
practica:{t:'Leer una hoja de concurso',p:['Ana pasa 1,80 a la primera, 1,84 a la segunda y falla tres veces 1,87. Berta pasa 1,80 a la tercera, 1,84 a la primera y falla tres veces 1,87.'],preguntas:[
['¿Quién gana?',['**Berta**. Empatan en 1,84, y en esa altura ella no tuvo fallos.']],
['¿Y si las dos hubieran pasado 1,84 a la primera?',['Contaría el **total de fallos**: Ana tendría cero y Berta, dos. Ganaría Ana.','Por eso importa pasar las alturas fáciles a la primera.']]]},
ejercicios:[
{p:'Un pertiguista corre a 9,5 m/s. Con h = v² / (2 × 9,8), ¿cuántos metros sube su centro de gravedad?',r:4.6,u:'m',tol:.02,pista:'90,25 entre 19,6.',sol:'**4,60 metros**, a los que se suma la altura inicial.'},
{p:'¿Cuántos centímetros más que Sotomayor ha saltado Duplantis con la pértiga?',r:386,u:'cm',tol:0,pista:'631 - 245.',sol:'**386 centímetros**.'},
{p:'Una atleta mide 1,72 y salta 1,90. ¿Cuántos centímetros por encima de su cabeza?',r:18,u:'cm',tol:0,pista:'Resta.',sol:'**18 centímetros**.'}],
abierta:{p:'Cuenta la historia de Fosbury a un grupo de alumnos y saca una idea que no sea «cree en ti».',
rubrica:['Cuento los hechos con sencillez.','Explico el papel de la colchoneta.','Saco una idea menos obvia.','Propongo una prueba.'],
modelo:'Había un chico alto y más bien torpe al que no le salía el salto que enseñaban todos. En el instituto probó con una técnica antigua, la de tijera, y fue echando la espalda cada vez más atrás para no tirar el listón. No tuvo una revelación. Fue corrigiendo un fallo tras otro hasta que un día estaba pasando de espaldas. Los entrenadores le pedían que aprendiera el estilo correcto. En 1968 ganó los Juegos. Hasta aquí, la historia de siempre. Lo que más me interesa es otra cosa. Diez años antes habría acabado en el hospital, porque se caía en un montón de arena o de serrín. Su instituto acababa de comprar colchonetas de espuma. La idea era suya, pero la hizo posible un objeto que nadie inventó pensando en él. Me gusta porque cambia la pregunta. En lugar de «¿quién tiene talento?», podemos preguntar «¿qué se puede intentar ahora que antes era peligroso?». Os propongo algo. Pensad en una cosa que hacéis siempre igual y en qué material o herramienta nueva hay en el aula. Probad a cambiarla. Con colchoneta, por favor.'},
resumen:['En altura se despega con un pie.','El Fosbury pasa el cuerpo por partes.','La pértiga convierte velocidad en altura.','El empate se resuelve contando fallos.','Duplantis llegó a 6,31 en 2026.','La pértiga no se aprende sin entrenador.'],
vocabulario:[['Batida','Último apoyo antes de saltar.'],['Fosbury','Estilo de pasar el listón de espaldas.'],['Centro de gravedad','Punto medio del peso del cuerpo.'],['Cajetín','Hueco donde se clava la pértiga.'],['Nulo','Intento no válido.']],
test:[
['¿Con cuántos pies se despega en altura?',['Con dos','Con uno','Como se quiera'],1,'Lo dice el reglamento.'],
['¿Qué hizo posible el estilo Fosbury?',['Las colchonetas altas','Las zapatillas','El viento'],0,'Antes se caía en arena.'],
['¿De dónde sale la altura en pértiga?',['Del peso del atleta','Del material únicamente','De la velocidad de carrera'],2,'La pértiga la guarda y la devuelve.'],
['Empatan a altura. ¿Qué se mira primero?',['La edad','Los fallos en la última altura superada','El total de saltos'],1,'Después, el total de fallos.'],
['¿Cuál es el récord de Duplantis?',['6,31','6,14','5,06'],0,'De marzo de 2026.'],
['¿Para qué sirve la curva de carrera en altura?',['Para descansar','Para despistar','Para ayudar al giro y a subir'],2,'Evita tirarse al listón.']],
fuentes:[
['Wikipedia. Salto de altura','https://en.wikipedia.org/wiki/High_jump'],
['Wikipedia. Salto con pértiga','https://en.wikipedia.org/wiki/Pole_vault'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.08',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué el mejor saltador suele ser también un gran velocista?',
clave:'Porque la distancia depende sobre todo de **la velocidad en la tabla**. El salto apenas dura un segundo y el ángulo es bajo. En el triple pasa algo más: hay que tocar el suelo tres veces **sin dejar escapar** esa velocidad.',
objetivos:['Explicar carrera, batida, vuelo y caída.','Distinguir longitud y triple.','Saber cómo se mide y cuándo es nulo.','Entender la discusión sobre la tabla.'],
requiere:['06.02'],abre:['06.11'],
desarrollo:[
{t:'La tabla y la arena',p:['Se corre por un pasillo y se despega desde una tabla de **20 centímetros**.[^1] Pisar la línea de después es **nulo**. Se mide desde esa línea hasta la **marca más cercana** en la arena, aunque sea la de una mano. Por eso caer hacia atrás cuesta tanto.']},
{t:'Una carrera que siempre mide igual',p:['Son unos **veinte pasos**. Los atletas ponen una marca en el suelo y repiten la misma carrera cientos de veces. En los últimos dos pasos bajan un poco la cadera: el penúltimo es largo y el último, corto. Se llega a la tabla a **más de diez metros por segundo** en los mejores hombres.']},
{t:'El ángulo: menos del que crees',p:['En el colegio dicen que 45 grados es lo ideal. Un saltador sale a **veinte o menos**.[^1] Para subir más tendría que frenar, y perdería más de lo que gana.']},
{t:'En el aire',p:['Nada de lo que hagas cambia la trayectoria del cuerpo. Mover brazos y piernas, en **extensión o pedaleando**, sirve para no rotar hacia delante y llegar con los pies lejos.']},
{t:'El triple: salto, paso y salto',p:['El primero se cae **con el mismo pie** con el que se despegó; el segundo, con el otro; el tercero acaba en la arena.[^2] Cada apoyo soporta **muchas veces el peso** del cuerpo. Una buena referencia de reparto es:',{barras:{partes:['Primero','Segundo','Tercero'],filas:[['Equilibrado',[36,30,34]],['Fuerte al principio',[39,29,32]]],pie:'Porcentajes orientativos de dos estilos.'}},'Quien salta muy alto en el primero se hunde en el segundo.']},
{t:'Los récords y sus historias',p:['**Mike Powell** saltó **8,95** en Tokio en 1991 y superó los 8,90 de Bob Beamon en la altitud de México. El de mujeres, 7,52 de **Galina Chistyakova**, es de 1988. En triple, **Jonathan Edwards** hizo 18,29 en 1995 y **Yulimar Rojas**, 15,74 en 2022, bajo techo.[^3] Con más de **2 metros por segundo** de viento a favor no hay récord.']},
{t:'¿Quitar la tabla?',p:['En una final es normal que buena parte de los saltos sean nulos. World Athletics probó en 2025 una **zona de despegue de 40 centímetros** y medir desde donde se pisa de verdad.[^1] A muchos atletas no les gustó: dicen que acertar en la tabla es parte de la prueba.']}],
debate:{probado:['La velocidad de carrera es el factor que más pesa.','El ángulo de salida ronda los veinte grados.','El movimiento en el aire no alarga la parábola.'],
discutido:[['¿Zona amplia o tabla?',['Con zona hay menos nulos y más emoción. Con tabla se premia la precisión. Carl Lewis y otros campeones se opusieron con fuerza.']],['¿Volverá a caer el récord de Powell?',['Lleva más de 35 años. Hay saltadores muy rápidos, pero los más veloces ganan más dinero corriendo.']]]},
practica:{t:'Tres nulos y a casa',p:['Un juvenil hace nulo en sus tres saltos. Mide sus pasos en el calentamiento, pero en competición llega pasado.'],preguntas:[
['¿Qué le ocurre?',['Con los nervios **corre más** y cada paso se alarga unos centímetros. En veinte pasos son dos palmos.']],
['¿Qué harías en la próxima?',['Retrasar la marca **un pie** y pedirle un primer salto seguro, aunque salga desde detrás de la tabla.','Alguien se pone a la altura de la tabla y le dice dónde ha pisado.']]]},
ejercicios:[
{p:'Una atleta despega 12 centímetros antes de la línea y cae a 6,58 metros de donde despegó. ¿Cuánto le miden?',r:6.46,u:'m',tol:0,pista:'Resta.',sol:'6,58 - 0,12 = **6,46 metros**.'},
{p:'Un triple de 17,00 metros se reparte al 36, 30 y 34 %. ¿Cuánto mide el segundo salto?',r:5.1,u:'m',tol:0,pista:'17 × 0,30.',sol:'**5,10 metros**.'},
{p:'Cada paso se alarga 2 centímetros en una carrera de 20 pasos. ¿Cuántos centímetros te pasas?',r:40,u:'cm',tol:0,pista:'Multiplica.',sol:'**40 centímetros**: el doble del ancho de la tabla.'}],
abierta:{p:'¿Estás a favor de la zona de despegue? Escribe una carta a la federación.',
rubrica:['Describo el problema con un dato.','Presento el argumento contrario.','Propongo una prueba o solución.','Mantengo un tono respetuoso.'],
modelo:'Estimados responsables: les escribo como aficionada, no como experta. Entiendo el problema. El año pasado llevé a mi padre a ver una final y uno de cada tres saltos acabó con una bandera roja. Él preguntaba por qué no medían, si el chico había volado. Con una zona amplia lo habrían medido y todos habríamos disfrutado más. Dicho esto, no la pondría en los grandes campeonatos. Llegar a toda velocidad y clavar el pie en veinte centímetros es una de las cosas más difíciles que he visto. Si se quita, el salto se parece más a una carrera con final en la arena. Además, las marcas dejarían de compararse con las de los últimos cien años. Les propongo un término medio. Zona amplia en categorías infantiles y en reuniones callejeras, donde hay que enganchar a la gente y evitar que un niño se vaya a casa sin marca. Tabla de siempre en los Juegos. Y una mejora barata para todos: enseñar en pantalla la distancia real de cada nulo. Así mi padre sabría lo que se ha perdido, que también tiene su gracia. Un saludo.'},
resumen:['La distancia depende de la velocidad en la tabla.','El ángulo de salida es de unos veinte grados.','Se mide hasta la marca más cercana.','El triple va con el mismo pie, el otro y arena.','Viento superior a 2 m/s: no hay récord.','Se ha probado una zona amplia sin consenso.'],
vocabulario:[['Tabla','Franja desde la que se despega.'],['Nulo','Salto que no cuenta.'],['Talonamiento','Medida de la carrera de aproximación.'],['Batida','Apoyo de despegue.'],['Parábola','Curva que sigue el cuerpo en el aire.']],
test:[
['¿Qué influye más en la longitud?',['El color de la arena','La velocidad de carrera','Mover mucho los brazos'],1,'Es lo que más explica la distancia.'],
['¿Con qué ángulo se despega?',['Unos 20 grados','45 grados','60 grados'],0,'Subir más obligaría a frenar.'],
['En triple, ¿con qué pie se cae en el primer salto?',['Con los dos','Con el contrario','Con el mismo'],2,'El segundo cambia.'],
['¿Desde dónde se mide?',['Desde donde pisas','Desde la línea de la tabla','Desde el inicio del pasillo'],1,'Salvo en las pruebas con zona.'],
['¿Cuánto mide el récord de Powell?',['8,95','8,90','9,05'],0,'De 1991.'],
['¿Qué viento anula un récord?',['Más de 1 m/s','Más de 4 m/s','Más de 2 m/s'],2,'A favor.']],
fuentes:[
['Wikipedia. Salto de longitud','https://en.wikipedia.org/wiki/Long_jump'],
['Wikipedia. Triple salto','https://en.wikipedia.org/wiki/Triple_jump'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.09',{
tipo:'tema',minutos:45,
pregunta:'¿Qué vuela más lejos con viento en contra?',
clave:'El **disco**. Se comporta como un ala, y un poco de viento de cara lo sostiene. El **peso**, en cambio, es una bola que solo obedece a la velocidad con la que sale. Los dos se lanzan desde un círculo pequeño y los dos empiezan **en las piernas**.',
objetivos:['Explicar las reglas del círculo.','Comparar las dos técnicas del peso.','Entender por qué planea el disco.','Lanzar sin riesgo para nadie.'],
requiere:['06.01'],abre:['06.10','06.11'],
desarrollo:[
{t:'Medidas',p:[{tabla:{cab:['','Peso','Disco'],filas:[['Hombres','7,26 kg','2 kg'],['Mujeres','4 kg','1 kg'],['Círculo','2,135 m','2,50 m'],['Récord masculino','23,56 m','75,56 m'],['Récord femenino','22,63 m','76,80 m']],pie:'Medidas, [^1] [^2]. Récords, [^3].'}},'Hay que salir por **la mitad de atrás** del círculo, cuando el artefacto ya ha caído. Pisar el borde de arriba es nulo.']},
{t:'El peso se empuja',p:['Va apoyado **en el cuello** y no puede bajar ni ir por detrás de los hombros. Por eso no se dice «tirar»: el brazo solo termina lo que han hecho las piernas y la cadera.']},
{t:'Desplazamiento o giro',p:['**Parry O\'Brien** empezó en 1951 a salir **de espaldas** y deslizarse en línea recta. En los setenta, **Aleksandr Barýshnikov** popularizó el **giro**, parecido al del disco.[^1] El giro acelera durante más recorrido, pero es más inestable. Hoy lo usan casi todos los mejores hombres y cada vez más mujeres.','**Ryan Crouser**, con una variante propia, llegó a **23,56** en 2023.']},
{t:'El disco se mece',p:['Se coge con las puntas de los dedos y sale por el **índice**, girando. Ese giro lo mantiene estable. El lanzador da **una vuelta y media** dentro del círculo. El brazo va **retrasado**, como el final de un látigo.[^2]']},
{t:'Por qué ayuda el viento en contra',p:['El aire que llega de frente pasa por encima y por debajo del disco y lo **empuja hacia arriba**. Si el ángulo es bueno, planea más. Muchas grandes marcas recientes se han hecho en **Ramona, en Oklahoma**, un campo abierto y ventoso. Allí **Mykolas Alekna** lanzó 75,56 en abril de **2025**.[^3]','En el disco **no hay límite de viento** para los récords, al contrario que en longitud.']},
{t:'Récords bajo sospecha',p:['Las marcas femeninas son de **1987 y 1988**: Lisóvskaya en peso y Reinsch en disco.[^3] Son años de dopaje organizado en varios países. No hay prueba que permita borrarlas, pero nadie se ha acercado en décadas. Conviene decirlo sin acusar a una persona concreta.']},
{t:'Seguridad',p:['El disco se lanza desde una **jaula** y nadie cruza el sector. Nunca se recoge un artefacto **mientras otra persona lanza**. El peso se devuelve andando, no rodando. Las lesiones típicas son de dedos, hombro y espalda, casi siempre por lanzar fuerte en frío.']}],
debate:{probado:['El disco aprovecha un viento moderado en contra.','El peso debe empujarse desde el cuello.','El giro acelera el peso durante más recorrido.'],
discutido:[['¿Habría que poner límite de viento al disco?',['Si la longitud lo tiene, parece lógico. Pero aquí el viento que ayuda es el de cara, depende del ángulo y medirlo es difícil.']],['¿Vale más un récord en un estadio que en un campo elegido por su viento?',['La regla no distingue. Muchos aficionados sí.']]]},
practica:{t:'La clase que lanza con el brazo',p:['En un instituto, todos lanzan el peso como una pelota y se quejan del codo.',{nota:'Cambia el peso por un balón medicinal de uno o dos kilos. Todos detrás de la línea y una sola voz para lanzar y para recoger. Dolor en el codo: se para.'}],preguntas:[
['¿Qué corriges?',['El codo debe ir **detrás de la bola**, empujando, y la bola pegada al cuello. «Manos sucias, cuello sucio».']],
['¿Cómo enseñas a usar las piernas?',['Lanzando desde parados, luego con las rodillas dobladas y luego de espaldas. Ellos mismos ven que **cada paso añade metros**.']]]},
ejercicios:[
{p:'El peso masculino es de 7,26 kilos y el femenino de 4. ¿Cuántas veces más pesa el primero?',r:1.82,u:'veces',tol:.01,pista:'Divide.',sol:'7,26 / 4 = **1,82 veces**.'},
{p:'Sin aire, el alcance a 45 grados es v² / 9,8. Con un peso a 14 m/s, ¿cuántos metros son, sin contar la altura de salida?',r:20,u:'m',tol:0,pista:'196 entre 9,8.',sol:'**20 metros**. La altura de la mano añade algo más de uno.'},
{p:'Y si la velocidad sube un 5 %, ¿cuántos metros son?',r:22.05,u:'m',tol:.02,pista:'14,7 al cuadrado.',sol:'216,09 / 9,8 = **22,05 metros**. Un 5 % de velocidad da un 10 % de distancia.'}],
abierta:{p:'Explica a un grupo de chicas de trece años por qué merece la pena probar los lanzamientos.',
rubrica:['Evito hablar de su cuerpo.','Cuento algo atractivo y cierto.','Respondo a un miedo habitual.','Termino con una actividad.'],
modelo:'Os voy a contar por qué a mí me engancharon. En una carrera sabes enseguida cómo vas respecto a las demás. En el disco estás sola en un círculo, y cuando sale bien lo notas en la mano antes de que caiga. No hace falta que nadie te diga nada. También es un deporte en el que se aprende mucho en poco tiempo. En una tarde vais a pasar de que se os caiga a los pies a verlo girar. Algunas pensaréis que esto es para gente muy fuerte. La fuerza ayuda, claro, pero las que mejor empiezan suelen ser las que bailan, porque lo difícil es girar sin perder el equilibrio. Otras pensaréis que os van a mirar. Lo entiendo. Por eso hoy lanzamos todas a la vez, en fila, y nadie mide. Vamos a empezar con aros viejos, sin discos. Cogéis el aro, dais una vuelta despacio y lo soltáis para que aterrice plano. Plano, no lejos. Cuando lo consigáis tres veces, me decís y os doy uno de verdad. Y si no os gusta, habréis pasado una tarde lanzando cosas, que tampoco está mal.'},
resumen:['El peso se empuja y el disco se mece.','La fuerza empieza en las piernas.','Hay dos técnicas de peso: desplazamiento y giro.','El viento de cara puede ayudar al disco.','Los récords femeninos son de los años ochenta.','Se recoge cuando nadie lanza.'],
vocabulario:[['Artefacto','Objeto que se lanza.'],['Contenedor','Borde delantero del círculo de peso.'],['Sector','Zona donde debe caer.'],['Jaula','Red que protege alrededor del círculo.'],['Planear','Sostenerse en el aire gracias a la forma.']],
test:[
['¿Qué viento puede ayudar al disco?',['De espaldas fuerte','De cara moderado','Ninguno'],1,'Lo sostiene como a un ala.'],
['¿Dónde debe ir la bola de peso antes de lanzar?',['Pegada al cuello','Detrás de la cabeza','A la altura de la cintura'],0,'Si no, es nulo.'],
['¿Quién empezó a lanzar el peso de espaldas?',['Ryan Crouser','Mykolas Alekna','Parry O\'Brien'],2,'En 1951.'],
['¿Cuántas vueltas da el lanzador de disco?',['Tres o cuatro','Una y media','Ninguna'],1,'Dentro del círculo.'],
['¿Cuándo se sale del círculo?',['Cuando ha caído el artefacto','Nada más soltar','Cuando quieras'],0,'Y por la mitad de atrás.'],
['¿Cuál es el récord masculino de peso?',['22,63','75,56','23,56'],2,'De Ryan Crouser.']],
fuentes:[
['Wikipedia. Lanzamiento de peso','https://en.wikipedia.org/wiki/Shot_put'],
['Wikipedia. Lanzamiento de disco','https://en.wikipedia.org/wiki/Discus_throw'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.10',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué se cambió la jabalina para que volara menos?',
clave:'Porque ya no cabía en el estadio. En 1984 alguien lanzó **104,80 metros**. Dos años después se adelantó el centro de gravedad para que cayera antes y de punta. El **martillo** tiene el problema opuesto: casi no planea, pero sale con una fuerza enorme y hay que encerrarlo.',
objetivos:['Explicar el cambio de la jabalina.','Describir la técnica de las dos pruebas.','Entender la velocidad del martillo.','Conocer las normas de seguridad.'],
requiere:['06.09'],abre:['06.11'],
desarrollo:[
{t:'La jabalina',p:['La de hombres pesa **800 gramos** y mide entre 2,6 y 2,7 metros. La de mujeres, **600 gramos** y unos 2,2.[^1] Se lanza por encima del hombro, tras una carrera, desde detrás de un arco. El lanzamiento vale si **la punta toca primero** el suelo dentro del sector, de casi 29 grados. No hace falta que se clave.']},
{t:'1986: bajarle las alas',p:['El alemán oriental **Uwe Hohn** pasó de cien metros y los jueces tenían otro problema: muchas jabalinas caían **planas** y se discutía si valían. Se movió el **centro de gravedad hacia delante** en los hombres en 1986 y en las mujeres en 1999. Los récords se pusieron a cero.[^1]','Con el modelo nuevo, **Jan Železný** lanzó **98,48** en 1996 y **Barbora Špotáková**, 72,28 en 2008.[^2]']},
{t:'El brazo llega el último',p:['Se corre con la jabalina alta, se hacen unos **pasos cruzados** y se planta la pierna de delante, recta. El cuerpo se frena de golpe y la energía sube: cadera, hombro, codo y mano. La jabalina debe salir **en línea con su punta**. Si va torcida, vibra y cae.']},
{t:'El martillo',p:['Es una **bola con un cable** y un asa, de hasta **1,22 metros**. Pesa como el peso: 7,26 kilos y 4.[^3] Tras dos volteos con los brazos, el atleta gira **tres o cuatro veces** sobre talón y punta. Los brazos no tiran: van largos, como cuerdas.','En cada vuelta la bola va más rápida. El lanzador se sienta hacia atrás para aguantar un tirón de **cientos de kilos**.']},
{t:'Los récords del martillo',p:['El masculino, 86,74 de **Yuri Sedij**, es de **1986**. El femenino, 82,98 de **Anita Włodarczyk**, de 2016.[^2] La prueba femenina no fue olímpica hasta el año 2000. Hoy, el canadiense **Ethan Katzberg** es la gran figura masculina.']},
{t:'Una jaula de diez metros',p:['Un martillo que se escapa puede matar. La jaula se cerró y se elevó hasta **diez metros** por norma en 2004.[^3] Aun así, los jueces y el público nunca se sitúan en la prolongación de la red. Con la jabalina, todo el mundo la mira **hasta que cae** y se transporta siempre en vertical.']},
{t:'El precio en el cuerpo',p:['La jabalina castiga **codo y hombro**, igual que el lanzamiento en béisbol. El martillo, la espalda. Se cuida con técnica, con fuerza general y sin lanzar al máximo más de uno o dos días por semana.']}],
debate:{probado:['La jabalina masculina se rediseñó en 1986.','Un lanzamiento vale si la punta toca primero.','El martillo gana velocidad en cada giro.'],
discutido:[['¿Fue justo borrar el récord de Hohn?',['Era otra herramienta y no se podía comparar. Él lo vivió como una pérdida. Hoy figura como el récord «eterno».']],['¿Por qué se ve tan poco el martillo?',['Muchas veces se lanza en un campo aparte, por seguridad y para no dañar el césped. Eso le quita público, y sin público hay menos dinero.']]]},
practica:{t:'Un día de lanzamientos en el colegio',p:['Una profesora quiere enseñar jabalina a treinta alumnos de doce años en un campo de fútbol.',{nota:'Solo material escolar de goma o espuma. Una línea de lanzamiento, todos del mismo lado, y nadie recoge hasta oír la señal. Las puntas se llevan hacia abajo.'}],preguntas:[
['¿Cómo organiza el grupo?',['En **oleadas de diez**: lanzan a la vez, esperan y recogen andando. Los otros observan una sola cosa.']],
['¿Qué técnica enseña primero?',['Lanzar **parados**, con el codo alto y mirando al frente. Después tres pasos. La carrera completa puede esperar un año.']]]},
ejercicios:[
{p:'¿Cuántos metros hay entre el lanzamiento de Hohn y el récord actual?',r:6.32,u:'m',tol:0,pista:'104,80 - 98,48.',sol:'**6,32 metros**. Con jabalinas distintas.'},
{p:'Un martillo da la última vuelta en 0,45 segundos con un radio de 1,8 metros. ¿Qué velocidad lleva? Usa π = 3,14.',r:25.1,u:'m/s',tol:.1,pista:'2 × π × 1,8 entre 0,45.',sol:'11,3 / 0,45 = **25,1 m/s**, unos 90 km/h.'},
{p:'La fuerza para mantenerlo es m · v² / r. Con 7,26 kilos, 25 m/s y 1,8 metros, ¿cuántos newtons son?',r:2521,u:'N',tol:5,pista:'7,26 × 625 / 1,8.',sol:'**2.521 newtons**, como sostener unos 257 kilos.'}],
abierta:{p:'El ayuntamiento quiere quitar la jaula de martillo para hacer un aparcamiento. Escribe una alegación.',
rubrica:['Reconozco la necesidad del barrio.','Doy datos de uso inventados pero razonables y marcados.','Propongo alternativa.','Cuido el tono.'],
modelo:'Señora alcaldesa: le escribo en nombre de un grupo pequeño, y lo digo de entrada. Somos once personas las que usamos la jaula, entre ellas cuatro chicas de instituto. Los datos son de nuestro cuaderno, de este curso, en un club inventado para este ejercicio. Entiendo que faltan plazas y que once personas parecen pocas al lado de ochenta coches. Solo quiero que se sepa qué se pierde. Para lanzar hace falta una red de diez metros y un campo cerrado. La siguiente jaula está a noventa kilómetros, así que no es que vayamos a entrenar peor: dejaremos de entrenar. La chica que ha ido este año al campeonato de España no tiene coche ni edad para conducir. Le propongo una alternativa. El solar detrás del depósito tiene el tamaño justo y hoy está vacío. Nosotros pondríamos las horas para desmontar y montar la red. El ayuntamiento, el camión y el cemento del círculo. Con eso salen el aparcamiento y el martillo. Si no puede ser, le pido al menos que nos lo diga antes del verano, para buscar sitio. Gracias por leerla entera.'},
resumen:['La jabalina se rediseñó porque volaba demasiado.','Cuenta si la punta toca primero.','El brazo es lo último que actúa.','El martillo acelera en tres o cuatro giros.','La jaula protege a todo el mundo.','Hohn lanzó 104,80 con el modelo antiguo.'],
vocabulario:[['Pasos cruzados','Últimos pasos de la carrera de jabalina.'],['Volteo','Vuelta del martillo por encima de la cabeza antes de girar.'],['Asa','Parte que se agarra del martillo.'],['Centro de gravedad','Punto donde se equilibra un objeto.'],['Sector','Zona válida de caída.']],
test:[
['¿Qué se cambió en la jabalina en 1986?',['El color','El centro de gravedad','La longitud del pasillo'],1,'Para que cayera antes y de punta.'],
['¿Debe clavarse la jabalina?',['No, basta con que toque primero la punta','Sí, siempre','Solo en los Juegos'],0,'Y caer dentro del sector.'],
['¿Cuántos giros da un lanzador de martillo?',['Uno','Uno y medio','Tres o cuatro'],2,'Ganando velocidad.'],
['¿Cuánto lanzó Uwe Hohn?',['98,48','104,80','86,74'],1,'En 1984.'],
['¿Cómo van los brazos en el martillo?',['Largos','Doblados','Uno suelto'],0,'Así el radio es mayor.'],
['¿Cómo se transporta una jabalina?',['Horizontal al hombro','Arrastrándola','En vertical'],2,'Para no herir a nadie.']],
fuentes:[
['Wikipedia. Lanzamiento de jabalina','https://en.wikipedia.org/wiki/Javelin_throw'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics'],
['Wikipedia. Lanzamiento de martillo','https://en.wikipedia.org/wiki/Hammer_throw']]})

ampliar('06.11',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo se suman segundos, metros y centímetros?',
clave:'Convirtiéndolos en **puntos** con una fórmula para cada prueba. El **decatlón** tiene diez pruebas y el **heptatlón**, siete, siempre en dos días. No gana quien es el mejor en algo, sino quien **no tiene un agujero** en nada.',
objetivos:['Recordar el orden de las pruebas.','Usar la fórmula de puntos.','Decidir dónde conviene mejorar.','Entender la resistencia mental que exige.'],
requiere:['06.03','06.07','06.08','06.09','06.10'],abre:[],
desarrollo:[
{t:'Un invento griego y otro moderno',p:['Los antiguos ya tenían un **pentatlón**: longitud, disco, jabalina, carrera y lucha. El decatlón moderno llegó a los Juegos en **Estocolmo 1912**. Lo ganó **Jim Thorpe**, a quien el rey de Suecia llamó el mejor atleta del mundo.[^1] De ahí viene el apodo. El heptatlón es olímpico desde **1984**.[^2]']},
{t:'El programa',p:[{tabla:{cab:['','Primer día','Segundo día'],filas:[['Decatlón','100, longitud, peso, altura, 400','110 vallas, disco, pértiga, jabalina, 1.500'],['Heptatlón','100 vallas, altura, peso, 200','Longitud, jabalina, 800']],pie:'Orden oficial, [^1] [^2].'}},'Las jornadas duran muchas horas. Se come entre pruebas, se vuelve a calentar **cinco veces** y se duerme mal. Entre los participantes hay mucha camaradería: comparten sombra, agua y consejos durante dos días, y al acabar el 1.500 suelen dar juntos la vuelta de honor.']},
{t:'Las fórmulas',p:['En las carreras: **A × (B - tiempo) elevado a C**. En los concursos: **A × (marca - B) elevado a C**. Por ejemplo, en los 100 metros es 25,4347 × (18 - t) elevado a 1,81. Correr en 10,50 da unos **975 puntos**. En longitud, 7,50 metros dan unos **935**.','Como C es mayor que uno, los puntos **crecen cada vez más** al acercarse a una marca excelente.']},
{t:'Dónde entrenar',p:['Hay que preguntar: «¿Dónde gano más puntos **por cada mes** de trabajo?». Bajar una décima en 100 metros cuesta mucho. Aprender a pasar medio metro más en pértiga puede dar **más de cien puntos** en menos tiempo. Las pruebas técnicas suelen ser la hucha.']},
{t:'El cuerpo intermedio',p:['Hace falta peso para lanzar y ligereza para saltar. El decatleta es un **compromiso**. Por eso, casi siempre el 1.500 final es lento para un corredor y heroico para alguien de noventa kilos.']},
{t:'Empezar de cero cada hora',p:['Un nulo en longitud o un mal peso puede hundirte. La habilidad más valiosa es **cerrar la prueba anterior**. En tres intentos hay que marcar algo: un cero en una prueba acaba con cualquier opción.']},
{t:'Los récords',p:['**Kevin Mayer** sumó **9.126** puntos en 2018, en Talence, semanas después de quedarse sin marca en la longitud del Europeo. **Jackie Joyner-Kersee** logró **7.291** en heptatlón en 1988.[^3] En viento hay una excepción: se mira la **media** de las pruebas afectadas.[^4]']}],
debate:{probado:['Cada prueba tiene su propia fórmula.','El heptatlón es olímpico desde 1984.','Un cero en una prueba impide luchar por la victoria.'],
discutido:[['¿Favorecen las tablas a los velocistas?',['La velocidad cuenta en carreras, longitud y pértiga. Varios estudios han visto que los lanzadores puros lo tienen peor. Cambiar las fórmulas rompería la comparación con el pasado.']],['¿Decatlón para mujeres?',['Existe y tiene récord, pero no es olímpico. Quienes lo piden dicen que siete pruebas ya no se justifican. Otros temen perder la historia del heptatlón.']]]},
practica:{t:'Un plan de invierno',p:['Una heptatleta tiene 13,9 en vallas, 1,62 en altura y 28 metros en jabalina. Solo puede trabajar a fondo dos pruebas.'],preguntas:[
['¿Cuáles eliges?',['**Jabalina** y altura. En jabalina parte de muy abajo y la técnica rinde pronto. La altura cuenta unos 12 o 13 puntos por centímetro.']],
['¿Y qué haces con las demás?',['**Mantenerlas** con una sesión corta. Bajar en cinco para subir en dos sería un mal negocio.']]]},
ejercicios:[
{p:'Con la fórmula 25,4347 × (18 - t)^1,81, ¿cuántos puntos da correr en 11,00 segundos?',r:861,u:'puntos',tol:1,pista:'7 elevado a 1,81 es 33,85.',sol:'25,4347 × 33,85 = **861 puntos**, quitando los decimales.'},
{p:'Un decatleta suma 7.450 puntos en nueve pruebas y necesita 8.100. ¿Cuántos debe lograr en el 1.500?',r:650,u:'puntos',tol:0,pista:'Resta.',sol:'**650 puntos**.'},
{p:'El récord de Mayer es 9.126. ¿Cuál es la media por prueba?',r:912.6,u:'puntos',tol:0,pista:'Entre diez.',sol:'**912,6 puntos**.'}],
abierta:{p:'Inventa un «pentatlón de la vida diaria» con una tabla de puntos justa.',
rubrica:['Las cinco pruebas son distintas.','Explico cómo convierto resultados en puntos.','Evito que una prueba decida todo.','Señalo un defecto de mi sistema.'],
modelo:'Mis cinco pruebas: subir cuatro pisos, llevar dos bolsas cien metros, hacer una tortilla, aparcar en hueco estrecho y montar una estantería. Cada una mide algo diferente: piernas, fuerza, cocina, precisión y paciencia. Para puntuar no uso segundos sueltos. En cada prueba fijo dos marcas: la que haría alguien que empieza, que vale cien puntos, y la que haría alguien muy bueno, que vale mil. Lo de en medio se reparte en línea recta. En la escalera, noventa segundos son cien puntos y treinta, mil. En la tortilla no hay reloj: tres personas la prueban y dan de uno a diez. Así un minuto en la estantería no pesa más que un minuto en la escalera. Para que nadie gane solo por piernas, ninguna prueba puede dar más de mil. El defecto lo he descubierto probándolo con mi familia. Mi madre sacó diez en la tortilla y mi hermano un siete, y eso son trescientos puntos, más de lo que él podía recuperar en la escalera. La tabla parecía neutral y no lo era. En el decatlón de verdad pasa lo mismo, y por eso llevan un siglo discutiendo las fórmulas.'},
resumen:['Cada marca se convierte en puntos.','El decatlón tiene diez pruebas y el heptatlón siete.','Las pruebas técnicas dan puntos rápido.','Hay que olvidar la prueba anterior.','Un cero es casi definitivo.','Los récords son 9.126 y 7.291.'],
vocabulario:[['Decatlón','Diez pruebas en dos días.'],['Heptatlón','Siete pruebas en dos días.'],['Tabla de puntuación','Fórmulas que dan puntos.'],['Compromiso','Equilibrio entre cualidades opuestas.'],['Pentatlón','Combinada de cinco pruebas.']],
test:[
['¿Con qué prueba acaba el decatlón?',['Con la jabalina','Con el 1.500','Con los 400'],1,'Tras dos días de esfuerzo.'],
['¿Cuántas pruebas tiene el heptatlón?',['Siete','Cinco','Diez'],0,'Cuatro el primer día y tres el segundo.'],
['¿Por qué se usan fórmulas?',['Para alargar la prueba','Para complicar','Para sumar cosas distintas'],2,'Segundos y metros no se pueden sumar.'],
['¿Dónde se gana a menudo más con menos tiempo?',['En los 100 metros','En las pruebas técnicas','En el calentamiento'],1,'Por ejemplo, la pértiga.'],
['¿Quién tiene el récord de decatlón?',['Kevin Mayer','Jim Thorpe','Ryan Crouser'],0,'9.126 puntos.'],
['¿Qué pasa si haces tres nulos en longitud?',['Repites','Te dan la media','Cero puntos en esa prueba'],2,'Se acabaron las opciones de ganar.']],
fuentes:[
['Wikipedia. Decatlón','https://en.wikipedia.org/wiki/Decathlon'],
['Wikipedia. Heptatlón','https://en.wikipedia.org/wiki/Heptathlon'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics'],
['Wikipedia. El viento en las marcas','https://en.wikipedia.org/wiki/Wind_assistance']]})

ampliar('06.12',{
tipo:'tema',minutos:50,
pregunta:'¿Corremos más o han cambiado las zapatillas?',
clave:'Las dos cosas, y cuesta separarlas. Un récord depende de la persona, pero también del **viento, la altitud, el calzado, las liebres y el cronómetro**. Las reglas intentan que no gane la suerte. Nunca lo consiguen del todo.',
objetivos:['Saber qué se exige para homologar un récord.','Explicar el efecto del viento y la altitud.','Entender qué hacen las zapatillas con placa.','Leer una marca con sentido crítico.'],
requiere:['06.02','06.08'],abre:[],
desarrollo:[
{t:'Homologar',p:['Un récord no vale hasta que se revisa. Se pide pista medida, jueces, cronometraje automático, **control antidopaje**, viento dentro del límite y calzado autorizado. En ruta hace falta un recorrido medido, sin demasiada bajada y con la salida y la meta no muy separadas.']},
{t:'El viento',p:['A favor, el límite es de **2 metros por segundo** en 100, 200, vallas cortas, longitud y triple.[^1] Con más, la marca sirve para ganar, pero no para el récord. En **200 metros** el viento de la recta ayuda y el de la curva no se mide igual. En 400 o más no se mira, porque se compensa al dar la vuelta.','En 2022, **Tobi Amusan** corrió los 100 vallas en 12,06 con 2,5 de viento: no contó.[^1]']},
{t:'La altitud',p:['Arriba hay **menos aire**: menos resistencia y menos oxígeno. Ayuda a velocistas y saltadores y perjudica al fondo. En **México 1968**, a 2.240 metros, Bob Beamon saltó 8,90 y los fondistas sufrieron. Las marcas a más de 1.000 metros se señalan, pero son válidas.']},
{t:'Las zapatillas',p:['En **2016** aparecieron modelos con **espuma muy elástica y placa de carbono**. Los tres primeros del maratón olímpico las llevaban. En 2019 llegaron a la pista.[^2] La espuma devuelve más energía que las anteriores. Los estudios hablan de un ahorro medio de alrededor del **cuatro por ciento**, con grandes diferencias entre personas.','El reglamento limita el **grosor** de la suela, permite una sola placa y pide que el modelo esté aprobado. En pista, la suela máxima es de **20 milímetros**; en ruta, de **40**.']},
{t:'El maratón por debajo de dos horas',p:['El 26 de abril de **2026**, en Londres, **Sabastian Sawe** corrió en **1.59.30**, récord homologado.[^3] En 2019, Eliud Kipchoge lo había hecho en 1.59.40, pero con equipos de liebres que se turnaban y sin rivales: **no era una carrera**. Ese contraste enseña para qué sirven las reglas.']},
{t:'Cronometrar',p:['Hoy se usa una cámara que fotografía **una sola línea**, la meta, miles de veces por segundo. Cuenta el **torso**, no la cabeza ni el brazo. Los tiempos manuales de antes salían unas **dos décimas** mejores de lo real, porque la persona reacciona tarde al disparo.']},
{t:'Mujeres: dos récords de maratón',p:['Se guardan dos marcas: con hombres en carrera, **2.09.56** de Ruth Chepng\'etich en 2024, y solo mujeres, **2.15.41** de Tigst Assefa en 2026.[^4] La razón es que los hombres pueden hacer de liebre. Chepng\'etich fue **sancionada por dopaje** en 2025 por una muestra posterior, y la marca sigue en la lista. Otra vez, un número no cuenta toda la historia.']}],
debate:{probado:['El viento a favor mejora las marcas de velocidad.','La altitud ayuda al esprint y perjudica al fondo.','Las zapatillas con placa y espuma nueva reducen el gasto de media.'],
discutido:[['¿Separar récords antes y después de las nuevas zapatillas?',['Haría más justa la comparación. Pero también cambiaron la pista sintética, la dieta y el dinero. ¿Dónde pondríamos la raya?']],['¿Borrar récords sospechosos?',['En 2017 se propuso anular los anteriores a 2005. Protestaron atletas que nunca dieron positivo. No se aprobó.']]]},
practica:{t:'Comparar dos marcas',p:['Julia corre 100 metros en 11,40 con +1,9 de viento. Nerea, en 11,45 con -0,8. Las dos a nivel del mar.'],preguntas:[
['¿Quién ha corrido mejor?',['Probablemente **Nerea**. Un metro por segundo de viento vale unas cinco o seis centésimas a este nivel, y entre ellas hay 2,7.']],
['¿Y quién sale por delante en la lista?',['**Julia**, porque su marca es legal. La lista ordena tiempos, no méritos.','Por eso conviene mirar siempre el numerito entre paréntesis.']]]},
ejercicios:[
{p:'Si cada metro por segundo a favor ayuda 0,055 segundos, ¿cuánto sería 11,40 con +1,9 en aire quieto?',r:11.5,u:'s',tol:.01,pista:'1,9 × 0,055.',sol:'11,40 + 0,10 = **11,50 segundos**, aproximadamente.'},
{p:'Sawe corrió 42,195 kilómetros en 1.59.30. ¿Qué ritmo por kilómetro es, en segundos?',r:169.9,u:'s',tol:.2,pista:'7.170 entre 42,195.',sol:'**169,9 segundos**: 2 minutos y 50 segundos por kilómetro.'},
{p:'Una mejora del 2 % en un maratón de 3 horas, ¿cuántos minutos son?',r:3.6,u:'min',tol:0,pista:'180 × 0,02.',sol:'**3,6 minutos**.'}],
abierta:{p:'Un amigo popular duda si gastar 250 euros en zapatillas con placa. Aconséjale.',
rubrica:['Pregunto por su objetivo.','Explico qué puede esperar.','Menciono el riesgo de lesión.','Doy prioridad a algo más barato.'],
modelo:'Antes de nada, dime para qué las quieres. Si es para hacer tu primer maratón, no las compres todavía. Si es para bajar de tres horas después de quince maratones, hablamos. Lo que puedes esperar es una mejora pequeña y variable. La media que se publica es de gente muy entrenada y corriendo rápido; a tu ritmo puede ser menos, y a algunas personas no les hace nada. Además duran poco: cuando la espuma se aplasta, se acabó el milagro. Hay otra cosa que me preocupa más. Son altas y blandas, y la placa cambia cómo trabaja el pie. Si te las pones el día de la carrera sin haberlas usado, puedes acabar con un dolor nuevo. Si al final las compras, úsalas en cuatro o cinco entrenamientos rápidos antes. Ahora, mi consejo de verdad. Con esos 250 euros te pagas un trimestre en un club, donde te enseñarán a repartir el ritmo. El año pasado perdiste nueve minutos en los últimos ocho kilómetros por salir como un cohete. Ninguna zapatilla te devuelve nueve minutos. Y si después del club sigues queriéndolas, te acompaño a probarlas.'},
resumen:['Un récord necesita homologación.','El límite de viento es de 2 m/s a favor.','La altitud ayuda al esprint y perjudica al fondo.','Las zapatillas modernas ahorran energía, no a todos igual.','Sawe bajó de dos horas en una carrera oficial en 2026.','Una marca se lee con su contexto.'],
vocabulario:[['Homologar','Aceptar oficialmente una marca.'],['Anemómetro','Aparato que mide el viento.'],['Placa de carbono','Lámina rígida dentro de la suela.'],['Foto de llegada','Imagen que decide el orden y el tiempo.'],['Economía de carrera','Energía que gastas a una velocidad.']],
vigentes:[
{n:'Maratón masculino',v:'1.59.30',d:'Sabastian Sawe, Londres, 26 de abril de 2026.',f:4,revisada:'2026-12-31'},
{n:'Maratón femenino, carrera mixta',v:'2.09.56',d:'Ruth Chepng\'etich, Chicago, 2024.',f:4,revisada:'2026-12-31'},
{n:'Maratón femenino, solo mujeres',v:'2.15.41',d:'Tigst Assefa, Londres, 2026.',f:4,revisada:'2026-12-31'}],
test:[
['¿Cuál es el límite de viento para un récord de 100?',['1 m/s','2 m/s','4 m/s'],1,'A favor.'],
['¿A quién perjudica la altitud?',['A los fondistas','A los velocistas','A los saltadores'],0,'Hay menos oxígeno.'],
['¿Por qué no fue récord el 1.59.40 de Kipchoge?',['Por doparse','Por el calor','Porque no era una carrera con las reglas normales'],2,'Las liebres se turnaban.'],
['¿Qué parte del cuerpo marca la llegada?',['La cabeza','El torso','El pie'],1,'Por eso se echan hacia delante.'],
['¿Cuándo aparecieron las zapatillas con placa de carbono y espuma nueva?',['En 2016','En 1968','En 2024'],0,'En el maratón olímpico de Río.'],
['¿Por qué hay dos récords femeninos de maratón?',['Por la edad','Por la altitud','Porque correr con hombres puede ayudar'],2,'Pueden hacer de liebre.']],
fuentes:[
['Wikipedia. El viento en las marcas','https://en.wikipedia.org/wiki/Wind_assistance'],
['Wikipedia. Zapatillas con placa de carbono','https://en.wikipedia.org/wiki/Super_shoes'],
['Marathon Handbook (2026). Homologados los récords de Sawe y Assefa','https://marathonhandbook.com/sawe-assefa-marathon-world-records-ratified/'],
['Wikipedia. Récords del mundo de atletismo','https://en.wikipedia.org/wiki/List_of_world_records_in_athletics']]})

ampliar('06.13',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué un salto mortal perfecto puede perder contra otro con un fallo?',
clave:'Porque se suman dos notas: **lo difícil** que es el ejercicio y **lo bien** que se hace. Un ejercicio fácil sin errores tiene un techo bajo. La gimnasia artística es decidir cuánto riesgo cabe antes de que los errores se lo coman.',
objetivos:['Conocer los aparatos de cada rama.','Entender las competiciones.','Seguir una rotación.','Hablar de la salud de quienes la practican.'],
requiere:[],abre:['06.14','06.17'],
origen:[
'Nació en la Alemania del siglo XIX. **Friedrich Ludwig Jahn**, profesor y militar, diseñó la barra fija y las paralelas para preparar cuerpos fuertes.[^1] Estuvo en los Juegos de **1896** solo con hombres. Las mujeres entraron por equipos en **1928** y con el programa actual en los años cincuenta.',
'En Montreal 1976, **Nadia Comăneci**, con 14 años, recibió el primer **10** olímpico. El marcador no estaba preparado y enseñó «1,00». España tiene dos grandes nombres: **Gervasio Deferr**, tres veces medallista olímpico, y **Ray Zapata**, plata en suelo en Tokio. **Simone Biles** es la gimnasta más premiada de la historia.'],
hitos:[[1896,'En los primeros Juegos modernos.'],[1903,'Primer Mundial.'],[1928,'Primera prueba olímpica femenina.'],[1976,'El primer 10 olímpico, de Nadia Comăneci.'],[1997,'Edad mínima de 16 años.'],[2001,'La mesa sustituye al potro en salto.'],[2006,'Desaparece el 10 como nota máxima.'],[2026,'Mundial en Rotterdam.']],
reglas:[
{t:'Los aparatos',p:[{tabla:{cab:['Hombres','Mujeres'],filas:[['Suelo','Salto'],['Caballo con arcos','Barras asimétricas'],['Anillas','Barra de equilibrio'],['Salto','Suelo con música'],['Paralelas',''],['Barra fija','']],pie:'Orden olímpico de cada rama.'}}]},
{t:'Las competiciones',p:['Tras la **clasificación** vienen la final por equipos, la **individual completa**, con todos los aparatos, y las finales **por aparatos**, con ocho gimnastas. Como máximo entran dos personas por país en cada final individual.']},
{t:'La nota',p:['**Dificultad más ejecución, menos penalizaciones.** La dificultad suma lo que haces. La ejecución parte de **diez** y baja con cada error. Una caída cuesta **un punto**. Todo el detalle está en [[06.17]].']},
{t:'Edad',p:['Para competir en categoría absoluta hay que cumplir **16 años** en el año, desde **1997**.[^1] La norma quería frenar la presión sobre niñas cada vez más pequeñas.']}],
tecnica:[
{t:'La forma básica',p:['Todo empieza en dos posturas: **hueco**, con el abdomen apretado, y **arco**. Del paso rápido de una a otra salen los balanceos y los mortales. Por eso se repiten cientos de veces en el suelo antes de tocar un aparato.']},
{t:'Aterrizar',p:['Clavar la caída es llegar y **no mover los pies**. Las rodillas se doblan un poco para absorber el golpe, que puede superar diez veces el peso del cuerpo.']}],
tactica:[
{t:'El orden del equipo',p:['Se pone primero a quien **no falla** y al final a quien tiene más dificultad. En finales por equipos suelen competir tres y **contar los tres**: no hay red.']},
{t:'Ajustar el ejercicio',p:['Si los rivales fallan, se puede quitar un elemento arriesgado. Decidirlo en el momento exige tener **dos versiones** ensayadas.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'El gran escaparate.',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'En 2026, en Rotterdam, y en 2027, en Chengdu.[^2]',c:'Casi todos los años'},
{n:'Campeonato de Europa',q:'Por equipos en años pares.',c:'Cada año'},
{n:'Copa del Mundo',q:'Por aparatos.',c:'Cada temporada'}],
cifras:[
{n:'Superficie de suelo',v:'12 x 12 m',d:'Con muelles o espuma debajo.',f:1},
{n:'Altura de las anillas',v:'5,8 m',d:'El punto de donde cuelgan.',f:1},
{n:'Edad mínima',v:'16 años',d:'Desde 1997.',f:1},
{n:'Ejercicio de suelo masculino',v:'de 60 a 70 segundos',d:'Sin música.',f:1}],
vigentes:[
{n:'Campeón del mundo individual',v:'Daiki Hashimoto',d:'Rotterdam 2026.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo individual',v:'Skye Blakely',d:'Rotterdam 2026.',f:2,revisada:'2026-12-31'},
{n:'Campeones del mundo por equipos',v:'Japón y China',d:'2026. Hombres y mujeres, en ese orden.',f:2,revisada:'2026-12-31'}],
practica:{t:'Elegir un club',p:['Una niña de siete años quiere hacer gimnasia. Un club promete «resultados en un año» y no deja mirar los entrenamientos.',{nota:'Desconfía de los entrenamientos a puerta cerrada, de los comentarios sobre el peso y de estirar con dolor hasta llorar. Si una menor cuenta algo así, se la escucha y se avisa. Puedes llamar al 116 111, el teléfono de ayuda a la infancia.'}],preguntas:[
['¿Qué pides antes de apuntarla?',['Ver una clase, saber quién entrena y con qué título, y si tienen **protocolo de protección** a menores.']],
['¿Qué es una buena señal?',['Que las niñas se rían, que haya ratos de juego y que quien dice «me duele» **pare sin castigo**.']]]},
ejercicios:[
{p:'Dificultad 5,8 y ejecución 8,35, con 0,1 de penalización. ¿Qué nota es?',r:14.05,u:'puntos',tol:0,pista:'Suma y resta.',sol:'5,8 + 8,35 - 0,1 = **14,05**.'},
{p:'Otra gimnasta tiene 6,4 de dificultad y 9,0 de ejecución, pero se cae una vez. ¿Qué nota saca?',r:14.4,u:'puntos',tol:0,pista:'La caída resta un punto.',sol:'6,4 + 8,0 = **14,4**. Gana, aun con caída.'},
{p:'Un gimnasta suma 84,9 en los seis aparatos. ¿Cuál es su media?',r:14.15,u:'puntos',tol:0,pista:'Entre seis.',sol:'**14,15 puntos**.'}],
abierta:{p:'Una federación inventada quiere subir la edad mínima a 18 años. Da tu opinión.',
rubrica:['Explico qué se quiere proteger.','Menciono un efecto no buscado.','Hablo de lo que ocurre antes de los 16.','Propongo algo más.'],
modelo:'Estoy a favor de subirla, pero no creo que arregle el problema. Lo que se quiere proteger está claro: que una chica de dieciséis años no compita en un Mundial con una espalda de cuarenta y una presión que no aguantaría un adulto. Dos años más dan tiempo a crecer, a estudiar y a aprender a decir que no. Además, hoy vemos a mujeres de veinticinco ganando, así que nadie puede decir que el cuerpo adulto no sirve. Mi duda es qué pasa antes. Si la edad sube y el entrenamiento a los nueve años sigue siendo de treinta horas, solo habremos cambiado la fecha de la foto. Incluso puede ser peor, porque serán dos años más de espera con la misma carga. Por eso lo juntaría con tres medidas. Un límite de horas por edad, con inspecciones sin avisar. Padres y madres que puedan entrar siempre. Y un médico que no cobre del club. Sin eso, la norma sirve para dormir tranquilos en los despachos. También escucharía a las gimnastas de ahora. Algunas dirán que les quitamos su mejor momento, y merecen una respuesta, no un folleto.'},
resumen:['Hay seis aparatos masculinos y cuatro femeninos.','La nota suma dificultad y ejecución.','Una caída cuesta un punto.','La edad mínima es de 16 años.','El primer 10 olímpico fue de Comăneci.','Hashimoto y Blakely ganaron el Mundial de 2026.'],
vocabulario:[['Aparato','Cada una de las pruebas.'],['Rotación','Turno en un aparato.'],['Clavar','Aterrizar sin mover los pies.'],['Individual completo','Suma de todos los aparatos.'],['Salida','Último elemento, con el que se baja del aparato.']],
test:[
['¿Cuántos aparatos tiene la rama femenina?',['Seis','Cuatro','Cinco'],1,'Salto, asimétricas, barra y suelo.'],
['¿Cuánto cuesta una caída?',['Un punto','Medio punto','Tres décimas'],0,'De la ejecución.'],
['¿Quién recibió el primer 10 olímpico?',['Simone Biles','Larisa Latýnina','Nadia Comăneci'],2,'En Montreal 1976.'],
['¿En qué suelo hay música?',['En el masculino','En el femenino','En los dos'],1,'El masculino no la lleva.'],
['¿Cuál es la edad mínima internacional?',['16 años','14 años','18 años'],0,'Desde 1997.'],
['¿Qué aparato es solo masculino?',['El salto','El suelo','Las anillas'],2,'También caballo, paralelas y barra fija.']],
fuentes:[
['Wikipedia. Gimnasia artística','https://en.wikipedia.org/wiki/Artistic_gymnastics'],
['Wikipedia. Mundial de Gimnasia Artística de 2026','https://en.wikipedia.org/wiki/2026_World_Artistic_Gymnastics_Championships']]})

ampliar('06.14',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué casi todos los gimnastas son bajos?',
clave:'Porque girar es más fácil si el peso está cerca del eje. Un cuerpo pequeño **rota antes** y necesita menos fuerza para sostenerse. Con esa idea se entiende casi todo: encogerse para dar más vueltas, estirarse para frenar y soltar la barra **en el momento justo**.',
objetivos:['Explicar cómo se controla un giro.','Reconocer lo esencial de cada aparato.','Entender por qué los elementos llevan apellidos.','Ver un ejercicio con criterio.'],
requiere:['06.13'],abre:['06.17'],
desarrollo:[
{t:'Girar: cerrar y abrir',p:['En el aire no se puede ganar giro: se lleva el que tenías al despegar. Lo que sí puedes es **repartirlo**. Encogido, das vueltas más rápido. Estirado, más despacio. Por eso un mortal **en plancha** vale más que uno agrupado: cuesta mucho más completarlo.']},
{t:'El suelo y el salto',p:['En suelo, la energía viene de la **carrera y la rondada**: el cuerpo llega de espaldas y el suelo elástico la devuelve. En salto hay unos **25 metros** de carrera, trampolín, apoyo de manos en la **mesa** y vuelo. La mesa sustituyó al potro en **2001**, tras varios accidentes graves.[^1]','La familia **Yurchenko** entra con rondada sobre el trampolín y de espaldas a la mesa.']},
{t:'Anillas, paralelas y caballo',p:['En las **anillas**, los cables no deben moverse. El **cristo** se sostiene con los brazos en cruz: cuanto más largos, más difícil. En el **caballo** solo tocan las manos y las piernas dibujan círculos. Es donde más se caen los hombres. En las **paralelas** se combinan vuelos y apoyos.']},
{t:'Barra fija y asimétricas',p:['Todo es un péndulo. El cuerpo se alarga al bajar y **se encoge al subir** para ganar velocidad. En las **sueltas** se abandona la barra, se gira y se vuelve a coger. Si se suelta unas centésimas tarde, se cae encima; pronto, se aleja.']},
{t:'La barra de equilibrio',p:['Mide **cinco metros de largo y diez centímetros de ancho**, a 1,25 del suelo. Es uno de los cuatro aparatos femeninos.[^3] El ejercicio dura un máximo de noventa segundos. Los pies hacen de ojos. Un desequilibrio con el brazo o la pierna cuesta décimas, y una caída, un punto entero.']},
{t:'Elementos con apellido',p:['Cuando alguien hace por primera vez un elemento en una gran competición, **lleva su nombre** en el código.[^2] Hay un Comăneci, varios Biles, un Zapata y un Deltchev. Si se considera demasiado peligroso, puede **prohibirse**, como el salto Thomas, que acababa rodando sobre el cuello.']},
{t:'Cómo mirar un ejercicio',p:['No intentes contar mortales. Fíjate en tres cosas: **piernas juntas, puntas estiradas y caída quieta**. Con eso acertarás más de lo que crees. Después pregunta si se ha arriesgado más que la anterior.']}],
debate:{probado:['Encoger el cuerpo acelera el giro.','Los elementos nuevos reciben el nombre de quien los estrena.','La mesa de salto sustituyó al potro por seguridad.'],
discutido:[['¿Se puntúan poco los elementos más peligrosos?',['A Biles le dieron menos valor del esperado por alguno. La federación no quería animar a copiarla. Ella respondió que los hacía porque podía.']],['¿Se ha perdido la parte artística?',['Muchos echan de menos la danza de los setenta. Otros recuerdan que también había menos dificultad y menos igualdad de cuerpos.']]]},
practica:{t:'La voltereta que marea',p:['Una adulta que empieza clases se marea y cae de lado al hacer la voltereta hacia delante.',{nota:'Colchoneta, y la nuca nunca apoya peso: se rueda sobre la parte alta de la espalda. Si hay problemas de cervicales, no se hace sin consultarlo.'}],preguntas:[
['¿Por qué cae de lado?',['Empuja más **con una mano** y se abre demasiado pronto. El cuerpo se estira y deja de rodar.']],
['¿Cómo lo arreglas?',['Una **cuña** inclinada para tener inercia y la consigna «mírate el ombligo hasta que toquen los pies». Tres repeticiones y descanso, por el mareo.']]]},
ejercicios:[
{p:'Agrupada, una gimnasta gira a 2,5 vueltas por segundo. Si está 0,8 segundos en el aire, ¿cuántas vueltas completa?',r:2,u:'vueltas',tol:0,pista:'Multiplica.',sol:'2,5 × 0,8 = **2 vueltas**.'},
{p:'Para estar 1 segundo en el aire, subiendo y bajando igual, ¿hasta qué altura hay que elevarse? h = 9,8 × 0,5² / 2.',r:1.225,u:'m',tol:.01,pista:'Medio segundo de subida.',sol:'**1,23 metros**.'},
{p:'La barra mide 5 metros por 10 centímetros. ¿Cuántos metros cuadrados son?',r:.5,u:'m²',tol:0,pista:'5 × 0,10.',sol:'**0,5 m²**, la mitad de una mesa pequeña.'}],
abierta:{p:'Describe un ejercicio de barra de equilibrio para una persona ciega que te acompaña.',
rubrica:['Describo el espacio antes que la acción.','Uso el sonido y comparaciones.','Doy la emoción sin exagerar.','Digo el resultado con claridad.'],
modelo:'Está subida a una viga más estrecha que tu mano abierta, a la altura de mi cintura. La viga es larga como un coche grande. Ahora está quieta, con los brazos arriba. ¿Has oído ese golpe seco? Ha dado una voltereta hacia atrás sin apoyar las manos y ha caído con los dos pies en la viga. Otro golpe: lo ha repetido. Ese crujido es la madera. Espera, se ha inclinado. Ha levantado una pierna y ha movido un brazo como quien va en un autobús que frena. No se ha caído. El público ha hecho «uh», ¿lo has oído? Ahora camina de puntillas, muy despacio, casi baila. Está ganando tiempo para respirar. Queda la salida. Se va al extremo, la gente se calla. Corre tres pasos, da dos volteretas seguidas en el aire y cae en la colchoneta. Ese golpe blando era ella. Ha dado un pasito a un lado, muy pequeño. Sonríe y se tapa la cara. Le han puesto un trece y medio. Va segunda. El tambaleo del medio le ha costado unas tres décimas y la primera le saca dos.'},
resumen:['El giro se decide al despegar y se reparte en el aire.','Encogerse acelera y estirarse frena.','En la barra fija hay que soltar a tiempo.','La barra de equilibrio mide diez centímetros de ancho.','Los elementos nuevos llevan el nombre de quien los hace.','Mira piernas, puntas y caída.'],
vocabulario:[['Agrupado','Con rodillas y cadera dobladas.'],['Plancha','Con el cuerpo estirado.'],['Carpa','Doblado por la cadera con piernas rectas.'],['Suelta','Dejar la barra y volver a cogerla.'],['Cristo','Brazos en cruz en las anillas.'],['Rondada','Entrada que termina de espaldas.']],
test:[
['¿Cómo se gira más rápido en el aire?',['Estirándose','Encogiéndose','Moviendo los pies'],1,'El peso se acerca al eje.'],
['¿Cuánto mide de ancho la barra de equilibrio?',['10 centímetros','25 centímetros','5 centímetros'],0,'Y cinco metros de largo.'],
['¿Qué sustituyó al potro en 2001?',['El trampolín','Las paralelas','La mesa de salto'],2,'Por seguridad.'],
['¿De quién toma el nombre un elemento nuevo?',['Del entrenador','De quien lo hace primero en una gran cita','Del país'],1,'Queda en el código.'],
['¿Por qué puede prohibirse un elemento?',['Porque es peligroso','Porque es feo','Porque es fácil'],0,'Como el salto Thomas.'],
['¿Dónde se sostiene el cristo?',['En las paralelas','En el caballo','En las anillas'],2,'Con los brazos en cruz.']],
fuentes:[
['Wikipedia. El salto en gimnasia','https://en.wikipedia.org/wiki/Vault_(gymnastics)'],
['Wikipedia. El código de puntuación','https://en.wikipedia.org/wiki/Code_of_Points_(artistic_gymnastics)'],
['Wikipedia. Gimnasia artística','https://en.wikipedia.org/wiki/Artistic_gymnastics']]})

ampliar('06.15',{
tipo:'deporte',minutos:45,
pregunta:'¿Qué hace más difícil a una cinta que a una pelota?',
clave:'Que no se queda quieta. En la **gimnasia rítmica** el cuerpo y el aparato deben moverse a la vez, con música, sin que nada se pare. Se lanza a ocho metros, se da una voltereta y se recoge **sin mirar**. Todo sobre un tapiz de trece metros.',
objetivos:['Reconocer los aparatos.','Distinguir individual y conjunto.','Explicar qué se puntúa.','Conocer la historia española.'],
requiere:[],abre:['06.17'],
origen:[
'Viene de la danza, de la gimnasia sueca y de los métodos de expresión del siglo XIX. En la **Unión Soviética** se convirtió en deporte: la primera competición fue en Leningrado en **1939**.[^1] El primer Mundial se celebró en **Budapest en 1963**.',
'Es olímpica desde **1984**, y los conjuntos, desde **1996**.[^1] En aquel estreno ganó **España**: Marta Baldó, Nuria Cabanillas, Estela Giménez, Lorena Guréndez, Tania Lamarca y Estíbaliz Martínez, las «Niñas de Oro». **Almudena Cid** llegó a cuatro finales olímpicas. En **2026** el conjunto español volvió a ser **campeón del mundo** en la prueba completa.[^2]'],
hitos:[[1939,'Primera competición, en Leningrado.'],[1963,'Primer Mundial.'],[1984,'Entra en los Juegos.'],[1996,'Oro olímpico de España en conjuntos.'],[2016,'Plata española en Río.'],[2026,'España, campeona del mundo de conjuntos en Fráncfort.']],
reglas:[
{t:'Los aparatos',p:['**Aro, pelota, mazas y cinta.** La cuerda se usa sobre todo en categorías de base. La federación decide cada ciclo cuáles tocan. En individual se hacen **cuatro ejercicios**, uno por aparato, de hasta un minuto y medio.']},
{t:'El conjunto',p:['Son **cinco gimnastas** en el tapiz y dos ejercicios: uno con aparatos iguales y otro con dos tipos. En 2026 fueron **cinco pelotas** y **tres aros con dos pares de mazas**.[^2] Duran unos dos minutos y medio, y todo gira en torno a los **intercambios**.']},
{t:'El tapiz',p:['Mide **13 por 13 metros** y no tiene muelles.[^1] Si el aparato se sale, se penaliza. Hay aparatos de repuesto junto a la línea.']},
{t:'La nota',p:['Suma **dificultad del cuerpo**, **dificultad con el aparato**, **parte artística** y **ejecución**. Una caída del aparato cuesta medio punto o más según lo lejos que se vaya. El aparato parado en la mano también resta.']}],
tecnica:[
{t:'Giros, saltos y equilibrios',p:['Son los tres grupos de dificultad corporal. Exigen mucha **amplitud** de cadera y espalda, con fuerza para sostenerla. La flexibilidad sin fuerza acaba en lesión.']},
{t:'Cada aparato, un carácter',p:[{lista:['**Aro:** rueda, gira y se atraviesa.','**Pelota:** nunca se agarra con los dedos; descansa en la mano.','**Mazas:** dos manos haciendo cosas distintas.','**Cinta:** seis metros que deben dibujar sin anudarse.']}]},
{t:'Lanzar y recoger',p:['Se aprende a calcular **dónde** caerá, no a perseguirlo. La gimnasta gira una, dos o tres veces y su mano ya está en el sitio. En la cinta, el aire acondicionado del pabellón puede estropearlo todo.']}],
tactica:[{t:'El ejercicio como contrato',p:['Cada punto posible está escrito antes de salir. Si se cae el aparato, hay que **recolocarse en la música** y decidir en un segundo qué elemento sobra. En conjunto, la que falla se reengancha y las demás siguen.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Solo individual completo y conjunto completo.',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'También por aparatos y por equipos.',c:'Casi todos los años'},
{n:'Campeonato de Europa',q:'Con categoría júnior.',c:'Cada año'},
{n:'Copa del Mundo',q:'Serie de pruebas de primavera y verano.',c:'Cada temporada'}],
cifras:[
{n:'Tapiz',v:'13 x 13 m',d:'Sin muelles.',f:1},
{n:'Gimnastas en un conjunto',v:'5',d:'Antes de 1995 eran seis.',f:1},
{n:'Entrada en los Juegos',v:'1984',d:'Los conjuntos, en 1996.',f:1},
{n:'Aparatos del conjunto en 2026',v:'5 pelotas; 3 aros y 2 pares de mazas',d:'Dos ejercicios.',f:2}],
vigentes:[
{n:'Campeonas del mundo de conjuntos',v:'España',d:'Fráncfort 2026. Bergua, Corral, Cortelles, Fernández, Muñoz y Solaun.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo individual',v:'Darja Varfolomeev',d:'Fráncfort 2026, con Alemania.',f:2,revisada:'2026-12-31'}],
practica:{t:'El peso en la pared del gimnasio',p:['En un club inventado cuelgan cada lunes una hoja con el peso de las niñas.',{nota:'Los trastornos de la conducta alimentaria son más frecuentes en deportes donde importa la imagen. No se pesa en público ni se comenta el cuerpo. Señales: saltarse comidas, perder la regla, marearse. Ante la duda, pediatra o médico de familia.'}],preguntas:[
['¿Qué haces como madre o padre?',['Pedir por escrito que **quiten la hoja** ese mismo día, hablar con otras familias y avisar a la federación si no lo hacen.']],
['¿Y con tu hija?',['Preguntarle cómo se siente, sin interrogatorio, y no hacer comentarios sobre lo que come.','Si nota que puede irse del club sin decepcionarnos, hablará antes.']]]},
ejercicios:[
{p:'Una maza se lanza y tarda 2,4 segundos en volver a la misma altura. ¿Cuánto sube? h = 9,8 × 1,2² / 2.',r:7.06,u:'m',tol:.02,pista:'La mitad del tiempo es subida.',sol:'**7,06 metros**.'},
{p:'Dificultad corporal 8,2; aparato 7,9; artístico 8,3; ejecución 8,1. ¿Qué nota es?',r:32.5,u:'puntos',tol:0,pista:'Suma.',sol:'**32,5 puntos**.'},
{p:'El tapiz mide 13 por 13 metros. ¿Cuántos metros mide la diagonal?',r:18.38,u:'m',tol:.02,pista:'13 por raíz de 2.',sol:'13 × 1,414 = **18,38 metros**.'}],
abierta:{p:'¿Deberían los hombres competir en rítmica en los Juegos? Razona.',
rubrica:['Cuento la situación actual.','Distingo tradición y argumento.','Pienso en el coste para las gimnastas.','Propongo un primer paso.'],
modelo:'Ahora mismo no hay programa masculino reconocido a nivel mundial. En España, sí: hay campeonato masculino y conjuntos mixtos, y en Japón existe una versión propia con mucha acrobacia. Así que la pregunta no es si los hombres pueden hacerlo, porque ya lo hacen. El argumento que más oigo en contra es que siempre ha sido un deporte de mujeres. Eso describe el pasado, no da una razón. Hay otro que sí me parece serio. La rítmica ha sido uno de los pocos sitios donde las mujeres no compartían ni focos ni dinero, y las plazas olímpicas son limitadas. Si entran hombres a costa de quitar gimnastas, mal negocio. Por eso empezaría por lo que no quita nada a nadie. Primero, un campeonato del mundo abierto, con las mismas reglas de puntuación. Segundo, conjuntos mixtos en la Copa del Mundo, que además serían novedad para la televisión. Y cuando haya treinta países con chicos entrenando, pedir plazas nuevas. Mientras tanto, lo más urgente pasa en los colegios: que al niño que se apunte no le hagan la vida imposible. Sin eso no habrá nadie a quien clasificar.'},
resumen:['El cuerpo y el aparato se mueven a la vez.','Los aparatos son aro, pelota, mazas y cinta.','El conjunto tiene cinco gimnastas.','Es olímpica desde 1984.','España fue oro en 1996 y campeona del mundo en 2026.','La salud de las niñas va antes que la imagen.'],
vocabulario:[['Conjunto','Equipo de cinco gimnastas.'],['Intercambio','Lanzamiento del aparato entre compañeras.'],['Tapiz','Superficie de competición.'],['Mazas','Par de objetos con forma de botella.'],['Amplitud','Rango de movimiento.']],
test:[
['¿Cuántas gimnastas compiten en un conjunto?',['Seis','Cinco','Cuatro'],1,'Hay además una reserva.'],
['¿Desde cuándo es olímpica la rítmica?',['Desde 1984','Desde 1963','Desde 1996'],0,'Los conjuntos, doce años después.'],
['¿Qué país ganó el primer oro olímpico de conjuntos?',['Bulgaria','Rusia','España'],2,'En Atlanta 1996.'],
['¿Cómo se sujeta la pelota?',['Con los dedos cerrados','Apoyada en la mano, sin agarrarla','Con las dos manos siempre'],1,'Agarrarla se penaliza.'],
['¿Quién ganó el Mundial individual de 2026?',['Darja Varfolomeev','Sofia Raffaeli','Stiliana Nikolova'],0,'En Fráncfort.'],
['¿Cuánto mide el tapiz?',['12 x 12 metros','10 x 10 metros','13 x 13 metros'],2,'Un metro más que el suelo de artística.']],
fuentes:[
['Wikipedia. Gimnasia rítmica','https://en.wikipedia.org/wiki/Rhythmic_gymnastics'],
['Wikipedia. Mundial de Gimnasia Rítmica de 2026','https://en.wikipedia.org/wiki/2026_Rhythmic_Gymnastics_World_Championships']]})

ampliar('06.16',{
tipo:'deporte',minutos:40,
pregunta:'¿Cómo se controla un salto de ocho metros?',
clave:'Cayendo siempre **en el mismo sitio**. En el trampolín se hacen diez saltos seguidos sin parar, cada uno con sus giros. La nota premia la dificultad, la limpieza, el **tiempo en el aire** y no alejarse del centro. Un error de un palmo en el tercero es una salida en el sexto.',
objetivos:['Explicar las cuatro notas.','Distinguir trampolín, tumbling y doble minitramp.','Entender la seguridad.','Conocer a los campeones de 2026.'],
requiere:[],abre:['06.17'],
origen:[
'En los años treinta, el estadounidense **George Nissen** vio a los trapecistas rebotar en la red de seguridad. Construyó en su garaje una lona con muelles y la llamó *trampoline*, a partir de la palabra española **trampolín**.[^1]',
'Se usó para entrenar saltadores, pilotos y astronautas. La federación internacional se fundó en 1965 y el trampolín individual es olímpico desde **Sídney 2000**.[^1] Bielorrusia y China han dominado los últimos ciclos.'],
hitos:[[1964,'Primer Mundial, en Londres.'],[1965,'Se crea la federación internacional.'],[2000,'Estreno olímpico en Sídney.'],[2010,'Se empieza a puntuar el tiempo de vuelo.'],[2017,'Cambia la forma de medir el desplazamiento.'],[2026,'Mundial en Nanjing.']],
reglas:[
{t:'Diez contactos',p:['Una serie son **diez elementos seguidos**, sin botes intermedios. Se empieza y se acaba de pie.[^1] Antes se dan botes para coger altura. Si tocas el borde o te paras, la serie **termina ahí** y solo cuentan los elementos hechos.']},
{t:'Las cuatro notas',p:[{tabla:{cab:['Nota','Qué mide'],filas:[['Dificultad','Mortales y giros'],['Ejecución','Forma del cuerpo'],['Tiempo de vuelo','Segundos en el aire'],['Desplazamiento','Cercanía al centro']],pie:'Se suman las cuatro, [^1].'}},'El **tiempo de vuelo** cuenta desde 2010 y se mide con sensores. El **desplazamiento** parte de diez y baja según la zona en la que se cae.']},
{t:'Las otras modalidades',p:[{lista:['**Sincronizado:** dos personas, dos camas, la misma serie a la vez.','**Tumbling:** ocho elementos seguidos por una pista elástica.','**Doble minitramp:** carrera, un trampolín pequeño de dos partes y dos elementos.']},'Solo el individual es **olímpico**.']}],
tecnica:[
{t:'El bote',p:['Los brazos suben y las piernas empujan la cama **hasta el fondo** cuando ya está bajando. Quien empuja antes de tiempo se queda sin altura. La cadera va siempre encima de los pies.']},
{t:'Las formas',p:['**Agrupado, carpado y estirado.** El cuerpo gira deprisa y debe **abrirse pronto**, hacia las doce en punto, para tener tiempo de ver la cama. Ver la cama es lo que separa un elemento seguro de otro a ciegas.']}],
tactica:[{t:'Ordenar la serie',p:['Lo más difícil va **al principio**, cuando hay más altura. Cada elemento prepara el siguiente: uno que termina de espaldas obliga a otro distinto. Si se pierde altura, se cambia por uno fácil antes que arriesgar el cuello.']}],
competiciones:[
{n:'Juegos Olímpicos',q:'Individual, desde 2000.',c:'Cada cuatro años'},
{n:'Campeonato del Mundo',q:'En 2026, en Nanjing.[^2]',c:'Casi todos los años'},
{n:'Campeonato de Europa',q:'Con júnior.',c:'Cada dos años'},
{n:'Copa del Mundo',q:'Varias pruebas al año.',c:'Cada temporada'}],
cifras:[
{n:'Elementos de una serie',v:'10',d:'Seguidos.',f:1},
{n:'Tiempo para empezar tras la señal',v:'60 segundos',d:'Después hay penalización.',f:1},
{n:'Estreno olímpico',v:'2000',d:'En Sídney.',f:1},
{n:'Nota máxima de desplazamiento',v:'10',d:'Se resta al alejarse del centro.',f:1}],
vigentes:[
{n:'Campeón del mundo individual',v:'Ivan Litvinovich',d:'Nanjing 2026, con Bielorrusia.',f:2,revisada:'2026-12-31'},
{n:'Campeona del mundo individual',v:'Zhu Xueying',d:'Nanjing 2026, con China.',f:2,revisada:'2026-12-31'},
{n:'Campeón del mundo de tumbling',v:'Vasco Peso',d:'Nanjing 2026, con Portugal.',f:2,revisada:'2026-12-31'}],
practica:{t:'La cama elástica del jardín',p:['Unos vecinos han comprado una cama elástica. Saltan cinco niños a la vez y uno intenta mortales.',{nota:'La mayoría de lesiones ocurre cuando saltan varios a la vez. Uno cada vez, con red, sin mortales y con una persona adulta mirando. Tras una caída sobre el cuello, no mover a la persona y llamar al 112.'}],preguntas:[
['¿Qué reglas pondrías?',['**De uno en uno**, dos minutos cada vez y prohibidos los mortales. Los muelles, cubiertos.']],
['El niño quiere aprender el mortal. ¿Qué le ofreces?',['Un **club** con foso de espuma y cinturón de seguridad. Allí tardará meses y eso es lo correcto.']]]},
ejercicios:[
{p:'Diez saltos suman 17,5 segundos en el aire. ¿Cuánto dura cada vuelo de media?',r:1.75,u:'s',tol:0,pista:'Entre diez.',sol:'**1,75 segundos**.'},
{p:'Con 1,75 segundos de vuelo, ¿hasta qué altura sube sobre la cama? h = 9,8 × 0,875² / 2.',r:3.75,u:'m',tol:.02,pista:'La mitad del tiempo es subida.',sol:'**3,75 metros** de subida del cuerpo.'},
{p:'Dificultad 17,4; ejecución 17,0; vuelo 17,5; desplazamiento 9,4. ¿Qué nota es?',r:61.3,u:'puntos',tol:0,pista:'Suma.',sol:'**61,3 puntos**.'}],
abierta:{p:'Escribe las normas de uso de un parque de camas elásticas para que los adolescentes las lean.',
rubrica:['Son pocas y concretas.','Explican el motivo.','Usan un tono que no da sermones.','Dicen qué pasa si se incumplen.'],
modelo:'Hola. Esto se lee en un minuto y evita muchas escayolas. Una: un cuadrado, una persona. Si dos saltáis juntos, el que pesa menos sale disparado, y no es una forma de hablar. Dos: los mortales, solo en la zona del foso y con monitor. Ya sabemos que tu primo los hace en la piscina. El agua perdona y esto no. Tres: mira antes de cambiar de cama. El noventa por ciento de los cabezazos son de gente que iba mirando el móvil. Ese porcentaje nos lo hemos inventado, pero pasa todos los fines de semana. Cuatro: vacía los bolsillos. Las llaves se clavan. Cinco: si te caes raro y te duele el cuello, no te levantes. Grita, que venimos. Nadie se va a reír y, si se ríe, lo echamos. Seis: cuando estés cansado, para. Los esguinces llegan en los últimos diez minutos, porque nadie quiere perderse el final. ¿Y si no cumples? Te avisamos una vez, con cariño. A la segunda, diez minutos sentado. A la tercera, te vas a casa y no se devuelve el dinero. Que lo paséis bien. Lo decimos en serio.'},
resumen:['Una serie son diez elementos seguidos.','La nota suma dificultad, ejecución, vuelo y desplazamiento.','Lo difícil va al principio.','Solo el individual es olímpico.','Ver la cama antes de caer da seguridad.','En casa: de uno en uno y sin mortales.'],
vocabulario:[['Serie','Diez elementos sin parar.'],['Cama','Superficie elástica.'],['Desplazamiento','Distancia al centro al caer.'],['Tumbling','Acrobacias seguidas por una pista.'],['Doble minitramp','Aparato pequeño con dos superficies de bote.']],
test:[
['¿Cuántos elementos tiene una serie?',['Ocho','Diez','Doce'],1,'Sin botes intermedios.'],
['¿Qué se añadió en 2010?',['El tiempo de vuelo','La música','El equipo mixto'],0,'Se mide con aparatos electrónicos.'],
['¿En qué se inspiró Nissen?',['En un colchón','En un barco','En la red de los trapecistas'],2,'Rebotaban al caer.'],
['¿Qué modalidad es olímpica?',['El tumbling','El individual','El sincronizado'],1,'Desde Sídney 2000.'],
['¿Qué causa más lesiones en casa?',['Saltar varios a la vez','Saltar descalzo','Saltar por la mañana'],0,'El rebote del otro te descontrola.'],
['¿Dónde se ponen los elementos difíciles?',['Al final','Repartidos al azar','Al principio'],2,'Hay más altura y menos cansancio.']],
fuentes:[
['Wikipedia. Gimnasia en trampolín','https://en.wikipedia.org/wiki/Trampolining'],
['Wikipedia. Mundial de Trampolín de 2026','https://en.wikipedia.org/wiki/2026_Trampoline_Gymnastics_World_Championships']]})

ampliar('06.17',{
tipo:'tema',minutos:45,
pregunta:'¿Por qué ya no existe el diez?',
clave:'Porque hacía iguales cosas muy distintas. Hasta 2006 la nota máxima era diez para todo el mundo. Ahora hay una cuenta **abierta por arriba**, la dificultad, y otra que **parte de diez y solo baja**, la ejecución. La pregunta ya no es «¿ha sido perfecto?», sino «¿ha compensado?».',
objetivos:['Calcular una nota de artística.','Distinguir los dos paneles de jueces.','Valorar cuándo compensa arriesgar.','Reconocer los sesgos al juzgar.'],
requiere:['06.13'],abre:[],
desarrollo:[
{t:'El escándalo que lo cambió',p:['En Atenas **2004**, un error de los jueces en la nota de salida de un gimnasta pudo decidir el oro individual, y una final se paró porque el público abucheaba. En **2006** el sistema cambió por completo.[^1] Casi a la vez, el patinaje hizo lo mismo tras su propio escándalo.']},
{t:'Dificultad: se construye',p:['Cada elemento tiene una letra, de la **A, que vale 0,1, a la J, que vale 1,0**. En el código actual cuentan los **ocho mejores**, incluida la salida. Se suman los **requisitos del aparato**, medio punto cada uno, hasta dos puntos, y los **enlaces** entre elementos difíciles.[^1]','Un jurado se ocupa solo de esto. Puede no dar por bueno un giro incompleto y **bajarlo de valor**.']},
{t:'Ejecución: se pierde',p:['Otro jurado parte de **10,0** y descuenta.',{tabla:{cab:['Error','Descuento'],filas:[['Pequeño','0,1'],['Mediano','0,3'],['Grande','0,5'],['Caída','1,0']],pie:'Escala general de errores en artística.'}},'Se eliminan la nota más alta y la más baja y se hace la media. Así, una persona sola no puede decidir.']},
{t:'¿Compensa arriesgar?',p:['Añadir un elemento que sube 0,3 la dificultad solo vale la pena si el **coste medio** en errores es menor. Si te caes una de cada cinco veces, pierdes de media 0,2 por caída, más lo que salga torcido. Es la misma idea que el valor esperado de [[14.02]]: **no se decide por el mejor día, sino por todos los días**.']},
{t:'Las otras gimnasias',p:['En **rítmica** hay cuatro notas: cuerpo, aparato, arte y ejecución.[^3] En **trampolín**, dificultad, ejecución, tiempo de vuelo y desplazamiento.[^2] Las notas no se pueden comparar entre disciplinas ni entre ciclos: el código **se revisa cada cuatro años**.']},
{t:'Jueces humanos',p:['Juzgar en un segundo es muy difícil. Influyen la **fama** de quien compite, el orden de salida y la bandera. La federación prueba un sistema con **cámaras tridimensionales** que mide ángulos. Ayuda a comprobar, pero no sabe si un ejercicio emociona.']},
{t:'Reclamar',p:['Se puede protestar la **dificultad**, pagando y en unos minutos. La ejecución, no. En París 2024, el bronce de suelo cambió de manos por una reclamación presentada fuera de plazo por **cuatro segundos**, según el tribunal. El caso de **Jordan Chiles y Ana Bărbosu** continuó después en los tribunales suizos.']}],
debate:{probado:['El sistema cambió en 2006.','La dificultad no tiene un máximo fijo.','Dos jurados distintos puntúan dificultad y ejecución.'],
discutido:[['¿Se ha perdido la emoción del diez?',['Todo el mundo entendía un diez. Un 14,266 no dice nada en casa. Algunos proponen enseñar solo la nota de ejecución, que sigue sobre diez.']],['¿Jueces automáticos?',['Serían más constantes midiendo ángulos. Pero alguien decide qué se mide, y un error de programa afectaría a todas.']]]},
practica:{t:'La última en salir',p:['Una gimnasta necesita 13,90 para ganar. Su ejercicio seguro vale 5,2 y suele recibir 8,6. El arriesgado vale 5,7, con 8,5 si sale bien y 7,3 si se cae. Falla una de cada cuatro veces.'],preguntas:[
['¿Con cuál llega a 13,90?',['Con el seguro hace **13,80**: no llega. Con el arriesgado, 14,20 si sale y 13,00 si falla.']],
['¿Qué decides?',['**Arriesgar**: tiene un 75 % de opciones de oro. Con el seguro, casi ninguna.','Si la segunda plaza ya fuera lo importante y valiera 13,50, haría el seguro.']]]},
ejercicios:[
{p:'Ocho elementos suman 3,4; requisitos, 2,0; enlaces, 0,3. ¿Qué dificultad es?',r:5.7,u:'puntos',tol:0,pista:'Suma.',sol:'**5,7 puntos**.'},
{p:'Errores: cuatro de 0,1, dos de 0,3 y una caída. ¿Qué ejecución queda?',r:8,u:'puntos',tol:0,pista:'Resta 2,0 a 10.',sol:'10 - 0,4 - 0,6 - 1,0 = **8,0**.'},
{p:'Cinco jueces dan 8,3; 8,5; 8,4; 7,9 y 8,8. Quita la mayor y la menor. ¿Cuál es la media?',r:8.4,u:'puntos',tol:0,pista:'8,3, 8,4 y 8,5.',sol:'**8,4 puntos**.'}],
abierta:{p:'Diseña un sistema de puntos para un concurso de tortillas inspirado en la gimnasia.',
rubrica:['Separo dificultad y ejecución.','Los descuentos son claros.','Evito que un juez decida solo.','Detecto una trampa posible.'],
modelo:'Habrá dos jurados que no se hablan. El primero puntúa la dificultad antes de probar nada, leyendo la receta. Tortilla francesa, un punto. De patata, tres. Si lleva cebolla pochada más de media hora, medio punto más. Darle la vuelta con plato en directo, otro medio; con tapa, nada. No hay máximo: si alguien trae una de ocho capas, que suba. El segundo jurado prueba a ciegas y parte de diez. Falta de sal, una décima. Quemada por un lado, tres. Patata cruda, cinco. Si se rompe al sacarla, un punto, como una caída. Somos cinco jueces y quitamos la nota más alta y la más baja, porque mi tía siempre le pone un diez a mi padre. La trampa que preveo es apuntar en la receta cosas que luego no se han hecho, para subir la dificultad. Así que el primer jurado mira también la cocina, y si la cebolla no estuvo media hora, ese medio punto desaparece. Reclamar, se puede: en los dos minutos siguientes y solo la dificultad. El sabor no se discute. Bueno, se discute toda la noche, pero no cambia la nota.'},
resumen:['Desde 2006 la nota suma dificultad y ejecución.','La dificultad no tiene tope.','La ejecución parte de diez y baja.','Una caída cuesta un punto.','Arriesgar depende de la probabilidad de fallo.','El código cambia cada cuatro años.'],
vocabulario:[['Código de puntuación','Libro con el valor de cada elemento y error.'],['Nota D','Dificultad.'],['Nota E','Ejecución.'],['Enlace','Unión directa de dos elementos difíciles.'],['Requisito','Tipo de elemento obligatorio.']],
test:[
['¿Cuándo desapareció el diez como nota máxima total?',['En 1976','En 2006','En 2024'],1,'Tras los problemas de Atenas.'],
['¿Qué nota parte de diez?',['La ejecución','La dificultad','Las dos'],0,'Solo baja.'],
['¿Cuántos elementos cuentan en la dificultad según el código actual?',['Todos','Cinco','Los ocho mejores'],2,'Incluida la salida.'],
['¿Por qué se quitan la nota mayor y la menor?',['Para ir más deprisa','Para que una persona sola no decida','Para subir la media'],1,'Reduce el sesgo.'],
['¿Qué se puede reclamar?',['La dificultad','La ejecución','La música del rival'],0,'Con un plazo muy corto.'],
['Un elemento añade 0,3 y provoca una caída una de cada dos veces. ¿Compensa?',['Sí, siempre','Da igual','No, de media resta'],2,'La caída cuesta 0,5 de media.']],
fuentes:[
['Wikipedia. El código de puntuación','https://en.wikipedia.org/wiki/Code_of_Points_(artistic_gymnastics)'],
['Wikipedia. Gimnasia en trampolín','https://en.wikipedia.org/wiki/Trampolining'],
['Wikipedia. Gimnasia rítmica','https://en.wikipedia.org/wiki/Rhythmic_gymnastics']]})

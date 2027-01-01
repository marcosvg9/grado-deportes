// Bloque 05 · Motor
// Formato de cada campo: PLANTILLA.md. El número f de cada cifra es la posición de su fuente en la lista del final, contando desde 1.
ampliar('05.01',{
tipo:'deporte',minutos:50,
pregunta:'¿Gana el mejor piloto o el mejor coche?',
clave:'En Fórmula 1 cada equipo **fabrica su propio coche**. Por eso hay dos campeonatos: uno de pilotos y otro de constructores. Un gran piloto puede arrancar unas décimas, pero casi nunca compensa un coche claramente peor.',
objetivos:['Explicar un fin de semana de gran premio.','Saber cómo se puntúa.','Entender las banderas y el coche de seguridad.','Conocer a los campeones de 2026.'],
requiere:[],abre:['05.02','05.03'],
origen:[
'El primer campeonato del mundo empezó en **Silverstone el 13 de mayo de 1950**. Lo ganó **Giuseppe Farina**. El título de constructores llegó en 1958.[^1] La «fórmula» del nombre es el **conjunto de normas** que debe cumplir el coche.',
'Cada época la marcó una idea técnica: el motor detrás, los alerones de finales de los sesenta, el efecto suelo, los turbos y, desde **2014**, los motores híbridos.[^1] La muerte de Roland Ratzenberger y Ayrton Senna en 1994 cambió la seguridad para siempre.'],
hitos:[[1950,'Primer campeonato del mundo.'],[1958,'Primer título de constructores.'],[1968,'Aparecen los alerones.'],[1994,'Mueren Ratzenberger y Senna en Imola.'],[2005,'Fernando Alonso gana su primer título.'],[2014,'Motores híbridos.'],[2018,'El halo es obligatorio.'],[2026,'Nuevos coches y Kimi Antonelli, campeón más joven.']],
reglas:[
{t:'El fin de semana',p:['Lo normal son tres entrenamientos, una **clasificación** el sábado y la carrera el domingo. En algunos hay también una carrera corta, el *sprint*. La clasificación tiene tres partes: en las dos primeras caen los más lentos y en la última diez coches luchan por la **pole**, el primer puesto de salida.[^2]']},
{t:'La carrera',p:['Dura lo necesario para superar **305 kilómetros**, salvo en Mónaco, con un límite de dos horas. En seco hay que usar **dos tipos de neumático**, así que casi siempre hay una parada. No se puede repostar desde 2010.']},
{t:'Puntos',p:['Puntúan los diez primeros: **25, 18, 15, 12, 10, 8, 6, 4, 2 y 1**. Los puntos de los dos pilotos se suman para el equipo.']},
{t:'Banderas',p:[{lista:['**Amarilla:** peligro; no se adelanta.','**Roja:** se detiene la sesión.','**Azul:** deja pasar al que te va a doblar.','**Negra:** descalificado.','**A cuadros:** final.']},'Con el **coche de seguridad** todos van en fila y despacio. Las ventajas desaparecen.']},
{t:'Sanciones',p:['Los comisarios pueden añadir **segundos** al tiempo final, obligar a pasar por boxes o quitar puestos en la siguiente salida. También hay puntos de licencia: con doce en un año, te pierdes una carrera.']}],
tecnica:[
{t:'La trazada y la frenada',p:['Se entra abierto, se toca el interior en el **vértice** y se sale abierto. Un coche de F1 frena de 100 a 0 en menos de **15 metros**.[^3] La frenada es muy fuerte al principio y se va soltando, porque la carga del aire baja con la velocidad.']},
{t:'Aguantar el cuello',p:['En curva rápida el cuerpo pesa varias veces más. Los pilotos entrenan **cuello**, resistencia y calor. En carreras calurosas pueden perder dos o tres kilos de agua.']}],
tactica:[
{t:'Neumáticos, aire y paciencia',p:['Seguir muy de cerca a otro coche quita apoyo y calienta las ruedas. Muchas veces conviene esperar y **adelantar en boxes**. Lo explica [[05.02]].']},
{t:'Dos coches, un equipo',p:['Un equipo puede repartir estrategias, pedir que un piloto deje pasar al otro o usar uno para frenar al rival. Las órdenes de equipo están permitidas. El primer rival de un piloto suele ser **su compañero**, el único con el mismo coche.']}],
competiciones:[
{n:'Mundial de Fórmula 1',q:'En 2026, once equipos y 22 coches.[^2]',c:'De marzo a diciembre'},
{n:'Fórmula 2 y Fórmula 3',q:'Categorías de formación en los mismos circuitos.',c:'Cada temporada'},
{n:'F1 Academy',q:'Campeonato para mujeres jóvenes.',c:'Cada temporada'}],
cifras:[
{n:'Velocidad máxima',v:'hasta 375 km/h',d:'En los coches modernos.',f:3},
{n:'Frenos',v:'hasta 1.000 °C',d:'Discos de carbono.',f:3},
{n:'Parrilla de 2026',v:'22 coches',d:'De once equipos.',f:2},
{n:'Peso mínimo de 2026',v:'768 kg',d:'Antes, 800.',f:2}],
vigentes:[
{n:'Campeón del mundo',v:'Kimi Antonelli',d:'2026, con Mercedes y 442 puntos. El más joven de la historia.',f:4,revisada:'2026-12-31'},
{n:'Campeón de constructores',v:'Mercedes',d:'2026. Noveno título.',f:4,revisada:'2026-12-31'}],
practica:{t:'Comparar a dos pilotos',p:['Un amigo dice que la piloto A es mejor que el B porque ha ganado cinco carreras y él ninguna. Corren en equipos distintos.'],preguntas:[
['¿Qué le falta a ese argumento?',['El **coche**. Hay que comparar a cada uno con su compañero de equipo.']],
['¿Qué datos pedirías?',['Diferencia media en clasificación con el compañero, puntos de cada uno y abandonos ajenos al piloto. Con pocas carreras, la suerte pesa mucho.','Ni así queda resuelto: a veces el compañero también es excelente.']]]},
ejercicios:[
{p:'Un piloto logra dos victorias, un segundo y un cuarto puesto. ¿Cuántos puntos suma?',r:80,u:'puntos',tol:0,pista:'25, 25, 18 y 12.',sol:'25 + 25 + 18 + 12 = **80 puntos**.'},
{p:'Un circuito mide 5,4 kilómetros. ¿Cuántas vueltas hacen falta para superar 305 kilómetros?',r:57,u:'vueltas',tol:0,pista:'Divide y redondea hacia arriba.',sol:'305 / 5,4 = 56,5, así que **57 vueltas**.'},
{p:'A 300 km/h, ¿cuántos metros se recorren en una décima de segundo?',r:8.33,u:'m',tol:.02,pista:'300 / 3,6 por 0,1.',sol:'83,3 × 0,1 = **8,3 metros**.'}],
abierta:{p:'¿Debería haber un solo campeonato con coches idénticos? Argumenta.',
rubrica:['Distingo lo deportivo de lo técnico.','Pongo un ejemplo de categoría con coches iguales.','Considero a los fabricantes.','Tomo postura.'],
modelo:'Entiendo a quien lo pide: con el mismo coche sabríamos por fin quién conduce mejor. Pero esa competición ya existe. En la Fórmula 2 todos llevan el mismo chasis y el mismo motor, y es muy divertida. La Fórmula 1 es otra cosa. Es un campeonato de ingenieros, estrategas y mecánicos en el que alguien tiene que conducir el resultado. Si todos los coches fueran iguales, se irían las marcas, y con ellas buena parte del dinero y de la razón de ser. Lo que sí me parece mal es que la diferencia dure años. Cuando un equipo domina tres temporadas seguidas, el público se aburre y los demás no pueden alcanzarlo. Por eso me gustan los límites de gasto y que el último tenga más horas de túnel de viento que el primero. Son formas de acercar sin igualar. Mi postura es mantener dos campeonatos, explicar mejor el de constructores y recordar que comparar pilotos de equipos distintos es un juego de bar. Muy entretenido, eso sí.'},
resumen:['Cada equipo construye su coche.','Hay título de pilotos y de constructores.','La carrera supera los 305 kilómetros.','En seco se usan al menos dos tipos de neumático.','La mejor comparación es con el compañero.','Kimi Antonelli y Mercedes ganaron en 2026.'],
vocabulario:[['Pole','Primer puesto de salida.'],['Vértice','Punto interior de la curva.'],['Boxes','Zona donde trabajan los equipos.'],['Doblar','Sacar una vuelta a otro coche.'],['Coche de seguridad','El que agrupa y frena la carrera.'],['Sprint','Carrera corta de algunos sábados.']],
test:[
['¿Qué es un constructor?',['Quien hace el circuito','El equipo que fabrica el coche','El jefe de mecánicos'],1,'Tiene su propio campeonato.'],
['¿Cuántos puntos da ganar?',['25','20','10'],0,'El décimo se lleva uno.'],
['¿Qué indica la bandera azul?',['Peligro','Final de carrera','Deja pasar al que te dobla'],2,'Se enseña a los doblados.'],
['¿Con quién conviene comparar a un piloto?',['Con el campeón','Con su compañero','Con el último'],1,'Lleva el mismo coche.'],
['¿Cuándo empezó el Mundial?',['En 1950','En 1968','En 1994'],0,'En Silverstone.'],
['¿Se puede repostar en carrera?',['Siempre','Una vez','No'],2,'Está prohibido desde 2010.']],
fuentes:[
['Wikipedia. Fórmula 1','https://en.wikipedia.org/wiki/Formula_One'],
['Formula1.com. Guía del reglamento de 2026','https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-2026-regulations.6j0tS0hrHG2T01tpmK6XYz'],
['Wikipedia. El coche de Fórmula 1','https://en.wikipedia.org/wiki/Formula_One_car'],
['Wikipedia. Mundial de Fórmula 1 de 2026','https://en.wikipedia.org/wiki/2026_Formula_One_World_Championship']]})

ampliar('05.02',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo se adelanta a un coche sin llegar a verlo?',
clave:'Parando antes que él. Unas ruedas nuevas permiten ir mucho más rápido durante unas vueltas. Si las aprovechas mientras el otro sigue con las gastadas, al salir de boxes **estarás delante**. La estrategia es una cuenta de segundos.',
objetivos:['Explicar cómo el aire pega el coche al suelo.','Entender la vida de un neumático.','Calcular si conviene parar.','Distinguir *undercut* y *overcut*.'],
requiere:['05.01'],abre:['05.14'],
desarrollo:[
{t:'El aire empuja hacia abajo',p:['Un alerón funciona como un ala **al revés**: empuja el coche contra el suelo.[^1] El fondo también trabaja, porque el aire se acelera por debajo y baja la presión. Esa carga permite pasar más rápido por las curvas sin añadir peso.','El precio es la **resistencia**: más alerón, menos velocidad en recta. En Mónaco se busca carga; en Monza, lo contrario.']},
{t:'2026: alas que se mueven',p:['Desde 2026 los alerones delantero y trasero cambian de posición. En **modo curva** se cierran y dan carga. En **modo recta** se abren y reducen la resistencia. Todos pueden usarlo, no solo quien persigue.[^2]','Para adelantar existe otra ayuda: quien va a menos de un segundo recibe **energía eléctrica extra**.[^3]']},
{t:'El aire sucio',p:['Detrás de otro coche el aire llega revuelto. Se pierde carga, las ruedas **resbalan y se calientan** y el coche se desgasta. Por eso un coche más rápido puede quedarse atascado muchas vueltas.']},
{t:'La vida de un neumático',p:['Hay compuestos **blandos**, que agarran más y duran menos, y **duros**, al revés. Cada uno trabaja bien en un margen de temperatura. Frío no agarra; demasiado caliente se degrada.',{tabla:{cab:['Problema','Qué pasa'],filas:[['Degradación','Pierde agarre con las vueltas'],['Granulado','Se forman bolitas de goma'],['Ampollas','La goma se sobrecalienta por dentro']],pie:'Tres problemas habituales.'}}]},
{t:'Lo que cuesta parar',p:['El cambio dura unos **dos o tres segundos**, pero entrar, circular despacio y salir cuesta mucho más. En Austin 2022 eran unos **20 segundos**. Con coche de seguridad bajaba a unos **12**, porque los demás también iban lentos.[^4] Por eso todos corren a boxes cuando sale.']},
{t:'Undercut y overcut',p:['**Undercut:** paras antes y aprovechas las ruedas nuevas. Funciona si la goma se degrada mucho y sales sin tráfico.[^4]','**Overcut:** sigues fuera más vueltas. Funciona si al rival le cuesta **calentar** las nuevas. En Mónaco 2021, Hamilton paró antes y no ganó la posición.']},
{t:'Decidir con la información justa',p:['Los equipos simulan miles de carreras antes del domingo. Aun así, la lluvia, un accidente o un tapón lo cambian todo. Un buen plan incluye **qué harás si** pasa cada cosa, no solo una vuelta fija para parar.']}],
debate:{probado:['Un alerón da carga y también resistencia.','Parar con coche de seguridad cuesta menos tiempo.','Un neumático frío agarra menos.'],
discutido:[['¿Mejoran las ayudas para adelantar el espectáculo?',['Hay más adelantamientos. Parte del público los ve artificiales: prefiere uno difícil a diez fáciles. El equilibrio cambia en cada circuito.']],['¿Gomas que se degradan o que aguantan?',['Si se degradan, hay estrategia, pero los pilotos conducen guardando. Si aguantan, se puede ir al límite, pero pocos adelantan en boxes.']]]},
practica:{t:'Quedan 20 vueltas',p:['Vas segundo a 2 segundos del líder. Tus ruedas pierden 0,10 segundos por vuelta. Parar cuesta 20. El tercero está a 25 segundos.'],preguntas:[
['¿Paras?',['Con ruedas nuevas deberías ganar 22 segundos en 20 vueltas: más de **un segundo por vuelta**. Solo compensa si la diferencia entre goma nueva y vieja es así de grande.']],
['¿Y si sale el coche de seguridad?',['Pararía. Cuesta unos 12, el grupo se junta y salgo detrás del líder con ruedas nuevas. Como el tercero está a 25, no pierdo la posición.']]]},
ejercicios:[
{p:'Parar cuesta 20 segundos. La goma nueva da 1,2 segundos por vuelta al principio y de media 0,8. ¿En cuántas vueltas lo recuperas?',r:25,u:'vueltas',tol:0,pista:'20 entre la media.',sol:'20 / 0,8 = **25 vueltas**.'},
{p:'Estás a 1,5 segundos del rival y paras una vuelta antes. Tu goma nueva es 2,1 segundos más rápida. ¿Por cuántos segundos le superas?',r:.6,u:'s',tol:.01,pista:'Resta.',sol:'2,1 - 1,5 = **0,6 segundos** por delante, si las dos paradas son iguales.'},
{p:'La carga crece con el cuadrado de la velocidad. Si a 100 km/h es de 300 kg, ¿cuánta hay a 200?',r:1200,u:'kg',tol:0,pista:'Cuatro veces más.',sol:'300 × 4 = **1.200 kg**. Son números de ejemplo.'}],
abierta:{p:'Escribe el plan de carrera de un equipo inventado que sale quinto, con tres escenarios.',
rubrica:['Defino un objetivo realista.','Cada escenario tiene una acción.','Tengo en cuenta el tráfico.','Dejo claro quién decide.'],
modelo:'Salimos quintos y nuestro ritmo es de cuarto o sexto. El objetivo es acabar cuartos sin arriesgar el coche. Plan base: salir con la goma media y parar hacia la vuelta 24 para montar la dura. Escenario uno: nos quedamos atascados detrás del cuarto, a menos de un segundo. Entonces adelantamos la parada tres vueltas e intentamos pasarlo en boxes, pero solo si al salir hay un hueco de cinco segundos sin coches. Si no lo hay, esperamos. Perder tres segundos detrás de un rezagado se come toda la ventaja. Escenario dos: coche de seguridad entre las vueltas 15 y 35. Paramos siempre, sin discutir, porque ahorramos unos ocho segundos. Antes de la 15, no: nos obligaría a parar otra vez. Escenario tres: lluvia. Decide la piloto, que es quien nota el agua, y nosotros le damos el tiempo de los que ya han cambiado. En todo lo demás decide la jefa de estrategia, y una sola voz habla por radio. El peor plan es el que cambian tres personas a la vez en la última curva.'},
resumen:['Los alerones empujan hacia abajo y frenan en recta.','Desde 2026 las alas cambian entre curva y recta.','Seguir de cerca estropea las ruedas.','Parar cuesta unos 20 segundos, menos con coche de seguridad.','El undercut usa ruedas nuevas antes que el rival.','El overcut aprovecha que al otro le cuesta calentarlas.'],
vocabulario:[['Carga aerodinámica','Fuerza del aire hacia el suelo.'],['Resistencia','Fuerza del aire que frena.'],['Aire sucio','Aire revuelto detrás de un coche.'],['Undercut','Parar antes para ganar posición.'],['Overcut','Parar después para ganar posición.'],['Compuesto','Tipo de goma.']],
test:[
['¿Qué hace un alerón de F1?',['Levanta el coche','Lo empuja hacia abajo','Refrigera el motor'],1,'Es un ala invertida.'],
['¿Qué es el modo recta de 2026?',['Alas abiertas para reducir resistencia','Motor apagado','Ruedas de lluvia'],0,'Lo pueden usar todos.'],
['¿Cuándo sale más barato parar?',['En la primera vuelta','Con pista vacía','Con coche de seguridad'],2,'Los demás también van despacio.'],
['¿Cuándo falla un undercut?',['Si la goma nueva es rápida','Si sales detrás de tráfico','Si llueve menos'],1,'Pierdes la ventaja de las ruedas nuevas.'],
['¿Qué goma dura más?',['La dura','La blanda','La más caliente'],0,'A cambio agarra menos.'],
['¿Por qué cuesta seguir a otro coche?',['Por el ruido','Por el reglamento','Porque el aire llega revuelto'],2,'Se pierde carga.']],
fuentes:[
['Wikipedia. El coche de Fórmula 1','https://en.wikipedia.org/wiki/Formula_One_car'],
['Formula1.com. La aerodinámica de 2026','https://www.formula1.com/en/latest/article/2026-regulations-explained-all-you-need-to-know-about-f1s-new-aerodynamics.7IAt0auc32UkCEFE5ypkTB'],
['Formula1.com. Guía del reglamento de 2026','https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-2026-regulations.6j0tS0hrHG2T01tpmK6XYz'],
['Motorsport.com. La estrategia explicada','https://www.motorsport.com/f1/news/f1-strategy-explained-whats-an-undercut-overcut-a-drs-train-and-more/10500434/']]})

ampliar('05.03',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo se limita a quien tiene dinero de sobra para ganar?',
clave:'Con dos tipos de norma. El **reglamento técnico** dice cómo puede ser el coche. El **límite de gasto** dice cuánto se puede invertir en él. Ninguno iguala a los equipos del todo, pero juntos evitan que gane siempre quien más tiene.',
objetivos:['Explicar los cambios técnicos de 2026.','Saber qué entra y qué no en el límite de gasto.','Entender la idea de «zona gris».','Valorar si el límite funciona.'],
requiere:['05.01'],abre:[],
desarrollo:[
{t:'Qué regula el reglamento técnico',p:['Medidas, peso, materiales, motor, seguridad y piezas que deben ser **iguales para todos**. Los comisarios miden y pesan los coches. Si uno no cumple por un milímetro, queda **descalificado**, aunque no haya ganado nada con ello.']},
{t:'Lo nuevo de 2026',p:['Los coches son más pequeños y ligeros: **3,4 metros** de distancia máxima entre ejes y un peso mínimo de **768 kilos**, 32 menos.[^1] Las ruedas son más estrechas.','La potencia se reparte casi a partes iguales entre el motor de **combustión y el eléctrico**.[^1] El combustible debe venir de fuentes **sostenibles**.[^2]']},
{t:'El límite de gasto',p:['Empezó en **2021** con 145 millones de dólares y bajó a 135. Desde 2026 es de **215 millones**. Parece una subida enorme, pero según la propia Fórmula 1 la mayor parte se debe a que ahora **se cuentan más cosas** y de otra manera.[^3]',{tabla:{cab:['Dentro','Fuera'],filas:[['Diseño y piezas','Sueldo de los pilotos'],['Personal técnico','Los tres mejor pagados'],['Fábrica y amortización','Marketing y viajes']],pie:'Resumen de lo que cuenta y lo que no, [^3].'}},'Los motores tienen un límite aparte: **190 millones** en 2026.[^3]']},
{t:'Más túnel para el último',p:['Hay otra medida menos conocida. Las horas de **túnel de viento** y de simulación se reparten al revés de la clasificación: el campeón tiene menos y el último, más. Es una ayuda pequeña que se acumula cada año.']},
{t:'La zona gris',p:['Los ingenieros leen la norma buscando lo que **no prohíbe**. Ejemplos famosos son el difusor doble de 2009 o el volante que movía las ruedas de Mercedes en 2020. A veces se acepta hasta final de año y se prohíbe después.','Encontrar un hueco no es hacer trampa. Ocultar algo prohibido, sí.']},
{t:'¿Y si alguien se pasa?',p:['Los contables de la federación revisan las cuentas **meses después**. En 2022 se supo que Red Bull había superado el límite de 2021. Pagó siete millones de dólares y perdió parte de su tiempo de túnel. Para unos fue poco; para otros, un precedente serio.']},
{t:'¿Ha funcionado?',p:['Ha hecho **rentables** a equipos que antes perdían dinero y las diferencias en clasificación son menores. Pero no impide las rachas: un equipo que acierta con un cambio de normas saca ventaja, y el límite dificulta que los demás lo alcancen gastando. En 2026, con coche nuevo, **Mercedes** ganó los dos títulos.[^4]']}],
debate:{probado:['El límite de gasto existe desde 2021.','Los sueldos de los pilotos quedan fuera.','En 2026 la parte eléctrica ronda la mitad de la potencia.'],
discutido:[['¿Debería incluir el sueldo de los pilotos?',['Así se decidiría entre fichar a una estrella o mejorar el coche. En contra, podría empujar a los equipos a elegir pilotos que paguen por correr.']],['¿Son necesarios los cambios de reglamento tan grandes?',['Atraen marcas y barajan el orden. También cuestan mucho y suelen dar ventaja enorme a quien acierta. La estabilidad acerca a los equipos, pero más despacio.']]]},
practica:{t:'Un millón por repartir',p:['Diriges un equipo inventado que está a 400.000 dólares del límite. Una mejora del fondo cuesta 900.000 y daría una décima por vuelta.'],preguntas:[
['¿La haces?',['Solo si quito **500.000** de otra partida. Miraría qué piezas de repuesto sobran y si puedo retrasar una mejora menor.']],
['¿Qué riesgo no se ve?',['Un **accidente**. Un golpe fuerte cuesta cientos de miles. Si llego a final de año sin margen, tendré que correr con piezas viejas.']]]},
ejercicios:[
{p:'El peso mínimo bajó de 800 a 768 kilos. ¿Qué porcentaje es?',r:4,u:'%',tol:0,pista:'32 entre 800.',sol:'32 / 800 = **4 %**.'},
{p:'El límite pasó de 135 a 215 millones. ¿Qué porcentaje subió?',r:59.3,u:'%',tol:.1,pista:'80 entre 135.',sol:'80 / 135 = **59,3 %**. No todo es gasto nuevo: cambió lo que se cuenta.'},
{p:'Quitar 10 kilos ahorra 0,3 segundos por vuelta. ¿Cuánto ahorran 32, en proporción?',r:.96,u:'s',tol:.01,pista:'0,03 por kilo.',sol:'32 × 0,03 = **0,96 segundos**. Es un valor orientativo.'}],
abierta:{p:'Redacta una norma de gasto para una liga escolar de coches solares y prevé cómo intentarían saltársela.',
rubrica:['La norma se puede medir.','Incluye qué cuenta y qué no.','Anticipo dos trampas.','Propongo una sanción proporcionada.'],
modelo:'Norma: cada equipo puede gastar 600 euros en el coche, con facturas. Cuentan los materiales, los motores, las baterías y las piezas regaladas, a precio de tienda. No cuentan las herramientas del instituto ni el trabajo de los alumnos. Una semana antes de la carrera se entregan las facturas y una foto de cada pieza. Primera trampa que preveo: «me lo ha regalado mi tío». Por eso las piezas regaladas cuentan igual. Si no hay precio, lo decide una profesora de otro centro mirando una tienda en internet. Segunda trampa: comprar cinco motores, probarlos todos y presentar la factura del bueno. Para evitarlo, pediría que el equipo enseñe todo lo comprado en el curso, también lo que no usó. Seguramente habrá una tercera que no se me ocurre, y la añadiremos el año que viene. Sanción: por cada diez euros de más, un segundo añadido. Si alguien miente en las facturas, corre fuera de concurso. No lo echaría: lo que quiero es que aprenda a hacer cuentas. Publicaría todas las hojas, porque que te miren los demás suele funcionar mejor que un inspector.'},
resumen:['El reglamento dice cómo es el coche y el límite cuánto se gasta.','En 2026 los coches son más ligeros y más eléctricos.','El límite es de 215 millones de dólares.','Los pilotos y el marketing quedan fuera.','El último de la tabla tiene más horas de túnel.','Aprovechar un hueco no es lo mismo que ocultar algo ilegal.'],
vocabulario:[['Límite de gasto','Máximo que puede invertir un equipo.'],['Zona gris','Lo que la norma no aclara.'],['Túnel de viento','Instalación para medir el aire alrededor del coche.'],['Híbrido','Motor de combustión con ayuda eléctrica.'],['Descalificación','Quedar fuera por incumplir una norma.']],
vigentes:[
{n:'Límite de gasto por equipo',v:'215 millones de dólares',d:'2026, antes de ajustes.',f:3,revisada:'2026-12-31'},
{n:'Límite para fabricantes de motores',v:'190 millones de dólares',d:'2026.',f:3,revisada:'2026-12-31'},
{n:'Campeón con el nuevo reglamento',v:'Mercedes',d:'2026. Pilotos y constructores.',f:4,revisada:'2026-12-31'}],
test:[
['¿Qué queda fuera del límite de gasto?',['Las piezas','El sueldo de los pilotos','Los ingenieros'],1,'También los viajes y el marketing.'],
['¿Cuándo empezó el límite?',['En 2021','En 2014','En 2026'],0,'Con 145 millones.'],
['¿Cómo se reparte la potencia en 2026?',['Solo gasolina','Solo batería','Casi mitad y mitad'],2,'Combustión y electricidad.'],
['¿Quién tiene más horas de túnel?',['El campeón','Los últimos','Todos igual'],1,'Se reparte al revés de la clasificación.'],
['¿Qué es una zona gris?',['Algo que la norma no aclara','Una zona del circuito','Una sanción'],0,'Los ingenieros las buscan.'],
['¿Cuándo se sabe si alguien superó el límite?',['Al acabar la carrera','Nunca','Meses después'],2,'Hay que revisar las cuentas.']],
fuentes:[
['Formula1.com. Guía del reglamento de 2026','https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-2026-regulations.6j0tS0hrHG2T01tpmK6XYz'],
['Wikipedia. Reglamento de la Fórmula 1','https://en.wikipedia.org/wiki/Formula_One_regulations'],
['Formula1.com. Qué es el límite de gasto y por qué ha subido','https://www.formula1.com/en/latest/article/explained-what-is-the-f1-cost-cap-and-why-has-it-gone-up.2tYtDIe5SbE5utjThctBT3'],
['Wikipedia. Mundial de Fórmula 1 de 2026','https://en.wikipedia.org/wiki/2026_Formula_One_World_Championship']]})

ampliar('05.04',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué en moto el cuerpo es una pieza más?',
clave:'Una MotoGP pesa poco más del doble que su piloto. Al mover el cuerpo se cambia el **centro de gravedad**, y con él la inclinación, el agarre y la frenada. En ningún otro deporte de motor cuenta tanto lo que hace la persona.',
objetivos:['Explicar las tres categorías y el fin de semana.','Saber cómo se puntúa con la carrera corta.','Conocer el cambio de normas de 2027.','Entender los riesgos.'],
requiere:[],abre:['05.05'],
origen:[
'El Mundial de motociclismo empezó en **1949**, lo que lo hace más antiguo que el de Fórmula 1.[^1] La categoría grande fue de 500 centímetros cúbicos hasta **2002**, cuando pasó a llamarse MotoGP y a usar motores de cuatro tiempos.',
'España tiene una historia enorme: **Ángel Nieto** ganó trece títulos, «doce más uno», entre 1969 y 1984. Después llegaron Crivillé, Pedrosa, Lorenzo, los hermanos Márquez y Martín. Italia, con **Agostini y Rossi**, es la otra gran potencia.'],
hitos:[[1949,'Primer Mundial.'],[1969,'Primer título de Ángel Nieto.'],[1999,'Àlex Crivillé gana en 500.'],[2002,'Nace MotoGP.'],[2023,'Carreras cortas los sábados.'],[2026,'Marc Márquez iguala a Agostini y anuncia su retirada.'],[2027,'Motos de 850 centímetros cúbicos.']],
reglas:[
{t:'Tres categorías',p:['**Moto3** es la entrada. **Moto2** usa un mismo motor de tres cilindros para todos. **MotoGP** lleva prototipos de fábrica: no se pueden comprar. Hasta 2026 eran de **1.000 centímetros cúbicos**.[^1]']},
{t:'El fin de semana',p:['El viernes se entrena. El sábado hay clasificación y una **carrera corta**, de la mitad de distancia. El domingo, las tres carreras. La de MotoGP dura unos cuarenta minutos y **no hay paradas**, salvo si cambia el tiempo: entonces se puede cambiar de moto.[^1]']},
{t:'Puntos',p:['El domingo puntúan quince: **25, 20, 16, 13, 11** y así hasta 1. El sábado, la mitad más o menos, con **12** para quien gana.']},
{t:'Sanciones',p:['Si pisas fuera de los límites varias veces, debes hacer una **vuelta larga**: un tramo más abierto marcado en una curva, que cuesta unos segundos. Otras sanciones son ceder puestos o salir desde boxes.']},
{t:'Lo que cambia en 2027',p:['Los motores bajan a **850 centímetros cúbicos**, el depósito a 20 litros y el peso mínimo a 153 kilos. Se prohíben los dispositivos que **bajan la moto** y se reduce la aerodinámica. Pirelli sustituye a Michelin.[^1] [^2]']}],
tecnica:[
{t:'Inclinar',p:['En curva la moto se tumba más de **60 grados**. El piloto cuelga el cuerpo hacia dentro para que la moto no tenga que inclinarse aún más. El codo y la rodilla rozan el suelo.']},
{t:'Frenar con dos dedos',p:['La fuerza se hace con la maneta derecha, sobre el freno delantero. La rueda trasera casi flota. La frenada se alarga hasta **dentro de la curva**, soltando poco a poco.']},
{t:'Levantar para acelerar',p:['A la salida se pone la moto recta cuanto antes, porque una rueda vertical acepta más potencia. Abrir gas demasiado tumbado puede causar un *highside*: la moto te lanza por encima.']}],
tactica:[
{t:'Ir a rueda o escapar',p:['Detrás de otra moto se gana velocidad en recta. Pero la rueda delantera **se calienta** sin aire fresco y cuesta frenar. Muchos esperan con medio segundo y atacan al final.']},
{t:'Gestionar la goma',p:['Nadie va al máximo todas las vueltas. Se cuida sobre todo el **neumático trasero** en las aceleraciones. La carrera suele decidirse en las últimas cinco.']}],
competiciones:[
{n:'MotoGP, Moto2 y Moto3',q:'Un mismo calendario por todo el mundo.',c:'De marzo a noviembre'},
{n:'Superbikes',q:'Motos derivadas de las de calle.',c:'De febrero a octubre'},
{n:'Mundial femenino',q:'Creado en 2024 junto a Superbikes.',c:'Cada temporada'},
{n:'Copas de promoción',q:'Como la Red Bull Rookies Cup o la European Talent Cup.',c:'Cada temporada'}],
cifras:[
{n:'Motor desde 2027',v:'850 cm³',d:'Hasta 2026, 1.000.',f:2},
{n:'Peso mínimo desde 2027',v:'153 kg',d:'Cuatro menos que antes.',f:2},
{n:'Frenada más dura en Austria',v:'de 301 a 81 km/h',d:'En 246 metros y 5,2 segundos.',f:3},
{n:'Primer Mundial',v:'1949',d:'Con varias cilindradas.',f:1}],
vigentes:[
{n:'Campeón de MotoGP',v:'Marc Márquez',d:'2026. Octavo título en la categoría y décimo en total. Se ha retirado.',f:4,revisada:'2026-12-31'},
{n:'Campeón de Moto2',v:'Manu González',d:'2026.',f:5,revisada:'2026-12-31'},
{n:'Campeón de Moto3',v:'Máximo Quiles',d:'2026.',f:5,revisada:'2026-12-31'},
{n:'Campeón de constructores',v:'Aprilia',d:'2026. Primera vez en MotoGP.',f:4,revisada:'2026-12-31'}],
practica:{t:'Primera rodada en circuito',p:['Un motorista con cinco años de experiencia en carretera va a su primer día en circuito.',{nota:'Mono de cuero con protecciones, guantes, botas, espaldera y casco integral. Mejor con airbag. Nunca se practican estas trazadas en carretera abierta. Tras una caída con golpe en la cabeza, no se vuelve a salir ese día.'}],preguntas:[
['¿Qué objetivo le pondrías?',['Acabar el día **sin tiempos**. Aprender el sentido, los puntos de frenada y a mirar lejos.']],
['¿Cuál es el error típico?',['Frenar tarde para ir rápido. Lo que da velocidad es entrar tranquilo y **abrir gas antes**.','Y seguir rodando cansado: las caídas se acumulan en la última tanda.']]]},
ejercicios:[
{p:'Un piloto gana la carrera corta y acaba tercero el domingo. ¿Cuántos puntos suma?',r:28,u:'puntos',tol:0,pista:'12 y 16.',sol:'12 + 16 = **28 puntos**.'},
{p:'De 301 a 81 km/h en 5,2 segundos, ¿cuánto frena de media?',r:11.75,u:'m/s²',tol:.1,pista:'220 km/h son 61,1 m/s.',sol:'61,1 / 5,2 = **11,8 m/s²**, unas 1,2 veces la gravedad.'},
{p:'Una moto de 157 kilos y un piloto de 65. ¿Qué porcentaje del total es la persona?',r:29.3,u:'%',tol:.1,pista:'65 entre 222.',sol:'65 / 222 = **29,3 %**.'}],
abierta:{p:'¿Es aceptable un deporte donde se puede morir? Escribe una respuesta honesta.',
rubrica:['No minimizo el riesgo.','Distingo riesgo elegido y riesgo evitable.','Hablo de los menores.','Concluyo con condiciones.'],
modelo:'Me gusta ver motos y no me siento del todo cómodo diciéndolo. He visto carreras en las que alguien no volvió a casa. Negar eso sería hacer trampa. Mi respuesta es que puede ser aceptable, con condiciones. La primera es que el riesgo sea elegido por un adulto que lo entiende. Un piloto de treinta años sabe a qué se expone mejor que yo. La segunda es que no haya riesgo evitable. Una escapatoria corta, un muro cerca o salir con lluvia porque hay televisión no son parte del deporte: son decisiones de otros, y ahí no hay excusa. La tercera son los niños. Con trece años no se puede consentir de verdad, así que las parrillas deben ser pequeñas, la edad mínima alta y las motos menos potentes. Por eso me pareció bien que se subiera la edad después de varias muertes de chavales. También creo que el público tiene algo que decir: si celebramos las caídas, pedimos caídas. No sé si esta respuesta convencería a una madre que ha perdido a su hijo. Seguramente no, y me parece importante decirlo.'},
resumen:['El Mundial se disputa desde 1949.','Hay tres categorías: Moto3, Moto2 y MotoGP.','El sábado hay una carrera corta que puntúa.','En 2027 los motores bajan a 850.','El cuerpo del piloto ayuda a girar la moto.','Marc Márquez ganó en 2026 y se retiró.'],
vocabulario:[['Prototipo','Moto hecha solo para competir.'],['Highside','Caída en la que la moto lanza al piloto por encima.'],['Lowside','Caída por pérdida de la rueda delantera o trasera, hacia dentro.'],['Vuelta larga','Sanción que obliga a trazar más abierto.'],['Escapatoria','Zona para frenar fuera de pista.'],['Ir a rueda','Seguir de cerca para aprovechar el hueco de aire.']],
test:[
['¿Qué cambia en 2027?',['Se corre de noche','Los motores bajan a 850','Desaparece Moto3'],1,'También baja la aerodinámica.'],
['¿Cuánto da ganar la carrera corta?',['12 puntos','25 puntos','Nada'],0,'El domingo son 25.'],
['¿Por qué cuelga el cuerpo el piloto?',['Para ver mejor','Por costumbre','Para inclinar menos la moto'],2,'Mueve el centro de gravedad.'],
['¿Con qué se frena sobre todo?',['Con el freno trasero','Con el delantero','Con el motor apagado'],1,'La rueda trasera casi no pesa.'],
['¿Desde cuándo existe el Mundial?',['Desde 1949','Desde 1950','Desde 2002'],0,'Un año antes que la F1.'],
['¿Qué es una vuelta larga?',['Una vuelta extra al final','La vuelta de honor','Un tramo más abierto como sanción'],2,'Cuesta unos segundos.']],
fuentes:[
['Wikipedia. MotoGP','https://en.wikipedia.org/wiki/MotoGP'],
['The Race. Las reglas de MotoGP para 2027','https://the-race.com/motogp/2027-motogp-rules-ride-height-device-ban-aero-reduced'],
['Crash.net. Los frenos en el Red Bull Ring, según Brembo','https://www.crash.net/motogp/news/1079248/1/brembo-motogp-riders-brake-33-lap-red-bull-ring'],
['Wikipedia. Mundial de MotoGP de 2026','https://en.wikipedia.org/wiki/2026_MotoGP_World_Championship'],
['Motociclismo (2026). Clasificación final del Mundial','https://www.motociclismo.es/mundial-motogp/clasificacion-final-mundial-motogp-2026-pilotos-constructores-equipos_336968_102.html']]})

ampliar('05.05',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo se sostiene una moto tumbada más de sesenta grados?',
clave:'Con una huella de goma del tamaño de una tarjeta. Esa superficie tiene que frenar, girar y acelerar, pero **no puede hacerlo todo a la vez al máximo**. Pilotar es repartir ese agarre, con ayuda de la electrónica y a pesar de ella.',
objetivos:['Explicar el reparto de agarre.','Dividir una curva en fases.','Saber qué hace y qué no hace la electrónica.','Entender la temperatura del neumático.'],
requiere:['05.04'],abre:['05.14'],
desarrollo:[
{t:'El círculo de agarre',p:['Imagina que la rueda tiene **cien monedas** de agarre. Si gastas noventa en girar, te quedan pocas para frenar. Por eso se frena fuerte con la moto recta y se va soltando **a medida que se inclina**. Al salir ocurre al revés: se levanta la moto y se da gas.']},
{t:'Una curva en cuatro fases',p:[{pasos:[['Frenada','moto recta y cuerpo alto, para usar el aire'],['Entrada','se suelta freno mientras se tumba'],['Vértice','velocidad mínima y mirada a la salida'],['Salida','se levanta la moto y se abre gas']]},'En la frenada más dura de Austria se pasa de **301 a 81 km/h en 246 metros**. El pico es de **1,5 veces la gravedad**.[^1]']},
{t:'Contramanillar',p:['Por encima de cierta velocidad, para ir a la izquierda se empuja **el manillar izquierdo**. La rueda apunta un instante a la derecha, la moto cae hacia la izquierda y gira. Casi todo el mundo lo hace sin saberlo, también en bici.']},
{t:'Electrónica: la misma para todos',p:['Desde 2016 todos usan la **misma centralita y el mismo programa**. Hay control de tracción, antiderrapaje al frenar con el motor y sistema anticaballito. Ajustan la potencia según la curva y la inclinación.','No frenan por el piloto: **el ABS está prohibido**. Demasiada ayuda hace la moto segura y lenta. Los ingenieros buscan la mínima que permita deslizar sin caerse.']},
{t:'Los neumáticos mandan',p:['Trabajan bien en un margen estrecho de temperatura y de **presión**. Hay una presión mínima obligatoria y se vigila con sensores. Detrás de otras motos, la delantera se calienta, sube la presión y la huella se hace pequeña.','En los circuitos se usan gomas **asimétricas**, más duras en el lado que más trabaja.']},
{t:'Alas en una moto',p:['Las aletas empujan la rueda delantera hacia abajo. Evitan el caballito al acelerar y dan apoyo al frenar. También **ensucian el aire** del que va detrás y cansan más. Por eso las normas de 2027 las reducen: el frontal pasa de 600 a 550 milímetros.[^2]']},
{t:'El dispositivo que baja la moto',p:['Los equipos inventaron sistemas mecánicos para **bajar la parte trasera** al acelerar. Con el peso más abajo, la rueda delantera se levanta menos. Desde 2027 quedan prohibidos.[^2] La idea es que vuelva a notarse la mano de quien da gas.']}],
debate:{probado:['El agarre se reparte entre frenar, girar y acelerar.','Seguir de cerca a otra moto calienta la rueda delantera.','Los dispositivos de altura se prohíben en 2027.'],
discutido:[['¿Quita mérito la electrónica?',['Evita caídas muy graves, sobre todo los *highsides*. También iguala un poco a los pilotos. La mayoría prefiere tenerla, pero con menos peso que ahora.']],['¿Hay que prohibir las alas del todo?',['Sin ellas habría más adelantamientos, según muchos pilotos. Los fabricantes responden que dan estabilidad a 350 km/h y que llegan a las motos de calle.']]]},
practica:{t:'Siempre pierde en la misma curva',p:['Un piloto pierde 0,3 segundos en una curva lenta. Sus datos muestran que frena diez metros más tarde que su compañera y abre gas quince metros más tarde.'],preguntas:[
['¿Qué está pasando?',['Frena tarde, llega pasado y tarda en **levantar la moto**. Gana una centésima en la frenada y pierde tres décimas en la recta.']],
['¿Qué le pides?',['Que frene donde ella y piense solo en la **salida**. Es difícil, porque le parecerá que va más lento.','Le enseñaría las dos líneas superpuestas. Es más convincente que una charla.']]]},
ejercicios:[
{p:'A 340 km/h, ¿cuántos metros se recorren mientras parpadeas 0,15 segundos?',r:14.2,u:'m',tol:.1,pista:'340 / 3,6 por 0,15.',sol:'94,4 × 0,15 = **14,2 metros**.'},
{p:'Una moto inclina 60 grados. Su aceleración lateral es la tangente de ese ángulo, en veces la gravedad. ¿Cuánto es?',r:1.73,u:'g',tol:.01,pista:'tan 60°.',sol:'**1,73 veces la gravedad**. Como el piloto cuelga el cuerpo, la cuenta real es algo distinta.'},
{p:'Ganas 0,05 segundos en la frenada y pierdes 0,30 en la recta. En 25 vueltas, ¿cuántos segundos pierdes?',r:6.25,u:'s',tol:.01,pista:'0,25 por vuelta.',sol:'0,25 × 25 = **6,25 segundos**.'}],
abierta:{p:'Explica a un motorista de calle qué idea de MotoGP puede usar y cuál no.',
rubrica:['Doy una idea útil y segura.','Explico una que no sirve.','Distingo circuito y carretera.','Termino con una recomendación.'],
modelo:'La que te sirve es repartir el agarre. Frena antes de la curva, con la moto recta, y entra ya a la velocidad que toca. En la calle hay gravilla, gasoil, tapas de alcantarilla y un coche que se cruza, así que necesitas guardar agarre para corregir. Si entras usando todo lo que tienes, el primer imprevisto te tira. También te sirve mirar lejos. La moto va hacia donde miras, y eso vale igual en Jerez que en una rotonda de tu barrio. La que no te sirve es entrar frenando hasta el vértice. Un piloto lo hace porque sabe que el asfalto es idéntico en cada vuelta, lleva la goma a noventa grados y tiene una escapatoria de cincuenta metros. Tú tienes un quitamiedos. Tampoco cuelgues el cuerpo para rozar la rodilla: si lo necesitas en carretera, es que vas demasiado deprisa. Mi recomendación es gastar en un curso de conducción lo que pensabas gastar en un escape. Y comprueba la presión de las ruedas una vez al mes: es lo más parecido a la telemetría que vas a necesitar.'},
resumen:['El agarre es limitado y hay que repartirlo.','Se frena recto y se suelta al inclinar.','La electrónica es común y el ABS está prohibido.','La rueda delantera sufre al seguir a otros.','Las alas bajan de tamaño en 2027.','Salir bien importa más que frenar tarde.'],
vocabulario:[['Contramanillar','Empujar el manillar del lado al que se quiere girar.'],['Control de tracción','Sistema que limita el patinaje de la rueda.'],['Anticaballito','Ayuda para que no se levante la rueda delantera.'],['Huella','Parte del neumático que toca el suelo.'],['Centralita','Ordenador que gestiona el motor.']],
test:[
['¿Cuándo se puede frenar más fuerte?',['Con la moto tumbada','Con la moto recta','En el vértice'],1,'Todo el agarre va a la frenada.'],
['¿Qué ayuda está prohibida?',['El ABS','El control de tracción','El anticaballito'],0,'Frena el piloto.'],
['¿Qué le ocurre a la delantera detrás de otra moto?',['Se enfría','No cambia','Se calienta y sube la presión'],2,'La huella se hace menor.'],
['¿Qué da más tiempo en una curva lenta?',['Frenar lo más tarde posible','Salir antes y mejor','Ir por el interior siempre'],1,'La ventaja dura toda la recta.'],
['¿Qué se prohíbe desde 2027?',['Los dispositivos que bajan la moto','Los neumáticos lisos','Los cascos integrales'],0,'También se reduce la aerodinámica.'],
['Para girar a la izquierda a buena velocidad, ¿qué manillar empujas?',['El derecho','Ninguno','El izquierdo'],2,'Es el contramanillar.']],
fuentes:[
['Crash.net. Los frenos en el Red Bull Ring, según Brembo','https://www.crash.net/motogp/news/1079248/1/brembo-motogp-riders-brake-33-lap-red-bull-ring'],
['The Race. Las reglas de MotoGP para 2027','https://the-race.com/motogp/2027-motogp-rules-ride-height-device-ban-aero-reduced']]})

ampliar('05.06',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se corre una carrera en la que nunca ves a tu rival?',
clave:'En un rally los coches salen **de uno en uno** y compiten contra el reloj en tramos cerrados. Entre tramo y tramo circulan por carreteras normales, con semáforos y límites. Gana quien suma menos tiempo, así que acabar es tan importante como ir rápido.',
objetivos:['Distinguir tramo cronometrado y enlace.','Explicar por qué importa el orden de salida.','Conocer el papel del copiloto.','Situar el Mundial y a sus campeones.'],
requiere:[],abre:['05.07','05.09'],
origen:[
'La palabra *rally* se usó por primera vez para una prueba de carretera en **Montecarlo, en 1911**.[^1] La idea era salir de ciudades distintas y reunirse en el mismo sitio. Con los años, la regularidad dejó paso a los tramos de velocidad.',
'El **Mundial** empezó en **1973**.[^2] En los años ochenta, los coches del **Grupo B** fueron espectaculares y peligrosísimos. Tras varias muertes, se prohibieron después de 1986. España tuvo dos títulos con **Carlos Sainz y Luis Moya**, en 1990 y 1992. Sébastien Loeb ganó nueve seguidos.'],
hitos:[[1911,'Primer Rally de Montecarlo.'],[1973,'Empieza el Mundial.'],[1981,'Michèle Mouton es la primera mujer que gana una prueba.'],[1986,'Último año del Grupo B.'],[1990,'Primer título de Sainz y Moya.'],[2012,'Noveno título seguido de Loeb.'],[2026,'Primer título de Elfyn Evans y Scott Martin.']],
reglas:[
{t:'Tramos y enlaces',p:['Un rally mundial tiene tres o cuatro días y unos **300 kilómetros cronometrados**, repartidos en quince o veinte tramos. Un **tramo especial** está cortado al tráfico. Los **enlaces** se hacen por carretera abierta: hay que cumplir las normas y llegar a la hora exacta. Llegar tarde **o antes** se penaliza.']},
{t:'El coche y el parque de asistencia',p:['Los mecánicos solo pueden tocar el coche en el **parque de asistencia** y durante un tiempo fijo. En los enlaces, si algo se rompe, lo arreglan el piloto y el copiloto con lo que lleven a bordo.']},
{t:'Reconocimientos',p:['Antes del rally, el equipo pasa por cada tramo **dos veces**, despacio y con un coche normal, para escribir las notas. Más, está prohibido.']},
{t:'Abandonar y volver',p:['Si te sales el viernes, puedes volver el sábado con una **penalización de tiempo**. Ya no ganarás, pero puedes sumar puntos en el último tramo, que da una bonificación.']}],
tecnica:[
{t:'Derrapar para girar',p:['En tierra o nieve el coche se pone de lado **antes** de la curva. Así apunta a la salida y se puede acelerar pronto. En asfalto se conduce más limpio, parecido a un circuito.']},
{t:'El peso se mueve',p:['Al frenar, el peso va delante y la parte trasera se aligera. Con un toque de freno y un giro al lado contrario, el coche **pivota**. Se llama *péndulo*. El freno de mano se reserva para las horquillas.']},
{t:'Dos personas al volante',p:['El **copiloto** lee las notas, controla horarios, cambia ruedas y mantiene la calma. Ganan el mismo título.']}],
tactica:[
{t:'Abrir pista',p:['En tierra, el primero **barre la gravilla** suelta y los de detrás encuentran mejor agarre. El líder del Mundial sale primero, así que tiene una desventaja. En nieve o con lluvia puede ocurrir al revés.']},
{t:'Elegir ruedas',p:['Hay un número limitado de neumáticos por rally. Se eligen con horas de antelación, con la previsión de ayer y los informes de quien ha pasado antes. En Montecarlo puede haber asfalto seco, hielo y nieve **en el mismo tramo**.']}],
competiciones:[
{n:'Mundial de Rallies',q:'Tierra, asfalto y nieve. En 2026 se canceló la prueba final de Arabia Saudí.[^3]',c:'De enero a otoño'},
{n:'WRC2 y WRC3',q:'Categorías con coches menos potentes.',c:'En las mismas pruebas'},
{n:'Campeonato de Europa',q:'Rallies de varios países.',c:'Cada temporada'},
{n:'Campeonatos de España',q:'De asfalto, de tierra y de históricos, entre otros.',c:'Cada temporada'}],
cifras:[
{n:'Primer Mundial',v:'1973',d:'Solo había título de marcas.',f:2},
{n:'Título de marcas de Toyota en 2026',v:'sexto seguido',d:'Y décimo en total.',f:3},
{n:'Duración',v:'3 o 4 días',d:'Por prueba mundial.',f:2},
{n:'Primer «rally»',v:'1911',d:'El de Montecarlo.',f:1}],
vigentes:[
{n:'Campeón del mundo de pilotos',v:'Elfyn Evans',d:'2026. Primer título, con Toyota.',f:4,revisada:'2026-12-31'},
{n:'Campeón del mundo de copilotos',v:'Scott Martin',d:'2026.',f:4,revisada:'2026-12-31'},
{n:'Campeón de constructores',v:'Toyota',d:'2026.',f:3,revisada:'2026-12-31'}],
practica:{t:'Ver un rally sin jugarte la vida',p:['Vas con tus sobrinos a un tramo. Hay un talud alto antes de una curva y una cuneta muy buena para hacer fotos en la salida.',{nota:'El exterior de una curva y las salidas son los sitios más peligrosos. Nunca te pongas en la trazada, en zonas prohibidas ni por debajo del nivel del camino. Obedece a los comisarios y vigila: los coches siguen pasando después del primero.'}],preguntas:[
['¿Dónde te pones?',['En el **talud**, alto y por el interior, con sitio para retroceder. La cuneta de la salida está justo donde acaba un coche que se pasa.']],
['¿Qué enseñas a los niños?',['Que no se cruza nunca y que no se dan la espalda. Si oyen un silbato, se miran todos.','Y que llegar pronto evita acabar en un mal sitio por prisa.']]]},
ejercicios:[
{p:'Un tramo de 18 kilómetros se hace en 10 minutos. ¿A qué velocidad media?',r:108,u:'km/h',tol:0,pista:'18 por 6.',sol:'**108 km/h**, muchas veces por caminos de tierra.'},
{p:'Pierdes 0,4 segundos por kilómetro en 300 kilómetros. ¿Cuántos minutos son?',r:2,u:'min',tol:0,pista:'120 segundos.',sol:'0,4 × 300 = 120 segundos, es decir, **2 minutos**.'},
{p:'Pinchas y cambias la rueda en 1 minuto y 50 segundos. Si recuperas 0,5 segundos por kilómetro, ¿cuántos kilómetros necesitas?',r:220,u:'km',tol:0,pista:'110 segundos.',sol:'110 / 0,5 = **220 kilómetros**.'}],
abierta:{p:'Compara un piloto de circuito y uno de rallies: qué tienen en común y qué les diferencia.',
rubrica:['Señalo una habilidad común.','Explico la incertidumbre del rally.','Hablo del copiloto.','Evito decir quién es mejor sin más.'],
modelo:'Los dos hacen lo mismo en el fondo: llevar unas ruedas justo hasta donde dejan de agarrar. También comparten la sensibilidad para notar el peso moviéndose y la sangre fría. La diferencia está en lo que saben antes de llegar a la curva. El de circuito la ha pasado doscientas veces. Busca una centésima y para encontrarla repite. El de rallies la ha visto dos veces, despacio, y hoy puede tener barro. No busca la trazada perfecta, sino la mejor que puede hacer con dudas. Por eso deja margen y confía en una voz. Ahí está la otra diferencia: el de circuito conduce solo y el de rallies, en pareja. Si no cree lo que oye, levanta el pie. ¿Quién es mejor? Cuando alguno ha cambiado de disciplina, suele haber sufrido. Algunos campeones de circuito han corrido rallies con resultados discretos, y Loeb lo hizo bien en resistencia, pero no ganó en todo. Me quedo con que son dos formas de inteligencia: una afina lo conocido y otra decide con lo que hay. Yo, con mi utilitario, no tengo ninguna de las dos.'},
resumen:['Se corre contra el reloj, de uno en uno.','Hay tramos cerrados y enlaces por carretera abierta.','Llegar antes de hora también se penaliza.','Abrir pista en tierra perjudica.','El copiloto gana el mismo título.','El público debe situarse alto y lejos de la salida de la curva.'],
vocabulario:[['Tramo','Carretera cerrada donde se cronometra.'],['Enlace','Recorrido por carretera abierta entre tramos.'],['Parque de asistencia','Lugar donde trabajan los mecánicos.'],['Abrir pista','Salir el primero.'],['Horquilla','Curva muy cerrada.'],['Péndulo','Giro previo al lado contrario para hacer pivotar el coche.']],
test:[
['¿Cómo salen los coches en un tramo?',['En parrilla','De uno en uno','Por parejas'],1,'Compiten contra el reloj.'],
['¿Qué pasa si llegas antes de hora a un control?',['Te penalizan','Ganas tiempo','Nada'],0,'Igual que si llegas tarde.'],
['¿Por qué perjudica salir primero en tierra?',['Hay más público','Hace más frío','Se barre la gravilla suelta'],2,'Los de detrás agarran mejor.'],
['¿Quién puede arreglar el coche en un enlace?',['Los mecánicos','El piloto y el copiloto','Cualquiera'],1,'Con lo que lleven a bordo.'],
['¿Qué pasó tras 1986?',['Se prohibió el Grupo B','Empezó el Mundial','Se permitió el tráfico'],0,'Hubo varias muertes.'],
['¿Dónde es más seguro ver un tramo?',['En la salida de la curva','En la cuneta','En alto y por el interior'],2,'Con espacio detrás.']],
fuentes:[
['Wikipedia. Rallies','https://en.wikipedia.org/wiki/Rallying'],
['Wikipedia. Mundial de Rallies','https://en.wikipedia.org/wiki/World_Rally_Championship'],
['Asian Motorsport (2026). Cancelada la final de Arabia Saudí','https://asianmotorsport.com/saudi-wrc-finale-cancelled-as-toyota-eyes-title-sweep/'],
['Wikipedia. Mundial de Rallies de 2026','https://en.wikipedia.org/wiki/2026_World_Rally_Championship']]})

ampliar('05.07',{
tipo:'tema',minutos:45,
pregunta:'¿Qué significa «cien, izquierda cuatro larga no cortes»?',
clave:'Que en cien metros hay una curva a la izquierda de dificultad cuatro, que dura, y que por dentro hay algo peligroso. Las **notas** describen la carretera antes de verla. Gracias a ellas se entra a fondo donde cualquiera frenaría.',
objetivos:['Leer un sistema básico de notas.','Explicar el ritmo del copiloto.','Ajustar la conducción a cada superficie.','Escribir las notas de un trayecto corto.'],
requiere:['05.06'],abre:[],
desarrollo:[
{t:'De dónde vienen',p:['Su uso se asocia a dos carreras por carretera: la **Panamericana de 1952**, con Karl Kling y Hans Klenk, y las **Mil Millas de 1955**, que ganaron Stirling Moss y Denis Jenkinson.[^1] Jenkinson llevaba las notas en un rollo de papel dentro de una caja.']},
{t:'Qué dice una nota',p:['No hay un sistema único: cada pareja tiene el suyo.[^1] Suele incluir:',{lista:['**Distancia** hasta lo siguiente, en metros.','**Dirección:** izquierda o derecha.','**Dificultad:** un número del uno al seis.','**Detalle:** se cierra, se abre, larga.','**Aviso:** no cortes, salto, gravilla, puente.']},'En muchos sistemas el **seis** es casi recta y el **uno**, una horquilla. En otros, al revés. Por eso no se pueden leer las notas de otra persona sin más.']},
{t:'Leer a tiempo',p:['El copiloto va **una o dos curvas por delante**. Si lee pronto, el piloto las olvida. Si lee tarde, no sirven. Cambia la voz según el peligro y marca el ritmo con ella.','Mientras lee no mira la carretera: nota las curvas **en el cuerpo** y así sabe por dónde van. Si se pierde, debe decirlo enseguida.']},
{t:'Escribirlas',p:['En el reconocimiento, el piloto dicta y el copiloto escribe. En la segunda pasada se corrigen. Por la noche repasan los vídeos. Una nota demasiado valiente es un accidente; una demasiado prudente, un segundo perdido en cada curva.']},
{t:'Cada suelo, su conducción',p:[{tabla:{cab:['Suelo','Ruedas','Conducción'],filas:[['Tierra','Duras, con tacos','De lado, sobre el barrido'],['Asfalto','Lisas o casi','Limpia, frenada tardía'],['Nieve','Estrechas y con clavos','Apoyo en los muros de nieve'],['Mixto','La menos mala','Mucho margen']],pie:'Orientación general por superficies.'}},'Las ruedas de **nieve** son estrechas para hundirse y llegar a lo duro. Las de tierra aguantan piedras.']},
{t:'La segunda pasada',p:['El formato de tramos cerrados unidos por carretera abierta es el habitual.[^2] Casi todos se corren **dos veces**. En la segunda, la tierra tiene surcos y piedras sacadas por los coches. En asfalto, los cortes por dentro han llenado la curva de barro. La nota es la misma, pero la carretera ha cambiado. En asfalto hay coches **ojeadores** que pasan antes y avisan.']},
{t:'Confianza',p:['Una curva ciega «a fondo» exige creer. Las parejas que llevan años juntas ahorran palabras. Cuando cambian de copiloto, los pilotos suelen tardar varios rallies en volver a su ritmo.']}],
debate:{probado:['No existe un sistema único de notas.','El copiloto lee por delante de la posición del coche.','La segunda pasada encuentra la carretera más estropeada.'],
discutido:[['¿Hay que permitir más reconocimientos?',['Darían más seguridad, dicen unos. Otros creen que el rally perdería su esencia, que es correr con información incompleta, y que aumentaría el coste.']],['¿Sustituirá una máquina al copiloto?',['Un sistema podría leer las notas con precisión. Pero no cambia una rueda, no nota el miedo del piloto ni decide parar para ayudar a otro equipo. En la mayoría de campeonatos está prohibido.']]]},
practica:{t:'Una nota equivocada',p:['En el reconocimiento anotaste «derecha cinco». En carrera era una tres y casi os salís. Queda la segunda pasada.'],preguntas:[
['¿Qué haces en el parque?',['Corregirla **los dos juntos**, con el vídeo delante, y marcarla en otro color.']],
['¿Y el resto de notas de ese tramo?',['Revisaría las que escribimos en el mismo rato. Si fallamos por cansancio, habrá más.','Entre tanto, en ese tramo correría con medio punto de margen. Perder tres segundos es mejor que perder el rally.']]]},
ejercicios:[
{p:'A 120 km/h, ¿cuántos segundos hay hasta una curva que está a 100 metros?',r:3,u:'s',tol:.01,pista:'120 / 3,6 = 33,3.',sol:'100 / 33,3 = **3 segundos**.'},
{p:'Un tramo de 15 kilómetros tiene 12 notas por kilómetro y dura 9 minutos. ¿Cuántas notas por minuto lee el copiloto?',r:20,u:'notas',tol:0,pista:'180 notas en total.',sol:'15 × 12 / 9 = **20 notas por minuto**.'},
{p:'Dudar cuesta 0,2 segundos por curva. En 180 curvas, ¿cuántos segundos son?',r:36,u:'s',tol:0,pista:'Multiplica.',sol:'**36 segundos** en un solo tramo.'}],
abierta:{p:'Escribe las notas de un trayecto andando de tu casa a la parada del autobús y explica tu sistema.',
rubrica:['Defino las abreviaturas.','Incluyo distancias y giros.','Señalo los peligros.','Otra persona podría usarlas.'],
modelo:'Mi sistema: números del uno al seis, donde seis es casi recto y uno es media vuelta. «I» y «D» son izquierda y derecha. Los metros van delante. Una exclamación es peligro. Notas: «Salida. 20 D2 portal. 60 I4 larga, no cortes. 40 ¡escalón! sobre D5. 100 a fondo. ¡Semáforo! 15 I3 se cierra. 30 meta». Explico las difíciles. «I4 larga, no cortes» es la esquina del quiosco: por dentro hay una terraza con sillas. «Escalón sobre D5» significa que el bordillo roto está justo mientras giras, así que no vale con mirar antes. «100 a fondo» es el paseo, donde se puede caminar deprisa sin pensar. El semáforo lleva exclamación porque está tapado por un árbol. Se las di a mi prima y se equivocó en la «I3 se cierra»: entendió que se cerraba el paso. Aprendí dos cosas. Que una nota clara para mí puede ser un acertijo para otra persona y que hay que probarlas despacio antes de correr. La he cambiado por «I3, luego 2». Y sí, llegué al autobús.'},
resumen:['Las notas describen la carretera por adelantado.','Cada pareja usa su propio sistema.','El copiloto lee una o dos curvas por delante.','Cada superficie pide otra rueda y otra conducción.','En la segunda pasada la carretera ha cambiado.','Una nota corregida a tiempo vale más que una valentía.'],
vocabulario:[['Notas','Descripción escrita del tramo.'],['Reconocimiento','Pasadas previas para tomar notas.'],['Cortar','Pisar el interior de la curva.'],['Ojeador','Quien revisa el asfalto antes del rally.'],['Curva ciega','La que no deja ver la salida.']],
test:[
['¿Qué dice primero una nota, normalmente?',['El color del coche','La distancia o la curva que viene','La marcha del rival'],1,'Después la dificultad y los avisos.'],
['¿Por qué no sirven las notas de otra pareja sin explicación?',['Cada una usa su sistema','Están prohibidas','Van en inglés'],0,'El seis puede ser fácil o difícil.'],
['¿Cómo son las ruedas de nieve?',['Anchas y lisas','De asfalto','Estrechas y con clavos'],2,'Buscan lo duro de debajo.'],
['¿Qué avisa «no cortes»?',['Que no frenes','Que hay peligro por dentro','Que sigas a fondo'],1,'Una piedra, una zanja o barro.'],
['¿Cuándo debe leer el copiloto?',['Una o dos curvas antes','En la propia curva','Al acabar el tramo'],0,'Ni pronto ni tarde.'],
['¿Cómo está la tierra en la segunda pasada?',['Igual','Más lisa','Con surcos y piedras'],2,'La han removido los coches.']],
fuentes:[
['Wikipedia. Las notas de rally','https://en.wikipedia.org/wiki/Pacenote'],
['Wikipedia. Rallies','https://en.wikipedia.org/wiki/Rallying']]})

ampliar('05.08',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se corre a tope durante veinticuatro horas?',
clave:'Repartiendo el trabajo. Tres pilotos comparten coche, los mecánicos hacen turnos y todo se planifica para **pasar el mínimo tiempo parado**. En Le Mans gana quien recorre más distancia en 24 horas, no quien da la vuelta más rápida.',
objetivos:['Explicar qué gana quien gana Le Mans.','Distinguir las categorías que corren juntas.','Entender turnos, tráfico y paradas.','Conocer a los vencedores de 2026.'],
requiere:[],abre:[],
origen:[
'Las **24 Horas de Le Mans** se corrieron por primera vez el **26 y 27 de mayo de 1923**.[^1] Servían para probar la fiabilidad de los coches: luces, frenos y motores. Hoy se disputan a **mediados de junio**, cuando las noches son cortas.',
'En **1955** murieron más de ochenta personas cuando un coche salió despedido hacia el público. Es el peor accidente del automovilismo y cambió la seguridad en todo el mundo. El **Mundial de Resistencia** actual existe desde **2012**.[^2] Fernando Alonso ganó Le Mans en 2018 y 2019, y Marc Gené, en 2009.'],
hitos:[[1923,'Primera edición de Le Mans.'],[1955,'Accidente con más de ochenta muertos.'],[1966,'Ford gana a Ferrari.'],[2012,'Empieza el Mundial de Resistencia.'],[2018,'Primera victoria de Alonso en Le Mans.'],[2021,'Llegan los hiperdeportivos.'],[2026,'Sexta victoria de Toyota.']],
reglas:[
{t:'Quién gana',p:['Gana el coche que cubre **más distancia** en el tiempo fijado. En otras carreras del Mundial son seis, ocho o diez horas. Para clasificarse hay que **cruzar la meta al final**: un coche roto a falta de una vuelta puede quedarse fuera.']},
{t:'Dos carreras en una',p:[{tabla:{cab:['Categoría','Qué coche es'],filas:[['Hypercar','Prototipo de fábrica; lucha por ganar'],['LMP2','Prototipo para equipos privados; solo en Le Mans'],['LMGT3','Deportivo derivado de la calle']],pie:'Categorías en Le Mans 2026, [^2].'}},'Cada una tiene su propio podio. Los rápidos doblan a los lentos **cientos de veces**.']},
{t:'Los pilotos',p:['Suelen ser tres. En Le Mans nadie puede conducir más de **14 horas** en total ni, en general, más de **cuatro dentro de seis**.[^1] En LMGT3 uno de ellos debe ser **aficionado**, el llamado bronce.']},
{t:'Equilibrio de prestaciones',p:['Los coches son muy distintos entre sí. Los organizadores ajustan **peso y potencia** para igualarlos. Es la norma más discutida de la categoría.']}],
tecnica:[
{t:'Conducir de noche',p:['En un circuito de **13,6 kilómetros**[^1] con poca luz, se conduce con referencias aprendidas. Adelantar a un coche lento exige que el otro te **vea** y que tú adivines por dónde va a ir.']},
{t:'Cuidar la máquina',p:['Frenar un poco antes, evitar los bordillos altos y cambiar con suavidad. También se **ahorra energía** levantando el pie antes de la curva: una vuelta más por depósito puede ahorrar una parada entera.']},
{t:'El relevo',p:['Un piloto sale y el otro entra en unos segundos mientras se reposta. Se ensaya decenas de veces: cinturones, radio, bebida y asiento, que se adapta con un suplemento.']}],
tactica:[
{t:'Estar en la vuelta del líder',p:['Con varias neutralizaciones, el grupo se junta. La meta de la noche es **no perder vueltas**. Muchas carreras de 24 horas se deciden por segundos.']},
{t:'Dormir también es estrategia',p:['Quien conducirá al amanecer debe descansar antes. Se duerme a ratos, en un remolque con ruido. Una persona coordina comidas, sueño y horarios, y eso vale tanto como un ingeniero.']}],
competiciones:[
{n:'24 Horas de Le Mans',q:'La más importante. En 2026 fue la edición 94.[^3]',c:'Cada junio'},
{n:'Mundial de Resistencia',q:'Unas ocho carreras, con Le Mans incluida.',c:'De primavera a otoño'},
{n:'24 Horas de Daytona',q:'Empieza la temporada en Estados Unidos.',c:'Cada enero'},
{n:'24 Horas de Nürburgring',q:'Más de cien coches, muchos de aficionados.',c:'Cada año'}],
cifras:[
{n:'Distancia récord',v:'5.410 km',d:'En 24 horas, en 2010.',f:1},
{n:'Velocidad récord en Le Mans',v:'407 km/h',d:'En 1988, antes de añadir las chicanes.',f:1},
{n:'Circuito',v:'13,626 km',d:'Con tramos de carretera pública.',f:1},
{n:'Diferencia en 2026',v:'10,9 segundos',d:'Entre los dos primeros, tras 24 horas.',f:3}],
vigentes:[
{n:'Ganador de Le Mans',v:'Toyota número 7',d:'2026. Conway, Kobayashi y De Vries.',f:3,revisada:'2026-12-31'},
{n:'Ganador en LMGT3',v:'TF Sport número 33',d:'Le Mans 2026.',f:4,revisada:'2026-12-31'},
{n:'Marca con más victorias en Le Mans',v:'Porsche, 19',d:'Dato revisado con la edición de 2026.',f:1,revisada:'2026-12-31'}],
practica:{t:'Un karting de seis horas',p:['Cinco amigos corréis una resistencia de alquiler. Hay seis cambios obligatorios y el calor es fuerte.',{nota:'Quien salga mareado, con náuseas o confuso no vuelve a conducir. Beber y mojarse entre turnos no es un lujo. Cinturón, casco y guantes siempre ajustados.'}],preguntas:[
['¿Cómo repartes los turnos?',['Siete turnos de unos **50 minutos**. Los dos más constantes hacen doble, pero separados. El más nervioso no sale el primero.']],
['¿Quién es «el mejor» del equipo?',['Quien menos varía de una vuelta a otra. Un piloto medio segundo más lento que **no se sale** aporta más que un rápido que golpea dos veces.']]]},
ejercicios:[
{p:'El récord son 5.410 kilómetros en 24 horas. ¿Qué velocidad media es, con paradas incluidas?',r:225.4,u:'km/h',tol:.1,pista:'Divide.',sol:'5.410 / 24 = **225,4 km/h**.'},
{p:'Cada parada cuesta 70 segundos. Un equipo hace 30 y otro 28. ¿Cuántos segundos ahorra el segundo?',r:140,u:'s',tol:0,pista:'Dos paradas.',sol:'2 × 70 = **140 segundos**.'},
{p:'Tres pilotos se reparten 24 horas. Uno hace 9 y otro 8 y media. ¿Cuántas le tocan al tercero?',r:6.5,u:'h',tol:0,pista:'Resta.',sol:'24 - 17,5 = **6,5 horas**.'}],
abierta:{p:'Planifica las noches de un equipo inventado de tres pilotos y justifica quién conduce a las cuatro.',
rubrica:['El reparto suma 24 horas.','Nadie supera los límites.','Hay descanso real.','Justifico la decisión con el carácter de cada uno.'],
modelo:'El equipo es Aurora Racing, inventado, y corre una prueba de 24 horas que empieza a las cuatro de la tarde. Inés es la más rápida, Bruno el más constante y Salma la mejor con lluvia. Inés sale y hace dos horas y media, porque la salida tiene mucho tráfico y conoce a los demás. Bruno sigue hasta las nueve y media y Salma hasta medianoche. De doce a tres vuelve Inés. A las cuatro de la madrugada conduce Bruno, de tres a seis. No es el más rápido, pero a esa hora lo que mata una carrera es un error de cansancio, y él hace la misma vuelta cuarenta veces. Además duerme con facilidad: habrá descansado cinco horas. Salma toma el amanecer, que es cuando se baja la temperatura y suele haber niebla. Por la mañana alternan turnos de dos horas y acaba Inés. Ella suma nueve horas; Bruno, ocho; Salma, siete. Nadie conduce más de tres seguidas. Si llueve de noche, Salma pasa por delante de Bruno, y él lo sabe desde el viernes. Lo que no se ha hablado antes, a las cuatro se discute mal.'},
resumen:['Gana quien recorre más distancia en el tiempo fijado.','Varias categorías corren a la vez.','Cada piloto tiene límites de conducción.','Ahorrar una parada puede valer la carrera.','Toyota ganó Le Mans 2026 por menos de once segundos.','El descanso forma parte de la estrategia.'],
vocabulario:[['Hypercar','Categoría principal del Mundial de Resistencia.'],['Prototipo','Coche diseñado solo para correr.'],['Turno','Tiempo seguido que conduce un piloto.'],['Equilibrio de prestaciones','Ajuste de peso y potencia para igualar coches.'],['Bronce','Nivel de piloto aficionado.'],['Chicane','Curvas que obligan a frenar en una recta.']],
test:[
['¿Quién gana Le Mans?',['Quien da la vuelta más rápida','Quien recorre más distancia','Quien para menos'],1,'En 24 horas.'],
['¿Cuánto puede conducir como máximo una persona?',['14 horas','24 horas','6 horas'],0,'Con límites también por tramos.'],
['¿Qué es un LMGT3?',['Un prototipo de fábrica','Una moto','Un deportivo derivado de la calle'],2,'Más lento que un Hypercar.'],
['¿Para qué sirve el equilibrio de prestaciones?',['Para ahorrar ruedas','Para igualar coches distintos','Para elegir pilotos'],1,'Cambia peso y potencia.'],
['¿Cuándo se corrió por primera vez?',['En 1923','En 1955','En 2012'],0,'En mayo.'],
['¿Por qué se ahorra energía?',['Para hacer menos ruido','Porque lo exige el público','Para alargar los turnos y parar menos'],2,'Una parada cuesta más de un minuto.']],
fuentes:[
['Wikipedia. 24 Horas de Le Mans','https://en.wikipedia.org/wiki/24_Hours_of_Le_Mans'],
['Wikipedia. Mundial de Resistencia','https://en.wikipedia.org/wiki/FIA_World_Endurance_Championship'],
['24 Horas de Le Mans (2026). Toyota vuelve a ganar','https://www.24h-lemans.com/en/news/toyota-racing-the-endurance-racing-titans-return-to-the-top-61278'],
['Total Motorsport (2026). Resultados de Le Mans','https://www.total-motorsport.com/24-hours-of-le-mans-results-2026/']]})

ampliar('05.09',{
tipo:'deporte',minutos:45,
pregunta:'¿Cómo se gana una carrera de dos semanas sin mapa?',
clave:'En un raid nadie conoce el recorrido. Cada mañana se recibe un **libro de ruta** con dibujos y rumbos, y hay que interpretarlo a toda velocidad. Gana quien se pierde poco, rompe poco y duerme algo.',
objetivos:['Explicar cómo se navega sin GPS libre.','Distinguir categorías y vehículos.','Conocer la historia del Dakar y sus sombras.','Valorar riesgos propios y ajenos.'],
requiere:['05.06'],abre:[],
origen:[
'**Thierry Sabine** se perdió en moto en el desierto y volvió con una idea. El primer **París-Dakar** salió en **diciembre de 1978**.[^1] Cruzaba el Sáhara hasta Senegal. Sabine murió en 1986 en un accidente de helicóptero durante la prueba.',
'La edición de **2008 se canceló** por amenazas terroristas. El rally pasó a **Sudamérica** de 2009 a 2019 y a **Arabia Saudí** desde 2020.[^1] La guerra de Irán obligó a trasladar la edición de **2027 a Portugal y Marruecos**.[^2] España ha ganado mucho: Carlos Sainz y Nani Roma en coches, y Marc Coma, Joan Barreda o Laia Sanz han sido grandes nombres en motos.'],
hitos:[[1978,'Sale el primer París-Dakar.'],[1986,'Muere Thierry Sabine.'],[2001,'Jutta Kleinschmidt, primera mujer que gana.'],[2004,'Nani Roma gana en motos.'],[2008,'Edición cancelada.'],[2009,'Primera edición en Sudamérica.'],[2014,'Nani Roma gana también en coches.'],[2020,'Arabia Saudí.'],[2024,'Cuarta victoria de Carlos Sainz.'],[2027,'Recorrido previsto entre Portugal y Marruecos.']],
reglas:[
{t:'Etapas y enlaces',p:['Cada día hay una **especial** cronometrada y uno o varios enlaces. Se suman los tiempos de todas. Por la noche se duerme en el **vivac**, un campamento que se mueve con la carrera.']},
{t:'El libro de ruta',p:['Da distancias, rumbos y dibujos de cada desvío. El GPS **no enseña el camino**: solo avisa al acercarse a puntos obligatorios.[^3] Saltarse uno cuesta minutos de sanción.']},
{t:'Etapa maratón',p:['En algunas jornadas está **prohibida la ayuda externa**. Los pilotos reparan solos y duermen en una tienda. Ahí se ve quién ha cuidado el vehículo.']},
{t:'Categorías',p:[{lista:['**Motos**, con pilotos que navegan solos.','**Coches** de varios niveles, con copiloto.','**Ligeros**: prototipos pequeños y vehículos de serie.','**Camiones** de más de 3.500 kilos.[^1]','**Clásicos**, en una prueba de regularidad aparte.']},'En motos existe una clase sin mecánicos, **Original**: cada participante arregla la suya con una sola caja de herramientas.']}],
tecnica:[
{t:'Leer la arena',p:['La arena fría de la mañana es más dura. Las dunas se suben **con inercia** y se corona despacio, porque detrás puede haber un corte. Para no hundirse se baja la **presión de las ruedas**.']},
{t:'Navegar y conducir',p:['En moto, el piloto pasa el rollo digital con el pulgar mientras va a más de 100 por hora. Si el rumbo no cuadra, lo correcto es **parar y volver** al último punto seguro. Seguir las huellas de otros puede llevarte a su error.']}],
tactica:[
{t:'No ganar la etapa de hoy',p:['Quien gana sale primero al día siguiente y **abre pista sin huellas**. A veces conviene ceder minutos para perseguir. En motos hay bonificaciones de tiempo para compensar a quien abre.']},
{t:'Compañeros y piezas',p:['En los equipos grandes, un piloto retrasado puede dar **una rueda o una suspensión** al líder. Algunos camiones corren cargados de recambios para sus propios coches.']}],
competiciones:[
{n:'Rally Dakar',q:'El más conocido.[^1]',c:'Cada enero'},
{n:'Mundial de Rally-Raid',q:'Incluye el Dakar y otras pruebas.[^3]',c:'Cada temporada'},
{n:'Bajas',q:'Carreras de uno a tres días, como la Baja Aragón.',c:'Cada temporada'}],
cifras:[
{n:'Recorrido previsto en 2027',v:'7.684 km',d:'Prólogo y doce etapas.',f:2},
{n:'Diferencia en motos en 2026',v:'2 segundos',d:'Tras dos semanas de carrera.',f:4},
{n:'Camión',v:'más de 3.500 kg',d:'Límite de la categoría.',f:1},
{n:'Duración',v:'10 a 15 días',d:'En el Dakar.',f:3}],
vigentes:[
{n:'Ganadores en coches',v:'Nasser Al-Attiyah y Fabian Lurquin',d:'Dakar 2026, con Dacia. Nani Roma fue segundo.',f:4,revisada:'2026-12-31'},
{n:'Ganador en motos',v:'Luciano Benavides',d:'Dakar 2026, con KTM.',f:4,revisada:'2026-12-31'},
{n:'Ganadores en Challenger',v:'Pau Navarro y Jan Rosa',d:'Dakar 2026.',f:4,revisada:'2026-12-31'},
{n:'Próxima edición',v:'del 9 al 23 de enero de 2027',d:'De Portimão a Marrakech, según lo anunciado.',f:2,revisada:'2026-12-31'}],
practica:{t:'Una excursión por pistas',p:['Dos amigas salen en todoterreno por una zona semidesértica. El móvil pierde la señal a los veinte kilómetros.',{nota:'Nunca vayas con un solo vehículo a una zona sin cobertura. Lleva agua para el doble de lo previsto, avisa de la ruta y la hora de vuelta, y si te averías **quédate junto al coche**. Circula solo por pistas permitidas.'}],preguntas:[
['¿Qué deberían haber hecho antes?',['Descargar el mapa, llevar uno en papel y dejar dicho a alguien **cuándo avisar** a emergencias si no vuelven.']],
['No encuentran el desvío. ¿Qué hacen?',['Volver al último punto seguro, aunque dé pereza. Es lo que hacen los buenos navegantes.','Probar caminos gasta gasolina y multiplica el error.']]]},
ejercicios:[
{p:'El libro dice «desvío en el kilómetro 42,6». Tu cuentakilómetros marca un 1 % de más. ¿Qué leerás al llegar?',r:43.03,u:'km',tol:.02,pista:'42,6 × 1,01.',sol:'**43,03 kilómetros**. Por eso se calibra en puntos conocidos.'},
{p:'Te desvías 5 grados durante 10 kilómetros. ¿A cuántos metros del punto acabas, aproximadamente?',r:872,u:'m',tol:5,pista:'10.000 × sen 5°.',sol:'10.000 × 0,0872 = **872 metros**.'},
{p:'Una etapa de 420 kilómetros se hace a 84 km/h de media. ¿Cuántas horas son?',r:5,u:'h',tol:0,pista:'Divide.',sol:'**5 horas**, sin contar los enlaces.'}],
abierta:{p:'¿Debe un rally así atravesar lugares pobres? Escribe una opinión con matices.',
rubrica:['Menciono a las víctimas ajenas a la carrera.','Reconozco algún beneficio.','Pongo condiciones concretas.','No hablo en nombre de quienes viven allí.'],
modelo:'Empiezo por lo más incómodo: en el Dakar han muerto pilotos, pero también vecinos y niños que miraban. Ellos no eligieron el riesgo. Un deporte que pasa a 150 por hora junto a una aldea tiene una deuda que no se paga con camisetas. También es cierto que lleva dinero unos días, arregla alguna pista y enseña paisajes que el público no conocería. No sé cuánto de ese dinero se queda, y cuando no lo sé prefiero no presumir de él. Si yo organizara la prueba pondría cuatro condiciones. Las poblaciones, siempre en enlace y a velocidad limitada. Un acuerdo escrito con cada municipio, explicado en su lengua. Un fondo que pague los daños sin esperar a un juicio. Y publicar cada año los heridos ajenos a la carrera con el mismo tamaño de letra que los ganadores. Si algún tramo no puede cumplirlas, se quita, aunque sea el más bonito. Me gustaría terminar con lo que piensa quien vive allí, pero no lo he preguntado. Esa sería la primera llamada, y no la mía.'},
resumen:['En un raid nadie conoce la ruta de antemano.','El GPS solo confirma puntos obligatorios.','El Dakar nació en 1978 y ha cambiado de continente.','Ganar hoy puede perjudicar mañana.','En la etapa maratón no hay ayuda externa.','Ante la duda, se vuelve al último punto seguro.'],
vocabulario:[['Libro de ruta','Instrucciones con distancias, rumbos y dibujos.'],['Vivac','Campamento de la carrera.'],['Especial','Parte cronometrada.'],['Etapa maratón','Jornada sin asistencia externa.'],['Punto de paso','Lugar por el que es obligatorio pasar.'],['Rumbo','Dirección medida en grados.']],
test:[
['¿Qué muestra el GPS en un raid?',['Toda la ruta','Solo la confirmación de ciertos puntos','La posición de los rivales'],1,'Se navega con el libro de ruta.'],
['¿Qué desventaja tiene ganar una etapa?',['Sales primero y sin huellas','Pierdes el motor','Te quitan puntos'],0,'Los demás siguen tu rastro.'],
['¿Dónde se corrió de 2009 a 2019?',['En África','En Arabia Saudí','En Sudamérica'],2,'Tras cancelarse en 2008.'],
['Si el rumbo no cuadra, ¿qué conviene?',['Seguir las huellas','Volver al último punto seguro','Acelerar'],1,'Las huellas pueden ser de otro perdido.'],
['¿Qué se hace con las ruedas en la arena?',['Bajar la presión','Subir la presión','Cambiarlas por lisas'],0,'Aumenta la huella.'],
['¿Qué es la etapa maratón?',['La más larga a pie','La última','Una jornada sin ayuda externa'],2,'El equipo repara lo que pueda.']],
fuentes:[
['Wikipedia. Rally Dakar','https://en.wikipedia.org/wiki/Dakar_Rally'],
['La Nación (2026). Dakar 2027: fechas y recorrido','https://www.lanacion.com.ar/deportes/dakar-2027-cuando-empieza-fechas-recorrido-y-donde-ver-en-vivo-nid28122026/'],
['Wikipedia. Los raids','https://en.wikipedia.org/wiki/Rally_raid'],
['Motorsport.com (2026). Ganadores del Dakar 2026','https://es.motorsport.com/dakar/news/todos-ganadores-rally-dakar2026-cada-categoria/10790784/']]})

ampliar('05.10',{
tipo:'deporte',minutos:45,
pregunta:'¿Qué une a una carrera de saltos, una de doce horas y una sin cronómetro?',
clave:'La moto de campo. En **motocross** gana el primero que llega en un circuito de tierra con saltos. En **enduro** se suman tiempos por el monte. En **trial** no importa la velocidad: gana quien menos pone el pie en el suelo.',
objetivos:['Diferenciar las tres disciplinas.','Saber puntuar una zona de trial.','Conocer las posturas básicas.','Practicar sin dañar a nadie ni al monte.'],
requiere:[],abre:[],
origen:[
'El motocross nació en el Reino Unido. La primera carrera conocida, un *scramble*, fue en **Camberley en 1924**.[^1] El enduro viene de las pruebas de regularidad por caminos. El trial, de carreras en las que los jueces miraban **cómo** se superaba un obstáculo.',
'Cataluña es una potencia mundial. Aquí nacieron marcas como Bultaco, Montesa, Ossa y Gas Gas. **Toni Bou** ha ganado todos los títulos mundiales de trial desde 2007, al aire libre y bajo techo. **Laia Sanz** sumó decenas entre trial y enduro. En motocross, **Jorge Prado** fue campeón del mundo.'],
hitos:[[1913,'Primeros Seis Días Internacionales.'],[1924,'Primer scramble en Camberley.'],[1947,'Primer Motocross de las Naciones.'],[1957,'Mundial de motocross.'],[1975,'Mundial de trial.'],[2007,'Primer título de Toni Bou.'],[2026,'Toni Bou llega a cuarenta títulos.']],
reglas:[
{t:'Motocross',p:['Hasta **cuarenta motos** salen a la vez tras una valla. En un gran premio hay dos mangas de unos **30 minutos y dos vueltas**. Se suman los puntos de las dos. El *supercross* es su versión en estadio, más corta y con saltos más técnicos.']},
{t:'Enduro',p:['Se recorre un circuito largo con **horarios fijos** en los controles: llegar tarde o pronto penaliza. Dentro hay **especiales cronometradas** que deciden el orden.[^2] Las motos llevan luces y matrícula, porque cruzan caminos abiertos.']},
{t:'Trial',p:['Se superan **zonas** de rocas, troncos o cortados en un tiempo corto. Cada fallo suma.[^3]',{tabla:{cab:['Qué pasa','Puntos'],filas:[['Limpio, sin apoyar','0'],['Un apoyo','1'],['Dos apoyos','2'],['Más apoyos','3'],['Caída o salir de la zona','5']],pie:'Gana quien menos puntos tiene.'}}]}],
tecnica:[
{t:'De pie y con las rodillas',p:['La posición básica es **de pie**, con los codos altos y las rodillas apretando la moto. Las piernas son la mejor suspensión. Sentado se va solo en curvas y en rectas lisas.']},
{t:'Saltar',p:['En el aire, **acelerar** levanta la rueda delantera y **frenar atrás** la baja. Se aterriza en la rampa de caída y con algo de gas. Quedarse corto es lo que rompe muñecas y tobillos.']},
{t:'El equilibrio en trial',p:['La moto no tiene asiento. Se usan **embrague, freno y cuerpo** para pararse encima de una piedra, recolocar la rueda a saltos y volver a salir.']}],
tactica:[
{t:'La salida, media carrera',p:['En motocross, quien llega primero a la primera curva ve la pista. Los demás comen **barro y piedras** y se exponen a caídas en grupo.']},
{t:'Mirar la zona andando',p:['En trial se recorre antes a pie. La persona que acompaña, **el mochilero**, avisa del tiempo, aconseja la trazada y sujeta la moto si cae.']}],
competiciones:[
{n:'Mundial de Motocross',q:'Categorías MXGP y MX2.[^4]',c:'Cada temporada'},
{n:'Motocross de las Naciones',q:'Por equipos de tres; se descarta el peor resultado.[^5]',c:'Cada otoño'},
{n:'Mundial de Enduro',q:'En 2026 ganó Josep García.[^6]',c:'Cada temporada'},
{n:'Seis Días Internacionales de Enduro',q:'Prueba por países.',c:'Cada año'},
{n:'TrialGP y X-Trial',q:'Al aire libre y bajo techo.',c:'Cada temporada'}],
cifras:[
{n:'Títulos mundiales de Toni Bou',v:'40',d:'Veinte al aire libre y veinte bajo techo.',f:7},
{n:'Primer scramble',v:'1924',d:'En Camberley.',f:1},
{n:'Máximo de una zona de trial',v:'5 puntos',d:'Por fallo.',f:3},
{n:'Equipo en el Naciones',v:'3 pilotos',d:'Tres mangas.',f:5}],
vigentes:[
{n:'Campeón de MXGP',v:'Jeffrey Herlings',d:'2026.',f:4,revisada:'2026-12-31'},
{n:'Campeón de MX2',v:'Guillem Farrés',d:'2026, con Triumph.',f:4,revisada:'2026-12-31'},
{n:'Campeón de EnduroGP',v:'Josep García',d:'2026.',f:6,revisada:'2026-12-31'},
{n:'Campeón de TrialGP',v:'Toni Bou',d:'2026. Vigésimo consecutivo.',f:7,revisada:'2026-12-31'},
{n:'Motocross de las Naciones',v:'Bélgica',d:'2026, en Ernée. Lucas y Sacha Coenen y Liam Everts.',f:5,revisada:'2026-12-31'}],
practica:{t:'Primera moto de campo',p:['Una persona de 30 años quiere empezar. Le ofrecen una moto de motocross de 450 centímetros cúbicos muy barata.',{nota:'Casco, gafas, botas altas, rodilleras, peto y guantes desde el primer día. Ve siempre acompañado. Fuera de un circuito, infórmate: circular campo a través está prohibido en gran parte de España y daña el suelo y la fauna.'}],preguntas:[
['¿La compra?',['No. Una 450 es demasiado **violenta** para aprender. Mejor una de enduro suave de 125 o 250 y un curso en circuito.']],
['¿Qué le recomendarías practicar primero?',['**Trial**. Enseña equilibrio, embrague y mirada a poca velocidad. Casi todos los buenos pilotos de campo lo han hecho.']]]},
ejercicios:[
{p:'En doce zonas de trial una piloto hace siete limpias, tres con un apoyo, una con tres puntos y un fallo. ¿Cuántos puntos suma?',r:11,u:'puntos',tol:0,pista:'0 + 3 + 3 + 5.',sol:'**11 puntos**.'},
{p:'En el Naciones, un equipo queda 1.º, 4.º, 2.º, 9.º, 3.º y 15.º en sus seis resultados. Se descarta el peor. ¿Cuánto suma?',r:19,u:'puntos',tol:0,pista:'Quita el 15.',sol:'1 + 4 + 2 + 9 + 3 = **19**. Gana la suma más baja.'},
{p:'Una moto despega a 54 km/h y está 1,2 segundos en el aire. Sin contar el rozamiento, si casi toda la velocidad es horizontal, ¿cuántos metros avanza?',r:18,u:'m',tol:0,pista:'54 km/h son 15 m/s.',sol:'15 × 1,2 = **18 metros**.'}],
abierta:{p:'Una asociación vecinal quiere prohibir las motos en un monte y un club quiere seguir. Propón un acuerdo.',
rubrica:['Recojo razones de las dos partes.','Propongo zonas y horarios.','Incluyo cómo se controla.','Hay una fecha para revisar.'],
modelo:'He escuchado a los dos. Los vecinos hablan de ruido los domingos, de caminos con surcos y de un susto con una familia que paseaba. El club dice que lleva treinta años, que limpia el monte cada primavera y que los del susto no eran socios. Creo que los dos dicen la verdad. Propuesta: las motos dejan los senderos y se concentran en la antigua cantera, que ya está degradada y queda a dos kilómetros de las casas. Horario, sábados de diez a dos y un miércoles al mes por la tarde. En época de cría, de marzo a junio, se cierra si lo pide el guarda forestal. El club pone matrícula grande a sus motos, para que se sepa quién es quién, y un límite de ruido medido con sonómetro. Quien salga de la zona pierde la licencia del club tres meses. A cambio, el ayuntamiento tramita el permiso de la cantera, que hoy no existe. Lo probamos un año y el 15 de enero nos sentamos con las quejas recibidas delante. No quedará contento nadie del todo. Lo prefiero a una prohibición que solo cumplan los que ya cumplían.'},
resumen:['Motocross: gana quien llega primero.','Enduro: se suman tiempos y se cumplen horarios.','Trial: gana quien menos apoya el pie.','Se conduce de pie, con las rodillas apretando.','Toni Bou tiene cuarenta títulos mundiales.','Fuera de un circuito hay que informarse de las normas.'],
vocabulario:[['Manga','Cada una de las carreras de un gran premio.'],['Scramble','Nombre antiguo del motocross.'],['Zona','Recorrido con obstáculos que se puntúa en trial.'],['Limpio','Zona sin ningún apoyo.'],['Mochilero','Ayudante del piloto de trial.'],['Especial','Tramo cronometrado del enduro.']],
test:[
['¿Cómo se gana en trial?',['Con más velocidad','Con menos puntos','Con más saltos'],1,'Los puntos son fallos.'],
['¿Cuánto cuesta una caída en una zona?',['5 puntos','1 punto','10 segundos'],0,'Es el máximo.'],
['¿Qué disciplina usa controles horarios?',['Motocross','Trial','Enduro'],2,'Y especiales cronometradas.'],
['En el aire, ¿qué baja la rueda delantera?',['Acelerar','Tocar el freno trasero','Soltar el manillar'],1,'Acelerar la levanta.'],
['¿Dónde se corrió el primer scramble?',['En Camberley','En Barcelona','En Milán'],0,'En 1924.'],
['¿Cuántos pilotos forman un equipo en el Naciones?',['Uno','Cinco','Tres'],2,'Se descarta el peor resultado.']],
fuentes:[
['Wikipedia. Motocross','https://en.wikipedia.org/wiki/Motocross'],
['Wikipedia. Enduro','https://en.wikipedia.org/wiki/Enduro'],
['Wikipedia. Trial','https://en.wikipedia.org/wiki/Motorcycle_trials'],
['Wikipedia. Mundial de Motocross de 2026','https://en.wikipedia.org/wiki/2026_FIM_Motocross_World_Championship'],
['Wikipedia. Motocross de las Naciones','https://en.wikipedia.org/wiki/Motocross_of_Nations'],
['EnduroGP (2026). Josep García, campeón del mundo','https://www.endurogp.com/2026/07/19/josep-garcia-crowned-2026-fim-endurogp-world-champion-on-day-two-at-polisport-gp-of-france/'],
['Honda (2026). Toni Bou, vigésimo título seguido','https://global.honda/en/newsroom/news/2026/2260907beng.html']]})

ampliar('05.11',{
tipo:'tema',minutos:45,
pregunta:'¿Cómo se llega a la Fórmula 1 desde un circuito de karts?',
clave:'Por una escalera de categorías que dura unos diez años y cuesta muchísimo dinero. El **karting** enseña lo esencial. Después llegan los monoplazas: Fórmula 4, Regional, Fórmula 3 y Fórmula 2. Casi nadie llega arriba, y el talento no es el único filtro.',
objetivos:['Explicar qué enseña el karting.','Ordenar los peldaños hasta la Fórmula 1.','Saber qué es la superlicencia.','Hablar con claridad del coste.'],
requiere:['05.01'],abre:[],
desarrollo:[
{t:'Un invento de garaje',p:['**Art Ingels** construyó el primer kart en California en **1956**, con un motor pequeño y cuatro tubos.[^1] Era barato y divertido. Hoy hay desde karts de alquiler hasta un campeonato del mundo.']},
{t:'Un coche sin nada que esconda el error',p:['Un kart no tiene suspensión ni diferencial: las dos ruedas traseras giran **a la vez**. Para girar hay que **levantar la rueda interior**, usando el giro y la flexión del chasis. Si se entra mal, el kart se frena solo.','Por eso enseña tanto: trazada, frenada, adelantar y defenderse. También cansa. Las costillas y los antebrazos lo notan.']},
{t:'La escalera',p:[{tabla:{cab:['Peldaño','Qué se aprende'],filas:[['Karting','Trazar, adelantar, correr en grupo'],['Fórmula 4','Cambio, alerones, trabajar con ingenieros'],['Regional','Más carga y circuitos grandes'],['Fórmula 3','Gestionar ruedas ante la F1'],['Fórmula 2','Paradas, potencia y carreras largas']],pie:'Camino habitual. No es obligatorio pasar por todos.'}},'Las categorías usan **coches iguales o casi iguales**, para que se vea al piloto. Aun así, el equipo importa: unos preparan mejor que otros.']},
{t:'La superlicencia',p:['Para correr en Fórmula 1 hace falta un permiso especial. Exige **18 años**, con alguna excepción a los 17, y **40 puntos** sumados en tres temporadas.[^2] Cada campeonato da puntos según el puesto. También se piden kilómetros de prueba y un examen del reglamento.','Se endureció después de que **Max Verstappen** debutara en 2015 con 17 años.']},
{t:'Lo que cuesta',p:['No hay una tarifa única, pero un año de karting internacional se mide en **decenas o cientos de miles de euros**, y uno de Fórmula 2 puede costar **millones**. Lo pagan la familia, patrocinadores o la **academia** de un equipo. La propia federación reconoce que los costes han subido y prueba formatos más baratos.[^1]']},
{t:'Las mujeres en la escalera',p:['Ninguna corre en Fórmula 1 desde hace décadas. La última que tomó la salida fue **Lella Lombardi**, en 1976. Hay menos niñas en los karts, menos dinero para ellas y pocos ejemplos. **F1 Academy**, un campeonato femenino creado en 2023, busca dar kilómetros y visibilidad.']},
{t:'Otras salidas',p:['La Fórmula 1 tiene 22 plazas. Pero se puede vivir de correr en **resistencia, turismos, rallies o IndyCar**. Y alrededor trabajan ingenieras, mecánicos, entrenadores y comisarios. Para la mayoría, el karting será una afición estupenda.']}],
debate:{probado:['El primer kart se construyó en 1956.','Un kart gira levantando la rueda trasera interior.','La superlicencia exige 40 puntos en tres temporadas.'],
discutido:[['¿Es una meritocracia?',['Quien llega es muy bueno. Lo que no sabemos es cuántos igual de buenos se quedaron por dinero a los once años.']],['¿Conviene una categoría solo para mujeres?',['Da oportunidades y ejemplos. Quien la critica teme que se quede aparte. Su éxito se medirá por cuántas pasan después a las categorías mixtas.']]]},
practica:{t:'La niña que siempre adelanta',p:['Una niña de nueve años gana en los karts de alquiler. Un equipo ofrece a su familia un año de campeonato por más de lo que ganan en seis meses.'],preguntas:[
['¿Qué le preguntarías al equipo?',['Qué incluye y qué no: ruedas, motores, viajes y **roturas**. Y que lo ponga por escrito.']],
['¿Qué alternativa propones?',['Un campeonato **local con kart alquilado** y que siga con otro deporte. A esa edad no se pierde ningún tren.','La familia no debería endeudarse por esto. Y conviene preguntarle a ella qué le gusta: quizá solo es estar con sus amigos.']]]},
ejercicios:[
{p:'Un kart da una vuelta de 1.200 metros en 54 segundos. ¿Cuál es su velocidad media?',r:80,u:'km/h',tol:0,pista:'22,2 m/s por 3,6.',sol:'1.200 / 54 × 3,6 = **80 km/h**.'},
{p:'Una piloto tiene 12 puntos de un año y 18 de otro. ¿Cuántos necesita el tercero para la superlicencia?',r:10,u:'puntos',tol:0,pista:'Hasta 40.',sol:'40 - 30 = **10 puntos**.'},
{p:'De 2.000 niños que compiten, 22 plazas de Fórmula 1 se renuevan a razón de dos al año. En diez años, ¿qué porcentaje podría llegar como mucho?',r:1,u:'%',tol:0,pista:'20 entre 2.000.',sol:'20 / 2.000 = **1 %**. Es un ejemplo optimista y con números inventados.'}],
abierta:{p:'Diseña una beca de karting para un municipio con 15.000 euros al año.',
rubrica:['Ajusto el número de plazas al dinero.','Explico cómo se elige.','Evito premiar solo a quien ya corre.','Mido si funciona.'],
modelo:'Con 15.000 euros no voy a hacer un campeón del mundo, así que no lo prometería. Lo usaría para que prueben muchos y sigan algunos. Dividiría el dinero en dos. Con 5.000, cuatro jornadas abiertas en los colegios públicos, con karts de alquiler, casco incluido y autobús. Calculo unas ciento veinte niñas y niños. Con los otros 10.000, un grupo de ocho becados durante el curso, dos tardes al mes, con monitora, material prestado y seguro. Para elegir no miraría solo el crono del primer día, porque ganaría quien ya ha corrido. Miraría cuánto mejoran entre la primera y la tercera tanda y cómo tratan a los demás. La mitad de las plazas serían para niñas, y habría prioridad por renta. Los becados ayudarían también en el taller: cambiar una rueda, limpiar una cadena y apuntar tiempos en una hoja. Igual de ahí sale una mecánica. Al acabar el año contaría cuántos siguen, cuántos se han hecho daño y qué dicen ellos en una encuesta corta. Si solo siguen los que ya podían pagárselo, habré fallado y cambiaría el sistema.'},
resumen:['El kart enseña lo básico porque no perdona errores.','La escalera sigue con F4, Regional, F3 y F2.','La superlicencia exige 18 años y 40 puntos.','El dinero filtra tanto como el talento.','F1 Academy busca abrir camino a las mujeres.','Hay más formas de vivir del motor que la Fórmula 1.'],
vocabulario:[['Kart','Vehículo pequeño de competición sin suspensión.'],['Monoplaza','Coche de un solo asiento y ruedas descubiertas.'],['Superlicencia','Permiso para correr en Fórmula 1.'],['Academia','Programa de jóvenes de un equipo.'],['Diferencial','Pieza que permite girar a distinta velocidad a dos ruedas.']],
test:[
['¿Qué le falta a un kart?',['Frenos','Suspensión','Volante'],1,'Flexiona el chasis.'],
['¿Cuántos puntos pide la superlicencia?',['40','100','25'],0,'En tres temporadas.'],
['¿Qué categoría está justo antes de la Fórmula 1?',['La Fórmula 4','El karting','La Fórmula 2'],2,'Corre en los mismos circuitos.'],
['¿Cómo gira bien un kart?',['Con las cuatro ruedas cargadas igual','Levantando la trasera interior','Con el freno de mano'],1,'Porque no hay diferencial.'],
['¿Cuándo se construyó el primer kart?',['En 1956','En 1923','En 1980'],0,'En California.'],
['¿Quién fue la última mujer en salir en un gran premio?',['Michèle Mouton','Jutta Kleinschmidt','Lella Lombardi'],2,'En 1976.']],
fuentes:[
['Wikipedia. Karting','https://en.wikipedia.org/wiki/Kart_racing'],
['Wikipedia. La superlicencia de la FIA','https://en.wikipedia.org/wiki/FIA_Super_Licence']]})

ampliar('05.12',{
tipo:'deporte',minutos:45,
pregunta:'¿Por qué girar siempre a la izquierda es tan difícil?',
clave:'Porque se hace a más de 300 por hora, con otros treinta coches pegados y un muro al lado. **IndyCar** y **NASCAR** son las grandes series de Estados Unidos. La **Fórmula E** es otra cosa: coches eléctricos en los que gana quien mejor administra la batería.',
objetivos:['Distinguir las tres categorías.','Entender qué es un óvalo y el rebufo.','Explicar la gestión de energía.','Conocer a los campeones de 2026.'],
requiere:[],abre:[],
origen:[
'Las **500 Millas de Indianápolis** se corren desde **1911**.[^1] El ganador bebe **leche**, una costumbre de los años treinta. NASCAR nació en el sur del país, entre coches de calle modificados, y su copa principal empezó en **1949**.[^2]',
'La **Fórmula E** se estrenó en **Pekín en 2014** y es campeonato del mundo desde 2020.[^3] Corre sobre todo en circuitos urbanos. En IndyCar manda un español, **Álex Palou**, nacido en Sant Antoni de Vilamajor.'],
hitos:[[1911,'Primeras 500 Millas de Indianápolis.'],[1949,'Empieza la copa de NASCAR.'],[2001,'Muere Dale Earnhardt en Daytona.'],[2014,'Primera carrera de Fórmula E.'],[2020,'La Fórmula E pasa a ser campeonato del mundo.'],[2021,'Primer título de Álex Palou.'],[2026,'Quinto título de Palou.']],
reglas:[
{t:'IndyCar',p:['Monoplazas con un **mismo chasis**, de Dallara, y motores **Honda o Chevrolet**.[^4] Corren en óvalos, circuitos y calles. Como los coches se parecen mucho, las carreras son muy abiertas. Aquí sí se **reposta**.']},
{t:'NASCAR',p:['Coches pesados con aspecto de turismo, sobre todo en **óvalos**. La temporada tiene **26 carreras regulares** y un final de diez con **16 pilotos**.[^2] Cada carrera se divide en **segmentos** que dan puntos. Con una bandera amarilla el grupo se junta de nuevo.']},
{t:'Fórmula E',p:['Coches eléctricos de hasta **322 km/h**. Salen con **menos energía de la que necesitarían** para ir a fondo. En el **modo ataque** el piloto sale de la trazada, pisa una zona marcada y recibe más potencia unos minutos. En algunas carreras hay una **recarga rápida** de 30 segundos.[^3]']}],
tecnica:[
{t:'El óvalo',p:['Las curvas tienen **peralte**, es decir, están inclinadas. El coche se prepara para girar solo hacia la izquierda. El aire cambia con cada rival cercano: uno detrás puede **descolocarte** sin tocarte. Se corrige con milímetros de volante.']},
{t:'El rebufo',p:['Detrás de otro coche hay menos resistencia. Dos coches en fila van más rápido que uno solo. En los óvalos largos de NASCAR se forman **trenes** y se empujan con el parachoques.']},
{t:'Conducir sin gastar',p:['En Fórmula E se levanta el pie antes de frenar y el motor **recupera energía** como un generador. Se adelanta mucho, porque ir primero gasta más.']}],
tactica:[
{t:'El ojeador',p:['En los óvalos, una persona en lo alto de la tribuna dice por radio si hay alguien **al lado**. El piloto apenas ve. Su «libre» decide cada adelantamiento.']},
{t:'Parar con amarilla',p:['Repostar y cambiar ruedas durante una neutralización cuesta poco. Algunos se quedan fuera para ganar posición con ruedas viejas. Las últimas veinte vueltas son **otra carrera**.']}],
competiciones:[
{n:'500 Millas de Indianápolis',q:'33 coches y 800 kilómetros.[^1]',c:'Cada mayo'},
{n:'IndyCar Series',q:'Óvalos, circuitos y calles.',c:'De marzo a septiembre'},
{n:'NASCAR Cup Series',q:'36 carreras con puntos. La más famosa es la de Daytona.',c:'De febrero a noviembre'},
{n:'Mundial de Fórmula E',q:'Temporada de invierno a verano.',c:'Cada temporada'}],
cifras:[
{n:'Parrilla de Indianápolis',v:'33 coches',d:'Tradicional.',f:1},
{n:'Final de NASCAR',v:'10 carreras, 16 pilotos',d:'Formato de 2026.',f:2},
{n:'Velocidad de la Fórmula E',v:'322 km/h',d:'Máxima del coche actual.',f:3},
{n:'Recarga en carrera',v:'30 segundos',d:'Añade 3,85 kWh.',f:3}],
vigentes:[
{n:'Campeón de IndyCar',v:'Álex Palou',d:'2026. Cuarto seguido y quinto en total.',f:5,revisada:'2026-12-31'},
{n:'Ganador de Indianápolis',v:'Felix Rosenqvist',d:'2026.',f:5,revisada:'2026-12-31'},
{n:'Campeón de NASCAR',v:'Kyle Larson',d:'2026. Tercer título.',f:6,revisada:'2026-12-31'},
{n:'Campeón de Fórmula E',v:'Pascal Wehrlein',d:'Temporada 2025-26, con Porsche. Segundo título.',f:7,revisada:'2026-12-31'}],
practica:{t:'Conducir gastando menos',p:['Haces 40 kilómetros diarios en un coche eléctrico. Quieres usar lo que hacen en Fórmula E.',{nota:'No sigas de cerca a un camión para ahorrar. El rebufo funciona, pero a esa distancia no hay tiempo para frenar. En carretera abierta es ilegal y mortal.'}],preguntas:[
['¿Qué idea sí sirve?',['**Anticipar**: levantar el pie pronto y dejar que el coche recupere energía antes del semáforo.']],
['¿Cuál ahorra más en autovía?',['Bajar la **velocidad**. La resistencia del aire crece con su cuadrado: a 110 se gasta bastante menos que a 130.']]]},
ejercicios:[
{p:'500 millas a 1,609 kilómetros cada una, ¿cuántos kilómetros son?',r:804.5,u:'km',tol:1,pista:'Multiplica.',sol:'**804,5 kilómetros**.'},
{p:'Una recarga da 3,85 kWh en 30 segundos. ¿Qué potencia media es?',r:462,u:'kW',tol:1,pista:'30 segundos son 1/120 de hora.',sol:'3,85 × 120 = **462 kW**.'},
{p:'Por resistencia del aire, ¿cuántas veces más fuerza hace falta a 130 que a 110 km/h?',r:1.4,u:'veces',tol:.01,pista:'(130 / 110) al cuadrado.',sol:'1,182² = **1,40 veces**.'}],
abierta:{p:'Convence a alguien que se aburre con los óvalos para ver los últimos veinte minutos de uno.',
rubrica:['Empiezo por su objeción.','Explico dos cosas concretas que mirar.','No exagero.','Acabo con una propuesta fácil.'],
modelo:'Tienes razón en una cosa: visto de lejos, parece una lavadora. Pero no te pido tres horas, solo los últimos veinte minutos. Fíjate en dos detalles. El primero es la fila. Cuando un coche se mueve hacia fuera para adelantar, pierde el rebufo y se queda solo contra el viento. Si nadie le sigue, cae cinco puestos en diez segundos. Así que tiene que convencer a un rival de que le empuje. Van a 300 y están negociando. El segundo es la bandera amarilla. Toda la ventaja se borra de golpe y todos deben decidir en medio minuto si cambian ruedas o se quedan delante con las viejas. Escucha la radio: se oye dudar a gente muy lista. No te voy a decir que sea mejor que una carrera en Spa. Hay óvalos sosos, y cuando hay un accidente grande se me quitan las ganas. Hazme un favor: elige un coche cualquiera, el del color más feo, y síguelo solo a él. Si después de veinte minutos no te importa dónde acaba, no insisto más y vemos lo que tú quieras.'},
resumen:['IndyCar usa coches muy parecidos en todo tipo de pistas.','NASCAR termina con una fase final de diez carreras.','La Fórmula E se gana administrando energía.','El rebufo hace que dos coches corran más que uno.','En los óvalos, un ojeador avisa por radio.','Álex Palou suma cinco títulos de IndyCar.'],
vocabulario:[['Óvalo','Circuito con curvas hacia un mismo lado.'],['Peralte','Inclinación de la curva.'],['Rebufo','Zona de poca resistencia detrás de un coche.'],['Modo ataque','Potencia extra de la Fórmula E.'],['Segmento','Parte de una carrera de NASCAR que da puntos.'],['Regeneración','Recuperar energía al frenar.']],
test:[
['¿Qué bebe el ganador de Indianápolis?',['Cava','Leche','Zumo'],1,'Una tradición de los años treinta.'],
['¿Cómo se activa el modo ataque?',['Pasando por una zona fuera de la trazada','Parando en boxes','Pidiéndolo por radio'],0,'Se pierde algo de tiempo al hacerlo.'],
['¿Qué hace el ojeador de un óvalo?',['Cambia ruedas','Pone sanciones','Avisa por radio de quién hay al lado'],2,'El piloto casi no ve.'],
['¿Quién ganó IndyCar en 2026?',['Kyle Larson','Álex Palou','Pascal Wehrlein'],1,'Su quinto título.'],
['¿Cuándo empezó la Fórmula E?',['En 2014','En 1949','En 2020'],0,'En Pekín.'],
['¿Por qué no conviene liderar siempre en Fórmula E?',['Da menos puntos','Está prohibido','Se gasta más energía'],2,'Los de detrás aprovechan el rebufo.']],
fuentes:[
['Wikipedia. 500 Millas de Indianápolis','https://en.wikipedia.org/wiki/Indianapolis_500'],
['Wikipedia. NASCAR Cup Series','https://en.wikipedia.org/wiki/NASCAR_Cup_Series'],
['Wikipedia. Fórmula E','https://en.wikipedia.org/wiki/Formula_E'],
['Wikipedia. IndyCar Series','https://en.wikipedia.org/wiki/IndyCar_Series'],
['Wikipedia. Temporada 2026 de IndyCar','https://en.wikipedia.org/wiki/2026_IndyCar_Series'],
['NASCAR (2026). Kyle Larson gana su tercer título','https://www.nascar.com/news-media/2026/11/08/kyle-larson-claims-third-cup-title-after-a-chase-run-for-the-ages/'],
['GT Report (2026). Wehrlein, campeón de Fórmula E','https://www.gt-report.com/2026/08/17/pascal-wehrlein-secures-second-formula-e-championship-as-taylor-barnard-claims-first-career-victory-at-london-e-prix-season-finale/']]})

ampliar('05.13',{
tipo:'tema',minutos:50,
pregunta:'¿Cómo sale alguien andando de un choque a 192 por hora?',
clave:'Porque muchas piezas trabajan a la vez. El coche se **rompe a propósito** para gastar energía, la célula donde va el piloto **no se rompe**, el HANS sujeta la cabeza, el halo la protege y el mono gana segundos contra el fuego. Ninguna basta por sí sola.',
objetivos:['Explicar por qué importa el tiempo de frenada.','Saber qué hacen casco, HANS y halo.','Entender el diseño de un circuito.','Trasladar tres ideas al coche de calle.'],
requiere:['05.01'],abre:[],
desarrollo:[
{t:'No mata la velocidad, mata parar de golpe',p:['En un choque hay que perder toda la velocidad. Si se hace en **más distancia**, la fuerza es menor. De eso se encargan las zonas que se deforman, las barreras de neumáticos y las escapatorias. El habitáculo, en cambio, debe ser **rígido**.']},
{t:'El HANS',p:['En un choque frontal, el cinturón para el cuerpo, pero la cabeza sigue. El tirón puede romper la base del cráneo. El HANS es un **collar rígido** sobre los hombros, unido al casco con dos correas. Lo idearon **Robert Hubbard y Jim Downing**. En las pruebas de 1989 redujo cerca de un **80 %** la energía sobre cabeza y cuello.[^1]','Muchos pilotos lo rechazaban por incómodo. **Dale Earnhardt** lo llamó «esa maldita soga». En 2001 murió en Daytona con una fractura de ese tipo.[^1] Poco después empezó a ser obligatorio en casi todas partes.']},
{t:'El halo',p:['Es un arco de **titanio** sobre la cabeza, obligatorio en Fórmula 1 desde **2018**. Pesa entre 7 y 9 kilos. La federación simuló 40 accidentes y calculó un **17 % más de supervivencia**.[^2] Gustó poco: decían que era feo. Desde entonces ha parado ruedas, coches y barreras.']},
{t:'Baréin, 2020',p:['**Romain Grosjean** chocó a **192 km/h** contra una barrera metálica. El impacto fue de **67 veces la gravedad**. El coche se partió, la barrera se abrió y ardió la gasolina. Estuvo unos **28 segundos** dentro del fuego y salió por su pie, con quemaduras en las manos.[^3]',{tabla:{cab:['Pieza','Qué hizo'],filas:[['Halo','Apartó la barrera de la cabeza'],['HANS','Sujetó el cuello'],['Célula','Quedó entera'],['Mono','Ganó segundos ante el fuego'],['Coche médico','Llegó en 11 segundos']],pie:'Resumen del accidente, [^3].'}}]},
{t:'El casco',p:['Protege de golpes, de objetos y del fuego. Por dentro lleva un material que **se aplasta una sola vez**. Por eso, después de un golpe fuerte, hay que cambiarlo aunque parezca nuevo. Debe ir ajustado: si baila, no sirve.']},
{t:'El circuito también se diseña',p:['**Escapatorias** de asfalto o grava, barreras que absorben, muros lejos de la trazada y puestos de comisarios con extintores. La grava frena bien a una moto caída, pero puede **hacer volcar** a un coche. Por eso hay circuitos que gustan a unos y no a otros.']},
{t:'Motos: otro problema',p:['No hay célula que proteja. Se intenta que el piloto **resbale** y no golpee nada. El mono lleva un **airbag** con sensores que se hincha en milésimas, antes de tocar el suelo. El peligro mayor es que otra moto te alcance.']}],
debate:{probado:['Aumentar la distancia de frenada reduce la fuerza.','El HANS reduce la carga sobre el cuello.','Un casco golpeado pierde capacidad de proteger.'],
discutido:[['¿Se arriesga más quien se siente protegido?',['Hay pilotos que adelantan con menos miedo que antes. Aun así, los muertos han bajado mucho, así que el balance es claro. La pregunta sirve para no relajar las sanciones.']],['¿Escapatorias de asfalto o de grava?',['El asfalto permite seguir y casi no castiga el error. La grava castiga y evita abusar de los límites, pero puede causar vuelcos.']]]},
practica:{t:'Tu coche de todos los días',p:['Vas a llevar a un niño de cuatro años a 200 kilómetros. El reposacabezas está bajo y llevas una maleta suelta detrás.',{nota:'Silla infantil adecuada a su talla, a contramarcha mientras sea posible. Cinturón siempre, también detrás. Nada suelto en el habitáculo.'}],preguntas:[
['¿Qué corriges?',['Subir el **reposacabezas** hasta la altura de la cabeza: hace parte del trabajo del HANS si te golpean por detrás. Y la maleta, al maletero.']],
['¿Por qué tanto lío con la maleta?',['En un choque a 50 km/h, veinte kilos pueden golpear como **más de media tonelada**.']]]},
ejercicios:[
{p:'Un coche choca a 50 km/h y se para en 0,5 metros. ¿Cuántas veces la gravedad soporta? Usa a = v² / (2d).',r:19.7,u:'g',tol:.3,pista:'13,9 m/s.',sol:'13,89² / 1 = 192,9 m/s²; entre 9,8 son **19,7 g**.'},
{p:'Y si el morro cede 1 metro, ¿cuántas veces son?',r:9.8,u:'g',tol:.2,pista:'El doble de distancia, la mitad de fuerza.',sol:'**9,8 g**.'},
{p:'Una cabeza con casco pesa 6,5 kilos. A 67 g, ¿cuántos kilos «pesaría»?',r:435.5,u:'kg',tol:1,pista:'Multiplica.',sol:'6,5 × 67 = **435,5 kilos** de fuerza equivalente.'}],
abierta:{p:'Un piloto dice: «sin peligro esto no es un deporte». Contéstale.',
rubrica:['Entiendo lo que quiere decir.','Separo dificultad y peligro.','Uso un caso real.','Termino sin sermón.'],
modelo:'Creo que entiendo lo que dices. El respeto que sientes al entrar en una curva rápida forma parte de lo que amas, y si alguien lo quitara del todo te quedarías con un videojuego. Pero me parece que mezclas dos cosas. Lo difícil es entrar a 250 en una curva con medio metro de margen. Lo peligroso es que detrás haya un muro sin proteger. Puedes quitar lo segundo y lo primero sigue igual de difícil. Con el halo pasó eso. Muchos pilotos lo odiaban, y se decía que mataba la esencia. En Baréin, en 2020, Grosjean salió del fuego andando y él mismo, que había estado en contra, dijo que le había salvado la vida. Nadie echa de menos la versión en la que no sale. Además, el peligro no lo pagas solo tú. Lo pagan el comisario que corre hacia el coche, el rival que no pudo esquivarte y quien te espera en casa. Exige circuitos que castiguen el error con tiempo, no con huesos. Ahí estoy contigo: una salida de pista que no cuesta nada también estropea la carrera.'},
resumen:['Frenar en más distancia reduce la fuerza.','El habitáculo es rígido y el resto se deforma.','El HANS sujeta la cabeza y el halo la protege.','Varias piezas juntas salvaron a Grosjean.','Un casco golpeado se cambia.','En la calle: cinturón, reposacabezas y nada suelto.'],
vocabulario:[['HANS','Collar que limita el movimiento de la cabeza.'],['Halo','Arco de titanio sobre el puesto de conducción.'],['Célula de supervivencia','Parte rígida donde va el piloto.'],['Zona deformable','La que se rompe para gastar energía.'],['Escapatoria','Espacio para frenar fuera de pista.'],['Fuerza g','Aceleración medida en veces la gravedad.']],
test:[
['¿Qué debe ser rígido en un coche de carreras?',['El morro','La célula del piloto','Las barreras'],1,'Lo demás se deforma.'],
['¿Qué evita el HANS?',['El tirón del cuello','El fuego','Los pinchazos'],0,'Une casco y hombros.'],
['¿Desde cuándo es obligatorio el halo en F1?',['Desde 1994','Desde 2001','Desde 2018'],2,'Con muchas críticas al principio.'],
['¿Qué haces con un casco tras un golpe fuerte?',['Lavarlo','Cambiarlo','Apretarlo más'],1,'El interior se aplasta una vez.'],
['¿Cuántos segundos estuvo Grosjean en el fuego?',['Unos 28','Unos 3','Unos 90'],0,'Salió por su pie.'],
['Si se dobla la distancia de frenada, ¿qué pasa con la fuerza?',['Se dobla','No cambia','Se reduce a la mitad'],2,'Con la misma velocidad inicial.']],
fuentes:[
['Wikipedia. El dispositivo HANS','https://en.wikipedia.org/wiki/HANS_device'],
['Wikipedia. El halo','https://en.wikipedia.org/wiki/Halo_(safety_device)'],
['ESPN (2025). La tecnología que salvó a Romain Grosjean','https://global.espn.com/racing/f1/story/_/id/44617489/five-years-2020-f1-bahrain-grand-prix-tech-saved-romain-grosjean-life']]})

ampliar('05.14',{
tipo:'tema',minutos:45,
pregunta:'¿Dónde se pierden las tres décimas?',
clave:'La **telemetría** dibuja lo que hace el coche en cada metro de la vuelta. Si pones tu línea encima de la de otra persona, ves dónde se separan. La regla útil es mirar primero **dónde** se pierde, luego **qué** hiciste distinto y, al final, **por qué**.',
objetivos:['Leer una gráfica de velocidad.','Interpretar la diferencia acumulada.','Reconocer errores típicos.','Usar los datos con una sola idea por tanda.'],
requiere:['05.02'],abre:[],
desarrollo:[
{t:'Qué se mide',p:['Un Fórmula 1 lleva **más de 120 sensores**.[^1] Para aprender bastan cuatro líneas: **velocidad, acelerador, freno y volante**. En karts y motos de aficionado, un GPS y un acelerómetro dan casi todo.']},
{t:'El eje es la distancia',p:['En horizontal no va el tiempo, sino el **metro de la vuelta**. Así la misma curva queda en el mismo sitio para los dos pilotos. Si fuera el tiempo, las líneas se irían desplazando y no se podrían comparar.']},
{t:'Leer la velocidad',p:['Cada **valle** es una curva y cada **pico**, el final de una recta. Mira cuatro puntos:',{lista:['Dónde empieza a caer: la **frenada**.','El punto más bajo: la **velocidad mínima**.','Dónde vuelve a subir: el **gas**.','La pendiente de subida: la **salida**.']}]},
{t:'La diferencia acumulada',p:['Es una línea que dice cuánto tiempo llevas ganado o perdido **hasta ese metro**. Si sube, estás perdiendo justo ahí; si baja, ganando; si va plana, vais iguales. Empieza siempre por ella: evita analizar una curva donde no pasa nada.']},
{t:'Errores con firma propia',p:[{tabla:{cab:['En la gráfica','Suele ser'],filas:[['Valle muy bajo y corto','Frenar tarde y de más'],['Gas que sube y baja','Entrar demasiado rápido'],['Hueco entre freno y gas','Dejar rodar el coche'],['Dos golpes de volante','Coche que resbala']],pie:'Pistas, no sentencias.'}}]},
{t:'La trazada detrás de los datos',p:['Girar tarde da un **vértice tardío**: se entra más lento y se sale más rápido. Girar pronto hace lo contrario, y es un fallo típico de principiante.[^2] En una curva que da a una recta larga suele ganar la salida. La gráfica enseña las dos cosas: un poco menos de velocidad en el valle y mucha más en el pico siguiente.']},
{t:'Una cosa cada vez',p:['De una vuelta se pueden sacar veinte conclusiones. Nadie puede aplicarlas a la vez. Elige **la curva donde más pierdes** y un solo cambio. Sal, compruébalo y vuelve. Compara también varias vueltas tuyas: si cambian mucho entre ellas, el primer objetivo es **repetir**.']}],
debate:{probado:['Comparar por distancia alinea las curvas.','Un vértice tardío favorece la salida.','Las condiciones cambian entre vueltas.'],
discutido:[['¿Hace a los pilotos más iguales?',['Un novato puede copiar la frenada de un campeón al metro. Eso acerca a todos. Otros creen que la diferencia real está en adaptarse cuando la pista cambia, y eso no se copia.']],['¿Deberían ser públicos los datos?',['Ya se publican en parte y el público los disfruta. Los equipos temen enseñar demasiado. Para aprender, serían oro.']]]},
practica:{t:'Dos vueltas en un simulador',p:['Tu vuelta es 0,42 segundos más lenta que la de tu amiga. La diferencia acumulada sube 0,05 en la frenada, 0,07 en el centro de la curva 3 y 0,30 en la recta que viene después.'],preguntas:[
['¿Dónde pierdes de verdad?',['En la **recta**, pero la causa está antes: sales de la curva 3 más lento y lo arrastras.']],
['¿Qué pruebas?',['Frenar cinco metros antes y abrir gas antes, con el coche ya recto. Solo eso, en cinco vueltas.','Si la línea de la recta baja, sigo. Si no, vuelvo a lo de antes y pruebo otra cosa.']]]},
ejercicios:[
{p:'Sales de una curva a 100 km/h y tu rival a 104. Si mantuvierais esas velocidades durante 500 metros, ¿cuántos segundos perderías?',r:.69,u:'s',tol:.01,pista:'500 / 27,78 y 500 / 28,89.',sol:'18,00 - 17,31 = **0,69 segundos**. En la realidad es menos, porque las velocidades se acercan.'},
{p:'Un sensor mide 100 veces por segundo. A 180 km/h, ¿cada cuántos metros hay un dato?',r:.5,u:'m',tol:0,pista:'50 m/s entre 100.',sol:'**0,5 metros**.'},
{p:'En cinco vueltas haces 62,1; 62,9; 61,8; 63,0 y 62,2 segundos. ¿Cuál es la media?',r:62.4,u:'s',tol:0,pista:'312 entre 5.',sol:'**62,4 segundos**. Entre la mejor y la peor hay 1,2: falta constancia.'}],
abierta:{p:'Escribe el informe que le darías a una piloto inventada tras su primera tanda. Máximo tres puntos.',
rubrica:['Empiezo por algo que funciona.','Señalo una pérdida principal con número.','Propongo un solo cambio.','Explico cómo sabremos si sirve.'],
modelo:'Hola, Irene. Primer punto: las curvas rápidas están muy bien. En la 5 y la 6 vas igual que la referencia y repites la vuelta casi calcada, así que no las toques. Segundo punto: de las seis décimas que te faltan, cuatro están en un solo sitio, la horquilla y la recta siguiente. Frenas ocho metros más tarde que la referencia y ahí ganas cinco centésimas. Luego esperas casi un segundo sin freno ni gas mientras el coche termina de girar. Por eso llegas al final de la recta nueve kilómetros por hora más lenta. No es que te falte valor: te sobra al entrar. Tercer punto, lo que te pido. Frena en el cartel de cien y piensa solo en abrir gas cuando veas la salida. Te va a parecer lento. Hazlo cinco vueltas seguidas y no mires el crono. Después miramos juntas una sola cosa: la velocidad al final de la recta. Si sube cinco kilómetros por hora, hemos acertado, aunque el tiempo todavía no sea bueno. Tengo más cosas apuntadas, pero te las diré mañana. Bebe agua.'},
resumen:['Se compara por distancia, no por tiempo.','La diferencia acumulada dice dónde mirar.','Un valle muy bajo suele ser frenar de más.','Lo que pierdes en la recta nace en la curva.','Se cambia una sola cosa por tanda.','Primero constancia, luego velocidad.'],
vocabulario:[['Telemetría','Datos del coche enviados o grabados a distancia.'],['Diferencia acumulada','Tiempo ganado o perdido hasta cada punto.'],['Velocidad mínima','La más baja de una curva.'],['Vértice tardío','Tocar el interior más adelante.'],['Tanda','Grupo de vueltas seguidas.']],
test:[
['¿Qué va en el eje horizontal?',['La hora','La distancia de la vuelta','La temperatura'],1,'Así coinciden las curvas.'],
['Si la diferencia acumulada va plana, ¿qué ocurre?',['Vais igual de rápido en ese tramo','Pierdes mucho','El sensor falla siempre'],0,'Solo importa el cambio.'],
['¿Qué sugiere un gas que sube y baja?',['Una recta','Falta de gasolina','Una entrada demasiado rápida'],2,'El coche no acepta la potencia.'],
['¿Cuántos cambios conviene probar por tanda?',['Diez','Uno','Ninguno'],1,'Si no, no sabes cuál funcionó.'],
['¿Qué da un vértice tardío?',['Mejor salida','Entrada más rápida','Menos distancia siempre'],0,'A cambio se entra más lento.'],
['Pierdes tiempo en toda una recta. ¿Dónde buscas la causa?',['En el motor siempre','En el viento','En la salida de la curva anterior'],2,'La velocidad se arrastra.']],
fuentes:[
['Jalopnik. La telemetría de la Fórmula 1, explicada','https://jalopnik.com/formula-one-telemetry-explained-1845819678/'],
['Wikipedia. La trazada','https://en.wikipedia.org/wiki/Racing_line']]})

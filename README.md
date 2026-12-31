# Grado autodidacta de Deportes

Web de estudio sobre deportes: reglas, técnica, táctica, historia, fisiología, datos, economía y Juegos Olímpicos. El plan está en [PLAN.md](PLAN.md): 225 temas en 17 bloques y once rutas. El formato de las fichas está en [PLANTILLA.md](PLANTILLA.md).

## Qué hay

- Fichas de deporte con origen, reglas, técnica y táctica, competiciones, cifras clave, práctica, test y fuentes enlazadas.
- Fichas de tema para lo transversal, con lo que está probado y lo que se discute.
- Récords, campeones y calendarios con el día en que se comprobaron. A los seis meses la web avisa.
- Rutas, buscador, repaso espaciado, exámenes, respuestas escritas y copia de seguridad del progreso.
- Uso sin conexión y tema oscuro.

Las marcas `[x]` del plan indican las fichas escritas.

## Uso local

Hace falta Node 22. No hay dependencias que instalar.

```
node build.mjs     # genera index.html y dist/
node check.mjs     # comprueba el plan, las fichas, el código y lo que se publica
```

`index.html` es la web completa en un solo archivo y se abre con doble clic. `dist/` es la versión ligera para publicar.

## Escribir una ficha

1. Añádela a su archivo de `src/bloques/` siguiendo la plantilla.
2. Marca su línea con `[x]` en `PLAN.md`.
3. Ejecuta los dos comandos de arriba.

`check.mjs` exige todos los apartados, que cada cifra cite una fuente de la lista, que toda fuente se use y que los datos que cambian lleven `revisada:'AAAA-MM-DD'`.

## Cómo está hecha

| Archivo | Qué hace |
|---|---|
| `build.mjs` | Lee el plan y las fichas y genera la web |
| `src/ampliadas.js` | Pinta las fichas y corrige el test |
| `src/app.js` | Portada, menú y navegación |
| `src/repaso.js` | Repaso espaciado, preguntas falladas y rutas |
| `src/progreso.js` | Página de progreso y copia de seguridad |
| `src/buscador.js` | Índice y búsqueda |
| `src/partes.js`, `src/sw.js` | Descarga por partes y uso sin conexión |
| `src/secciones/` | Una carpeta por sección, como los exámenes |

El progreso se guarda en el navegador con claves que empiezan por `grado-deportes-v1`, separado del de las webs hermanas.

## Publicación

GitHub Actions comprueba cada subida a `main`. La publicación en GitHub Pages está apagada por ahora: se enciende en el trabajo `publicar` de `.github/workflows/deploy.yml`, donde se explica qué línea cambiar. El flujo «Revisar enlaces» prueba las direcciones externas el día 1 de cada mes y lista los datos con más de seis meses sin comprobar.

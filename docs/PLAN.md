# Plan de trabajo

Estado: ✅ hecho · 🔄 en curso · ⏸ pendiente de aprobación · ⬜ por hacer

Cada etapa tiene su ficha en [stages/](stages/), con tareas, entregables y punto de aprobación. Para empezar una, basta con decir **"Empieza E1"**, **"Empieza E2"**…

| Etapa | Qué | Estado | Aprobación |
|---|---|---|---|
| [E0](stages/E0-preparacion.md) | Preparación | ✅ (faltan 2 tareas de Iñigo) | — |
| [E1](stages/E1-inventario-contenido.md) | Inventario de contenido → [audit/](audit/), mapa final en [project-map.md](audit/project-map.md) | ✅ aprobado 2026-10-19 | — |
| [E2](stages/E2-direccion-artistica.md) | Dirección artística → [prototypes/E2/](../prototypes/E2/), [design/](design/) | ✅ aprobado 2026-10-20 (v3) | — |
| [E3](stages/E3-base-y-prueba-transicion.md) | Proyecto base + prueba de la transición → [design/transition.md](design/transition.md) | ✅ aprobado 2026-10-21 (la transición puede revisarse más adelante, con el proyecto más completo) | — |
| [E4](stages/E4-pocket-os.md) | Pocket OS funcional (+ móvil) | ✅ aprobado 2026-10-23 (con el cambio de las secciones como página) | — |
| [E5](stages/E5-infinite-canvas.md) | Infinite Canvas + transición definitiva | ✅ aprobado 2026-10-23 (universo de proyectos) | — |
| [E6](stages/E6-contenido-real.md) | Contenido real y casos de estudio | Iñigo la da por completada (2026-10-23); ver nota en Decisiones abiertas | Textos aprobados |
| [E7](stages/E7-pulido.md) | Pulido y detalles distintivos | ✅ visto bueno visual 2026-10-23; Iñigo pasa a E8 | Visto bueno visual |
| [E8](stages/E8-validacion-y-lanzamiento.md) | Validación y lanzamiento a la raíz | 🔄 empezado 2026-10-23 | Web publicada |

Correspondencia con las 6 fases del brief original: E1+E2 = Fase 1 · E3 = nueva (riesgo técnico) · E4 = Fase 2 · E5 = Fase 3 · E6 = Fase 4 · E7 = Fase 5 · E8 = Fase 6.

---

## Pendiente de Iñigo

- [ ] `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` en PowerShell (solo si quieres usar npm desde PowerShell; desde Bash ya funciona)
- [x] Primer commit + push (2026-10-21: `452bc9a` en `origin/main`). Este repo firma con «Iñigo Díez Osúa <idiezosua@gmail.com>» (config local) y su remoto lleva el usuario `inigo-diez@` para usar la cuenta personal; el resto de repos sigue con el correo de Afi.
- [ ] Cuando quieras publicar la versión de prueba: Settings → Pages → Source «GitHub Actions» y lanzar el workflow `Deploy to GitHub Pages` (manual) desde Actions
- [x] CV en `materials/cv/`
- [ ] Responder a [audit/missing.md](audit/missing.md) (datos y cifras por confirmar)
- [ ] (Recomendado) Borrar del repo antiguo `assets/resume/Varad_Bhogayata_Resume.pdf`, que es el CV de otra persona

## Decisiones abiertas

- **Versión para móvil (2026-11-27, sin commit).** Iñigo pide que el móvil tenga su propia versión, cómoda, en vez de la de escritorio reducida (decisión del 2026-10-25, ya retirada). Elegido por él: el dispositivo solo en la home; botón «Menú» con las secciones a pantalla completa; Proyectos como tarjetas con portada; texto alineado a la izquierda en móvil. Hecho y comprobado en Edge y WebKit a 390 px (sin desbordes ni errores); en móvil las secciones se abren sin la transición de la pantalla (no hay dispositivo acoplado donde aterrizar). Pendiente: que Iñigo lo vea en su móvil y dé el visto bueno.

- **Hackathones · CercaSalud Madrid (DATAMAD 2026), empezado 2026-11-27.** Decidido por Iñigo: colección nueva «01 Hackathones» y las demás pasan a 02–05; 01 y 02 en la misma fila; sección «Hackathones» en el dispositivo, 4.ª entrada (tras Proyectos), como página acoplada; vídeo alojado en el portfolio (720p); sin nota de asistencia de IA; README de la entrega (`entrega_DATAMAD2026/proyectos/35/README.md`). Publicado en `origin/main` (`9e7a12f`): lienzo, portada, vídeo, destacados y README. **Falta:** página del proyecto con el vídeo y el recorrido problema → datos y método → comparación → resultados y límites (2–3 capturas; enlaces a la app, GitHub y la presentación en PDF); la sección del dispositivo (10 entradas: medir filas cortadas a 1280/1366/1440 y móvil); la entrada en Trayectoria («Participación en DATAMAD 2026 con CercaSalud Madrid», fase final, enlazada). **Preguntas a Iñigo:** ¿51.489 sola en la portada, con «frente a 9.421» en el primer destacado?; ¿estado «Terminado»?; ¿es ese README el del repositorio publicado?

- **E8 · en curso (empezada 2026-10-23).** Primera entrega hecha (SEO, validación automática, rendimiento, accesibilidad, seguridad) y guía de lanzamiento: [stages/E8-validacion-y-lanzamiento.md](stages/E8-validacion-y-lanzamiento.md#estado-2026-10-23). Decisiones de Iñigo (2026-10-23/24) y estado:
  - **No se publica en la raíz con borradores.** Casos completos para los destacados y ficha compacta para el resto, con el aviso «Ficha resumida. Consulta la metodología y los resultados en el repositorio.» solo donde el README tiene ambas cosas (`repoHasDetail`; comprobado en los 12 sobre las copias del 2026-10-19). Hecho para las 9 fichas compactas. **Destacados elegidos por Claude (Iñigo lo delegó):** uno por colección: biomarcadores (01), simulación del WTI (02), morosidad (03, hecho) y Figuris (04). Faltan los casos de biomarcadores, WTI y Figuris.
  - **Morosidad auditada (2026-10-24):** el preprocesamiento antes de la partición no cambia nada y `atraso` tampoco (sin ella, mismo AUC), pero 2.325 de los 8.399 registros (27,7 %) son copias exactas y 973 de los 2.520 clientes de test tenían su copia en entrenamiento. Sin copias, el Random Forest pasa de F1 0,90 a 0,84 (AUC 0,76; detecta el 94 % de los morosos y reconoce al 32 % de los que pagan) y sigue siendo el mejor; la referencia «todos morosos» da F1 0,82. El caso se reescribió con esas cifras, todas generadas por `scripts/charts/morosidad-crediticia.py`. **Pendiente de Iñigo:** actualizar el README del repo (sigue diciendo F1 0,90).
  - **Coches y portátiles (auditoría decidida el 2026-10-23 para antes de E8):** coches tiene 3.512 filas idénticas salvo el ID (18 %), que el notebook no elimina, y la media de precio por fabricante se calcula con todos los datos antes de partir; portátiles, 19 repetidas (1,8 %), sin revisar el notebook. Sus cifras (R² 0,77 y 0,82) siguen publicadas. **Decidido por Iñigo (2026-10-24): se quedan como están; no se auditan más proyectos.**
  - **Texto de la home:** saludo «Hola, soy Iñigo Díez Osúa» sin punto final; debajo, «con formación en» seguido por los cinco términos rotativos y, a continuación, el párrafo justificado que comienza «Graduado en Química y actualmente cursando el Máster en Ciencia de Datos e Inteligencia Artificial en Afi Global Education». La frase «Analizo datos, construyo modelos y compruebo qué resultados se sostienen.» se retiró a petición de Iñigo (2026-10-24). La cabecera lleva su nombre a la izquierda; el menú del dispositivo usa los mismos nombres que las páginas.
  - **Atenuación del lienzo quitada:** el proyecto abierto se distingue por el encuadre y el borde; la barra superior lleva un degradado blanco para que los proyectos no choquen con su texto al pasar por debajo. Hecho.
  - **`portfolio-v1`:** queda como repositorio archivado; no se anuncia `/portfolio-v1/` (recuperarlo sería una tarea aparte).
  - **Commit local de recuperación:** `afdc8d9` (2026-10-23), sin `logos/`. Lo hecho después, sin commit.

- **E7 · cerrada (2026-10-23).** Cuatro entregas (logo, rendimiento, lienzo, sonidos; menú sin vuelta, nombre «iDO Pocket», tipografía; revisión página por página; materiales, tiempos y los tres detalles). Iñigo dio el visto bueno visual, decidió dejar 01–04 de la vista previa de Proyectos en Geist (excepción anotada en design-system.md) y pidió pasar a E8. No consta si hizo la pasada a mano de girar, abrir y volver que había pedido antes de cerrar. Estado: [stages/E7-pulido.md](stages/E7-pulido.md#estado-2026-10-23).

- **E6 · Iñigo la da por completada (2026-10-23, al pedir E7).** Contexto: se empezó con un caso de estudio piloto (`morosidad-crediticia`): [stages/E6-contenido-real.md](stages/E6-contenido-real.md#estado-2026-10-23). En disco (comprobado el 2026-10-23), solo `morosidad-crediticia` tiene el caso de estudio completo; los otros 12 siguen con `sections: []` y «Secciones del caso de estudio (E6)» en su `todo`.

- **E5 · cerrada (aprobada el 2026-10-23).** Contexto original: qué hay, cómo probarlo y mediciones: [stages/E5-infinite-canvas.md](stages/E5-infinite-canvas.md#estado-2026-10-23). Para probar: `npm run build`, `npx vite preview --port 4173` y abrir http://localhost:4173/portfolio-personal/ (o `npm run dev`). Puntos que conviene que veas:
  - **Cambio de rumbo (2026-10-23):** la primera versión con pilas no era lo que querías. Ahora es un universo con los 13 proyectos a la vista; al pinchar uno se despliega en «De qué va», sus datos destacados y el README completo con el enlace a GitHub. Diste el visto bueno a las capturas.
  - **Imágenes:** hueco con el número de referencia hasta el final (decisión tuya). Dentro del README, las figuras salen como «[Figura: …]».
  - **Dos README en inglés** (`biomarcadores-salud-mental` y `optimizacion-ml-vs-rsm`): resuelto el 2026-10-23, se traducen (ver Decisiones tomadas).
  - **Dos ganchos del mapa de E1 corregidos** al comprobarlos en su README: `optimizacion-ml-vs-rsm` compara RSM con **cuatro** modelos de ML (no cinco) y `precio-vehiculos` entrena regresión lineal, árboles, Random Forest, XGBoost y una red neuronal (no «cuatro familias»). Corregido también en [audit/project-map.md](audit/project-map.md).
  - **Dos dudas que el README parece responder:** resueltas el 2026-10-23 (ver Decisiones tomadas).
  - **Rendimiento:** la transición al lienzo va a 130–149 fps (p95 9–12 ms), más pesada que antes (≈ 160 fps, p95 6 ms), porque el lienzo tiene ahora todas las portadas y sus tarjetas. Sigue por encima de 60 fps; queda para E7, como el primer fotograma en frío (79–109 ms).
  - Al volver a la home desde el lienzo con un proyecto abierto, primero se cierra y la cámara vuelve a la composición inicial (0,42 s) y luego se encoge la pantalla (brief §7).
  - Esc en el lienzo ya no vuelve a la home: cierra el proyecto abierto (para volver: ATRÁS o INICIO del dispositivo, Inicio del HUD o el atrás del navegador).
  - La lista de proyectos usa la cifra y su etiqueta seguidas; en algunos queda raro («4 criterios un ranking propio de prioridad»). Es texto de E6.
  - Decidido por Iñigo al empezar:
  - **Los 13 proyectos en el lienzo ya en E5**, con lo verificado (título, cifra destacada, gancho y stack de su README). Imagen y caso de estudio completo siguen en E6 (`TODO(content)`).
  - **Móvil: lista por colecciones** en lugar del lienzo (la transición de la pantalla lleva a ella).
  - **Abrir un proyecto: la tarjeta crece** hasta la página del caso de estudio; al volver se encoge y el lienzo sigue donde estaba. (Con el universo, la página se abre desde «Página del proyecto →» del proyecto desplegado.)
  - Commit local de E4 antes de empezar (`c981272`, hecho).
  - Según el brief, sin preguntar: las flechas desplazan el lienzo (el dispositivo acoplado solo recibe el teclado cuando tiene el foco); al volver a la home, la cámara regresa primero a la composición inicial y después la pantalla se encoge; zoom con pellizco; tarjetas sin imagen hasta E6.

- **E4 · cerrada (aprobada el 2026-10-23).** Contexto original: Qué hay, cómo probarlo y mediciones: [stages/E4-pocket-os.md](stages/E4-pocket-os.md#estado-2026-10-21). Para probar: `npm run dev` y abrir http://localhost:5173/portfolio-personal/; Mi música con datos de prueba: añadir `?musica=prueba` (se queda para la sesión; `?musica=no` lo quita). Puntos que conviene que veas (no he cambiado nada de lo acordado por ellos):
  - ⏮ y ⏭ en «Sonando» **cargan** la pista, como se acordó: si sonaba música, la nueva queda en pausa hasta pulsar el centro.
  - ATRÁS desde «Sonando» descarga el reproductor y la música se para al volver a la lista, no solo al salir de Mi música: en la lista no hay ningún control visible del reproductor.
  - En móvil, arrastrar el dedo sobre la pantalla del dispositivo mueve la selección, así que no desplaza la página si el gesto empieza ahí.
  - Al empezar la transición al lienzo, el reflejo del suelo desaparece de golpe (no puede viajar con el cuerpo hasta la esquina).
  - **(Nuevo, 2026-10-23)** Sobre mí, Trayectoria, Habilidades, Formación y Contacto se abren como su página: la pantalla crece y el dispositivo queda acoplado (abajo a la izquierda en escritorio, arriba de la página en móvil). CV y Mi música siguen dentro. Conviene que lo veas en tu portátil y en el móvil: `?musica=prueba` para Mi música.
  - En el acoplado de las páginas, las áreas táctiles de 44 px de ATRÁS e INICIO se solapan por su tamaño (como en el lienzo): pulsar ATRÁS puede activar INICIO, pero las dos llevan a la home.
  - Tras la transición, el foco del teclado queda en el dispositivo acoplado, como en el lienzo: ↑ ↓ mueven su lista y Esc vuelve. Para desplazar la página con flechas hay que salir de él (Tab o clic en la página).
  - (Hecho en E5) «Mi música desde el dock»: el dispositivo acoplado del lienzo y el de las páginas llevan a Mi música (vuelve a la home y se abre allí).
  - Portadas de Mi música: hueco con una nota musical hasta tener tus canciones.

- **E3 · cerrada (aprobada el 2026-10-21).** Contexto original: visto bueno visual (vídeo y tira de fotogramas en `_reference/e3/`, explicación en [design/transition.md](design/transition.md)). Iñigo aprobó la técnica y pidió un único ajuste: un contorno gris fino alrededor de la pantalla mientras crece, que se desvanezca antes del final, con los mismos 730 ms y el mismo recorrido del cuerpo. **Hecho el 2026-10-20; falta que lo vea en la grabación.** Si lo da por bueno, E3 queda cerrada. Para probarla: `npm run dev` y abrir http://localhost:5173/portfolio-personal/ (con `?medir`, panel de fps; con `?tecnica=vt`, la alternativa). Decisiones técnicas de E3, **aprobadas el 2026-10-20**:
  - CSS con tokens (sin Tailwind): el dispositivo ya estaba hecho en CSS y así no hay que traducirlo.
  - Sin Motion por ahora: la transición usa la Web Animations API del navegador (0 KB). Se reconsidera en E4 y E5.
  - Router propio mínimo (sin react-router): la URL alimenta la misma máquina de estados que el dispositivo, así que el botón atrás del navegador ejecuta la misma transición.
  - URLs con barra final (`/proyectos/figuris/`): cada ruta es una carpeta con su `index.html`, que es lo que GitHub Pages sirve sin redirecciones.
  - Comprobaciones aplazadas: el primer fotograma en frío (48 ms) pasa a E4 y el lienzo en móvil, a E5. **E4 (2026-10-21):** medido junto a E3 en las mismas condiciones, sigue en 36–48 ms en las dos versiones; no se ha montado el lienzo por adelantado (ver [design/transition.md](design/transition.md#pendiente-para-e5)).
  - (Hecho en E4) El dispositivo de E3 estaba simplificado: menú con vista previa, lista de Proyectos en el lienzo, anillo (giro, ejes, rueda del ratón), teclas y teclado. El resto de entradas del menú abren su página convencional. Girar, inclinación, reflejo y botón lateral vuelven en E4. «Mi música» aparece en el menú, desactivada.

- **«Mi música»: propuesta v3 implementada en E4 (se aprueba con E4)** → [prototypes/musica/propuesta.html](../prototypes/musica/propuesta.html). Requisitos acordados (2026-10-20): sección personal **al final del menú (8.ª, después de CV)**; vista previa con portada, artista y pista seleccionada; canciones elegidas por Iñigo (las irá añadiendo al final), con una frase suya cada una y el reproductor oficial de Spotify; sin reproducción automática; si Spotify no carga, se mantienen el título y el enlace directo; entrada de auriculares discreta en el canto superior; los auriculares solo aparecen dentro de Mi música; «Sonando» sin controles de reproducción propios.
  - Decidido 2026-10-20:
    - La música se para al salir de Mi música; nunca sigue sonando sin un control visible.
    - El botón central en «Sonando» se prueba en E4 y solo reproduce o pausa si la API de Spotify es fiable. Hasta entonces, la reproducción queda en el reproductor oficial.
    - Ruta `/mi-musica`. Arriba solo una selección de enlaces, no las 8 entradas; las 8 están en el menú del dispositivo y en la lista móvil.
    - La entrada del canto superior se mantiene.
    - Enlaces de arriba aprobados: Proyectos · Sobre mí · Contacto · CV · GitHub ↗ · Mi música (se implementan al final). Trayectoria, Habilidades y Formación, desde el dispositivo, la lista móvil y el pie de las páginas interiores.
    - Filas del menú: 6,6 en escritorio. En móvil no bajan: el menú se desplaza y la lista de enlaces tiene áreas táctiles amplias.
    - Desde el dispositivo acoplado en el lienzo, Mi música vuelve a la home con la transición inversa y allí se conectan los auriculares.
  - Decidido 2026-10-21 (sustituye lo del botón central de arriba). **Comprobado en E4:** con el centro la posición avanza, se para y sigue; ⏮ ⏭ cargan la pista correcta, también si se pulsan antes de que cargue el reproductor; en 8 alternancias seguidas los controles no se desactivaron nunca:
    - El dispositivo controla el reproductor oficial de Spotify con su iFrame API: el centro reproduce o pausa, ⏮ y ⏭ cargan la canción anterior o siguiente, y «Sonando» muestra la posición real (evento `playback_update`). El reproductor oficial sigue visible. Si la API no responde, los controles del dispositivo se desactivan y queda el reproductor con su enlace.
    - Sin control de volumen: la iFrame API no lo ofrece. + y − no cambian el volumen.
    - Límites asumidos: sin sesión de Spotify en el navegador, el visitante oye 30 s por canción; se carga el script de Spotify en la página. En E8, revisar el aviso de cookies de terceros.
    - Sin Web API de Spotify (exigiría una clave secreta, que en una web estática quedaría expuesta).
- **Dispositivo, decidido 2026-10-21:** se mantienen ATRÁS e INICIO y el anillo a la izquierda. Se valoró quitar las teclas y centrar el anillo, y también una consola tipo PSP; se descartaron (ATRÁS es la única forma visible de volver desde «Sonando» en móvil, y el anillo centrado acerca el diseño al iPod).
  - Por aprobar:
    1. [x] **Auriculares v3** (aprobados 2026-10-21, con la cara en cúpula) (más realistas): volumen, cara acústica inclinada y sombra de contacto. Cable blanco, redondo y liso como en la foto de referencia de Iñigo (2026-10-20), con clavija y uniones blancas cilíndricas; sin mando ni letras. A la derecha en escritorio y debajo en móvil (cable por detrás del aparato). 2026-10-21: a petición de Iñigo, la parte que va en la oreja deja de ser plana: borde redondeado iluminado arriba a la izquierda, cara en cúpula que sobresale y se oscurece hacia el borde, y tapa central hundida con una ranura grabada (sin perforaciones, por la prohibición de rejillas).
    - Ejes de la rueda: **C, los símbolos de la foto (+ − ⏮ ⏭)**, elegidos por Iñigo y aplicados al dispositivo. El anillo sigue plateado. Comparación en [prototypes/E2/ejes.html](../prototypes/E2/ejes.html).
    - En «Sonando», ⏮ y ⏭ = pista anterior y siguiente (decidido 2026-10-20); + y − también pasan de pista; ATRÁS o Esc vuelven a la lista. Ningún eje controla el volumen. Los símbolos van en grafito suave `#5E636A`, como los iconos de las teclas.
  - Idea opcional (no hecha): cambio de color plata ↔ negro desde un menú "Ajustes". Ahora sería una 9.ª entrada.
  - Capturas de los prototipos: `scripts/dev/shot.ps1` (salen en `_reference/shots/`; para la propuesta, `-Dir prototypes/musica`). Pruebas del modelo de entrada: `prototypes/E2/_selftest.html` (30 comprobaciones).
- **Para E6 (contenido):** Trayectoria (= "Experiencia" de la web antigua: Grado + TFG) y Formación (Máster, Grado y 7 cursos) repiten el Grado, igual que en la web antigua. Decidir si Trayectoria se queda solo con el TFG o se reorienta cuando haya experiencia profesional.
- Formulario de contacto (Formspree), enlazar PDFs de certificados → ver audit/missing.md (no bloquean). La foto ya está en Sobre mí (2026-10-23).

## Decisiones tomadas

- 2026-10-23 · **E7, decisiones de Iñigo al empezar:**
  - **Logo:** su nuevo monograma «iDO» (`logos/Logotipo minimalista de Iñigo Díez Osúa.png`) sustituye a «○/» en favicon, imagen OG y trasera del dispositivo. Iñigo seguirá cambiando el logo (también la trasera); se adelanta con el actual.
  - **Detalles distintivos:** no se añaden; se afinan los tres que hay (transición, grabado de la trasera, números de referencia).
  - **Sonidos:** sí, desactivados por defecto y con un interruptor visible.
  - **Nombre del dispositivo: «iDO Pocket»**; su pantalla muestra solo «iDO». Sin «ID-01» en la trasera. Logo con sus colores originales.
  - **Menú del dispositivo sin vuelta:** se para en la primera y la última entrada.
  - **Tipografía:** se aplica la revisión que pegó Iñigo (jerarquía en las portadas del lienzo, saludo de la home más grande, ritmo entre bloques y títulos largos equilibrados); se mantiene Geist.
  - **Lienzo:** se mantiene el universo escalonado (descartada la rejilla compacta); solo letra pequeña más grande y la colección 01 despegada de la barra superior.

- 2026-10-23 · **Respuestas de Iñigo a los placeholders (E6)**, aplicadas:
  - `priorizacion-metabolitos`: sin patología concreta (no se menciona ninguna).
  - `optimizacion-ml-vs-rsm`: x₁ = tiempo de extracción, confirmado; la tarjeta ya lo nombra.
  - `simulacion-wti-montecarlo`: los 4 agentes con los nombres de su README (productor OPEC+, especulador técnico, creador de mercado, fondo geopolítico).
  - Stack de `priorizacion-metabolitos` y `simulacion-wti-montecarlo`: Iñigo no lo sabe; se muestra solo lo que lista el README.
  - Sin años del Grado ni del TFG, sin alcance del TFG, sin año de los proyectos y sin fecha de ningún curso. Se quitan las fechas de los cursos y el «Pendiente» de la lista; el máster mantiene «sept. 2026 – jul. 2027».
  - Foto: recorte cuadrado de `IMG_3145.jpg` (la misma que la del CV), hecho desde la original de 3024 × 4032 para que salga nítida, sin metadatos; en Sobre mí (`public/img/`, AVIF y WebP de 640 px).
  - README en inglés (`biomarcadores-salud-mental`, `optimizacion-ml-vs-rsm`): la tarjeta del lienzo muestra una **traducción completa al castellano** (nota «Traducido del inglés»); el enlace a GitHub lleva al original en inglés. Traducciones en `src/content/readmes/es/`, que `scripts/readmes.mjs` usa en lugar de la copia. Cifras comprobadas con un script contra el original (todas coinciden); fórmulas, nombres de variables, código y referencias, sin traducir. **Pendiente de que Iñigo revise la traducción.**
  - (Ya decidido en la misma fecha) `morosidad-crediticia` no usa SMOTE: el notebook no lo usa, así que no se menciona.

- 2026-10-23 · **E5 aprobada** (Iñigo, al pedir E6) y commit local. Para E6 decide: los gráficos se rehacen con los datos de sus carpetas locales (`Desktop/2020-2026`), indicando en cada uno la carpeta y el archivo para que confirme que es la versión publicada; las métricas de morosidad, portátiles y coches se publican como dice su README y **se auditan las fugas de información antes de E8** (su roadmap lo pide antes de difundirlas).

- 2026-10-23 · **E5: el lienzo es un universo** (Iñigo, tras ver la versión con pilas): todos los proyectos a la vista con su portada (imagen al final); al pinchar uno, «De qué va», sus destacados y el README completo (copias del 19 de octubre) con el enlace a GitHub. Hecho y pendiente de aprobación. Sin Motion: el despliegue es CSS (muelle con `cubic-bezier`) y las transiciones, la Web Animations API. JS 98,5 KB gzip; los README, aparte.

- 2026-10-23 · **E4 aprobada** (Iñigo: «Vale, pasamos a la E5», tras el cambio de las secciones como página). Siguiente: E5.

- 2026-10-23 · **Secciones como página (cambio de E4 antes de aprobarla).** Iñigo vio la información demasiado pequeña dentro del dispositivo. Elegido: la pantalla crece hasta la página real de Sobre mí, Trayectoria, Habilidades, Formación y Contacto, con el dispositivo acoplado (no el lienzo infinito, que sigue siendo solo para Proyectos); **CV y Mi música, dentro del dispositivo**; letra mínima en el dispositivo de la home. Se hace en E4, antes de aprobarla; luego, E5.

- 2026-10-21 · **E4 hecha, pendiente de aprobación.** Sin Motion también en E4: las transiciones internas del sistema son CSS (220 ms) y la de la pantalla al lienzo sigue con la Web Animations API. Se vuelve a valorar en E5.

- 2026-10-21 · **E3 aprobada.** Iñigo prefiere ver el proyecto más completo antes de volver a la transición: queda abierta a ajustes en E5 (transición definitiva) o E7 (pulido). Siguiente: E4, en una conversación nueva.

- 2026-10-20 · **E3 hecha, pendiente de aprobación.** Proyecto Vite 8 + React 19 + TypeScript; 11 páginas prerenderizadas (home, lienzo, 3 casos de estudio en borrador, 5 secciones, 404) con título, descripción, Open Graph y `noindex` mientras la base sea `/portfolio-personal/`. Contenido tipado en `src/content` con fuentes; 3 proyectos en borrador: `analisis-metabolomico-gcms`, `estres-petroleo-gdelt` y `figuris` (en curso). CV publicado como `public/cv.pdf`. Favicon provisional con la marca «○/» (el definitivo, en E7).

- 2026-10-20 · **E2 cerrada: v3 aprobada como dirección visual.** Marca de la trasera **"○/"** (remite al anillo sin recuperar el punto sólido). Se mantiene la tecla **ATRÁS** (hace más evidente cómo volver y equilibra el frontal). El menú se abre con **Proyectos** seleccionado aunque no sea la primera entrada. **«Mi música»** y la **entrada de auriculares** quedan como requisitos acordados para la siguiente implementación; no cambian la elección de Slate.
- 2026-10-20 · **E2 v2 aprobada con cambios → v3.** Aprobado: silueta **Slate** (Wheel descartado), dispositivo acoplado en la esquina del lienzo como base de la transición, dirección **"blanco tecnológico"** (fondo `#FFFFFF`, sin verde menta, monoespaciada solo en números de referencia; CLAUDE.md actualizado) e inclinación leve hacia el ratón en la home. Cambios pedidos por Iñigo y ya hechos:
  - Slate pasa de 100 × 114 a **100 × 124**, con la misma anchura y pantalla 4:3; la altura extra va a la zona de controles.
  - El anillo se rellena **con los 4 ejes como en el vídeo** y un **círculo central** bien marcado.
  - **Menú de 7 entradas, las de la web antigua y en su orden:** Sobre mí, Trayectoria, Proyectos, Habilidades, Formación, Contacto, CV.
  - **Siempre el nombre completo "Iñigo Díez Osúa"** (saludo, títulos, grabado). Serie `POCKET OS / ID-01` en la trasera.

- 2026-10-19 · **E2 v2: "más blanco y más tecnológico", sin rasgos típicos de IA.** Referencia principal: el vídeo de `materials/video_ejemplo/` (ver MOODBOARD). Se rehacen los tres prototipos: dispositivo de aluminio de una pieza con cristal a ras, reflejo, inclinación y trasera grabada; home con solo saludo, dispositivo y un botón; lienzo blanco sin rejilla. Fuera: tornillos, rejilla de altavoz, LED, rejilla de puntos, marcos discontinuos y monoespaciada generalizada.
- 2026-10-19 · **Idioma: solo español.** Se mantienen los textos en ficheros de contenido por si algún día se añade otro idioma, pero no se planifica.
- 2026-10-19 · **Aparecen los 13 proyectos de la web antigua con sus 4 agrupaciones originales, y las 4 son destacadas** (pilas en el canvas). Ver [audit/project-map.md](audit/project-map.md).
- 2026-10-19 · Las cifras sin respaldo se corrigen; la cifra destacada de cada tarjeta es el dato verificado más atractivo.
- 2026-10-19 · **Los gráficos se rehacen** con la paleta del sitio (1 por proyecto, en E6).
- 2026-10-19 · La sección "Experience" se llama **"Trayectoria"**.
- 2026-10-19 · El GC-MS Compound Profiler **no aparece** en la web.
- 2026-10-19 · Figuris: cifra principal **"0 citas inventadas llegaron al lector"** (verificada).
- 2026-10-19 · Repo nuevo `portfolio-personal`; el antiguo no se toca y se renombrará a `portfolio-v1` en E8.
- 2026-10-19 · Stack: React + TS + Vite, desplegado en GitHub Pages.
- 2026-10-19 · Brief v2: rutas reales prerenderizadas, prueba de la transición en E3 y móvil desde E4.

## Placeholders de contenido pendientes

Cifras retiradas o sin confirmar (no se publican hasta que Iñigo las confirme):
- **Mi música** (no se publica hasta tenerlo): las canciones que elija Iñigo (las añade al final de la lista), cada una con enlace de Spotify a la pista, título, artista y una frase personal (≤ 140 caracteres); frase de entrada opcional.

---
proyecto: Portfolio personal 2026
carpetas:
  - C:\Users\usuario\Documents\Portfolio_Personal_2026
---

# Pendientes y progreso — Portfolio personal 2026

Estado entre sesiones de este proyecto. Lo lee `inicio-sesion` al empezar y lo actualiza `cierre-sesion` al terminar. El estado de las etapas, las decisiones abiertas y el contenido pendiente (`TODO(content)`) están en [docs/PLAN.md](docs/PLAN.md): aquí solo se apunta el registro de sesiones y los pendientes con fecha, sin copiar lo que ya está allí. Los fallos van en [REGISTRO-FALLOS.md](REGISTRO-FALLOS.md).

## Fechas próximas

No hay fechas registradas para este proyecto.

## Pendiente

- [ ] Pasada a mano en el navegador de girar, abrir un proyecto y volver a la home; si se siente fluido, E7 se cierra (PLAN.md → Decisiones abiertas → E7). *Anotado el 2026-10-23.*
- [ ] Revisar la traducción al castellano de los dos README en inglés (PLAN.md → Decisiones tomadas, respuestas a los placeholders). *Anotado el 2026-10-23.*
- [ ] Elegir las canciones de Mi música: Iñigo lo deja para el final, cuando haya una versión casi completa del proyecto y pueda ver el conjunto antes de decidir qué cambiar. *Anotado el 2026-10-23.*
- [ ] Iñigo: lanzar el workflow «Deploy to GitHub Pages» (Actions → Run workflow) para publicar `9e7a12f`; hasta entonces la web sigue sin CercaSalud (comprobado: `/proyectos/cercasalud-madrid/` da 404). *Anotado el 2026-11-27.*
- [ ] CercaSalud Madrid, lo que falta (PLAN.md → Decisiones abiertas → Hackathones): página con vídeo y recorrido, sección «Hackathones» del dispositivo, entrada en Trayectoria y tres respuestas de Iñigo. *Anotado el 2026-11-27.*
- [ ] README nuevo de CercaSalud (`materials/cercasalud-readme/README.md` + `docs/img/`): ya se ve en el portfolio (sin commit); falta que Iñigo lo suba a su repositorio CERCASALUD-MAD con sus tres imágenes para que «Ver en GitHub» muestre lo mismo. *Anotado el 2026-11-27.*
- [ ] Cambios sin commit de una sesión anterior, fuera del commit por decisión de Iñigo: `public/og-linkedin.png`, `scripts/og-linkedin.mjs` y su uso en `scripts/prerender.mjs`. *Anotado el 2026-11-27.*

## Registro de sesiones

### 2026-11-27 (noche)
- **Hecho:** CV actualizado: teléfono, sección «Hackathones» (DATAMAD 2026 – CercaSalud MAD, enlazada a la app; sustituye a «Intereses profesionales», que no cabía junto a ella) y dos técnicas nuevas (Optimización, Series temporales). Fuente editable recuperada: es `_reference/old-portfolio/assets/resume/cv.html` (reproduce el PDF publicado sin diferencias de texto); la versión nueva está en `materials/cv/fuente/resume/cv.html` y el PDF, en `materials/cv/Inigo_Diez_Osua_cv_2026-11-27.pdf`. `public/cv.pdf` y `public/img/cv-preview.webp` actualizados, sin commit. Columna derecha sin cambios (las propuestas de titular, «formación práctica», «registros» y vehículos siguen sin decidir).

### 2026-11-27 (tarde)
- **Hecho:** enlace «Abrir la aplicación» de CercaSalud (portada en grande y junto a GitHub; commit `165a1ac`, subido). Arrastrar en el lienzo ya no selecciona texto (sin commit). Versión para móvil propia (sin commit; detalle en PLAN.md → Decisiones abiertas). Tres fallos apuntados en el registro.
- **Nuevos pendientes:** que Iñigo vea la versión móvil en su teléfono; después, commit, push y lanzar el workflow de Pages.

### 2026-11-27
- **Hecho:** CercaSalud Madrid (DATAMAD 2026) entra como 01.1 en la colección nueva «01 Hackathones»; las cuatro colecciones de siempre pasan a 02–05 (referencias renumeradas). 01 y 02 en la misma fila (Iñigo); 02, 03 y 05 se desplazan 490 px y 04, 290 px; la vista inicial empieza por la izquierda cuando el universo no cabe a lo ancho. Portada (captura de Boadilla), etiqueta «DATAMAD 2026 · Proyecto individual», vídeo recomprimido a 720p (2,9 MB) como tarjeta principal y README de la entrega. Cifras comprobadas en `carteras.json`. `canvas-check` actualizado a 14 proyectos y 5 colecciones. Pasan typecheck, lint, build, smoke, `canvas-check`, `device-check` y `site-check`. Commit `9e7a12f` y push a `origin/main` a petición de Iñigo.
- **Nuevos pendientes:** los tres de arriba con fecha 2026-11-27.
- **Nota:** este archivo no recogía las sesiones del 2026-10-24 y el 2026-10-25 (ver `git log`: Mis libros, versión de escritorio en móviles, menú que abre en Sobre mí).

### 2026-10-23 (sesiones posteriores)
- **Hecho (reconstruido de PLAN.md, la ficha de E7 y `git log`; esas sesiones no se apuntaron aquí):** E5 aprobada y commit local `9e2a88c`. Respondidos los placeholders de E6 y traducidos los dos README en inglés. Iñigo da E6 por completada (solo `morosidad-crediticia` tiene el caso de estudio completo). E7, entregas 1–3: logo «iDO», rendimiento, lienzo, sonidos, menú sin vuelta, nombre «iDO Pocket», tipografía y revisión página por página.
- **Hecho (esta sesión):** E7, 4.ª entrega según la guía de cierre que pegó Iñigo. Trasera más legible, giro de 750 ms, cámara sincronizada con el despliegue de las tarjetas, cámara sin deslizamiento con movimiento reducido, transición revisada fotograma a fotograma y regla de los números de referencia en design-system.md (con la excepción de 01–04 que decidió Iñigo). Iñigo dio el visto bueno visual. Pasan typecheck, lint, build, smoke, `device-check` y `canvas-check`. Sin commit.
- **Nuevos pendientes:** la pasada a mano para cerrar E7.

### 2026-10-23
- **Hecho:** retomado el proyecto: E4 figura como hecha el 2026-10-21 y pendiente de aprobación, con todo su código sin commit (según `git status` de esta sesión). Iñigo decidió que el estado entre sesiones y el registro de fallos se dividan por proyecto (carpeta), no en el vault de Obsidian. Regla única para todos los proyectos: `PENDIENTES.md` y `REGISTRO-FALLOS.md` en la raíz de cada carpeta de proyecto. Creados los dos de este proyecto, actualizado su `CLAUDE.md`, reescrito el hook de inicio para que cargue el `PENDIENTES.md` de la carpeta, y quitado del `CLAUDE.md` global el import del registro del vault.
- **Hecho (2.º bloque):** cambio de E4 pedido por Iñigo porque la información se veía demasiado pequeña dentro del dispositivo. Sobre mí, Trayectoria, Habilidades, Formación y Contacto se abren ahora como su página, con la transición de la pantalla y el dispositivo acoplado; CV y Mi música siguen dentro, y el dispositivo de la home tiene letra mínima. Pasan typecheck, lint, build, smoke, `device-check.mjs` (actualizado) y `measure-transition.mjs` (sin empeoramiento del lienzo). `code-review` dio 9 hallazgos y se corrigieron los 5 del cambio. Actualizados PLAN.md, la ficha de E4, device-spec.md, transition.md y CLAUDE.md. Sin commit.
- **Nuevos pendientes:** el de las canciones de Mi música (el de aprobar E4 se cerró en el 3.er bloque).
- **Hecho (3.er bloque):** E4 aprobada por Iñigo; commit local `c981272` (sin push; `logos/` queda fuera, sin seguimiento). E5 hecha y pendiente de aprobación: los 13 proyectos con ficha verificada en su README, pilas que se despliegan, tarjeta que crece hasta el caso de estudio, teclado y pellizco, vuelta a la composición inicial antes de ir a la home, lista por colecciones en móvil y Mi música desde el dispositivo acoplado. Nuevo `scripts/dev/canvas-check.mjs`. Pasan typecheck, lint, build, smoke, `device-check`, `canvas-check` y la medición; `code-review` dio 10 hallazgos, todos corregidos. Sin commit de E5.
- **Nuevos pendientes:** aprobar E5; confirmar los dos datos del README.
- **Hecho (4.º bloque):** Iñigo no quería las pilas: el lienzo pasa a ser un universo con los 13 proyectos a la vista (portada con hueco para la imagen) y, al pinchar uno, «De qué va», sus destacados y el README completo (copias del 19 de octubre, `scripts/readmes.mjs`) con el enlace a GitHub. Le enseñé capturas antes de cerrar y dio el visto bueno. Pasan typecheck, lint, build, smoke, `device-check` y `canvas-check` (34); `code-review`, 10 hallazgos corregidos salvo el idioma de dos README. Fallo apuntado en el registro. Sin commit de E5.
- **Nuevos pendientes:** decidir qué hacer con los dos README en inglés.

import type { Project } from '../types';

const REPO = 'https://github.com/inigo-diez/CERCASALUD-MAD';
const APP = 'https://inigo-diez.github.io/CERCASALUD-MAD/';

// DATAMAD 2026 (Iñigo, 2026-11-27). Sources, checked that day: the README of the delivery
// (Documents/entrega_DATAMAD2026/proyectos/35/README.md), the exported results of the app
// (…/proyectos/35/web/datos/carteras.json, portfolio «a_transporte|total|3») and the code's pyproject.toml
// (GeoPandas, r5py, SciPy: its optimisation calls scipy.optimize.milp, solved by HiGHS); deck.gl 9.3.12 in web/vendor.
export const cercasaludMadrid: Project = {
  slug: 'cercasalud-madrid',
  ref: '01.1',
  collection: '01',
  title: 'CercaSalud Madrid — Accesibilidad y planificación territorial',
  shortTitle: 'CercaSalud Madrid',
  badge: 'DATAMAD 2026 · Proyecto individual',
  summary:
    'Aplicación que combina datos abiertos, rutas a pie y en transporte público y optimización para analizar el acceso a atención primaria y refugios climáticos en la Comunidad de Madrid, e identificar zonas donde estudiar nuevas actuaciones.',
  status: 'terminado',
  year: null,
  featured: true,
  tags: ['Datos abiertos', 'Análisis geoespacial', 'Optimización', 'Visualización'],
  stack: ['Python', 'GeoPandas', 'R5 (r5py)', 'SciPy · HiGHS', 'deck.gl'],
  headline: { value: '51.489', label: 'personas pasarían a tener un centro a 30 min o menos' },
  // 2026-11-27 (Iñigo): one highlight says it reached the final phase; it replaces «Celdas de 100 m» (now in the
  // README). Final day and place: historico/DATAMAD2026_CONTEXT.md of the DATAMAD26 project.
  facts: [
    {
      value: 'Fase final',
      text: 'CercaSalud Madrid llegó a la fase final de DATAMAD 2026, la hackathon de datos abiertos de la Comunidad de Madrid, como proyecto individual. La final presencial se celebró el 26 de noviembre de 2026 en el campus de Vicálvaro de la URJC.',
    },
    {
      value: '51.489 frente a 9.421',
      text: 'Escenario hipotético de tres nuevos centros de atención primaria: personas que pasarían a tener uno a 30 minutos o menos en transporte público (incluido ir andando), de 9 a 13 h, con las zonas que elige el modelo frente a una regla simple con el mismo número de zonas.',
    },
    {
      value: '3 análisis',
      text: 'Tiempo hasta el centro de salud más cercano, acceso a pie a refugios climáticos y zonas donde faltan los dos a la vez. Lo que no se puede evaluar se marca como «no evaluable», nunca como «sin acceso».',
    },
  ],
  // captura_boadilla_20261126.png (DATAMAD26/work/presentacion_final/entrega_20261126), full width, without the
  // app's header and footer, to the cover's 260 × 120 slot
  cover: {
    src: 'img/covers/cercasalud-madrid.webp',
    alt: 'Mapa de CercaSalud Madrid en Boadilla del Monte con el centro de salud más cercano señalado y su panel de información',
  },
  // DATAMAD26/work/presentacion_final/entrega_20261126/video_producto_v2/CercaSalud_Madrid_producto_con_musica.mp4
  // (57 s, subtitles burned in, synthetic voice, music «The Calm Background» by Pumpupthemind, Pixabay)
  video: {
    src: 'video/cercasalud-madrid.mp4',
    poster: 'video/cercasalud-madrid.webp',
    label: 'Vídeo de presentación de CercaSalud Madrid (57 s, con subtítulos)',
  },
  canvas: { x: 0, y: 70, w: 260 },
  links: { repo: REPO, demo: APP },
  sections: [],
  sources: [
    { label: 'README de la entrega de DATAMAD 2026', url: REPO },
    { label: 'Resultados exportados de la aplicación (carteras.json)', url: APP },
  ],
  todo: [],
};

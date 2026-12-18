// Fotos: src son placeholders de picsum.photos hasta tener las reales (ratio 4/3 = 1200x900).
// caption es el texto grande al abrir la foto; description (opcional) el párrafo debajo.
// top/left/width posicionan la tarjeta dentro de la pantalla; rotate en grados;
// depth entre -1 (al fondo, casi quieta) y 1 (muy cerca de la cámara, pasa rápido).
// Fotos reales: public/fotos/capNN/*.webp (optimizadas, lado largo 1600 px). Con BASE_URL
// funcionan igual en dev (/) y en GitHub Pages (/regalo/).
const FOTOS = `${import.meta.env.BASE_URL}fotos/`

export const hero = {
  id: 'portada',
  kicker: 'Para ti',
  title: 'Muchas felicidades',
  subtitle: 'Baja para empezar',
  bg: '#3f7566',
  fg: '#e9c88f',
  labelLeft: 'Una mirada atrás',
  labelRight: 'Un momento para recordar',
  photos: [],
}

export const chapters = [
  {
    id: 'capitulo-1',
    title: 'Feliz cumpleaños mi amor',
    content:
      'Sabes que siempre me gusta regalarte algo hecho por mí, un detalle más personal, y este año he querido que fuera un paseo por todo lo que hemos vivido juntos: desde el día en que empezó todo hasta el día de hoy. Baja despacio y pulsa en cada foto para volver a vivir ese recuerdo conmigo.',
    bg: '#12211f',
    fg: '#f0725a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
  {
    id: 'capitulo-2',
    title: 'Donde empezó todo',
    content:
      'Uno de los mejores viajes de mi vida, en el que me di cuenta de que te quería de verdad.',
    text: 'Y desde entonces, aquí seguimos.',
    bg: '#e8dccb',
    fg: '#1d2a44',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap02/1.webp`, caption: '', top: '15%', left: '16%', width: '12vw', ratio: '3 / 4', rotate: -4, depth: 0.7 },
      { src: `${FOTOS}cap02/2.webp`, caption: '', top: '66%', left: '76%', width: '13vw', ratio: '3 / 4', rotate: 3, depth: -0.6 },
      { src: `${FOTOS}cap02/3.webp`, caption: '', top: '62%', left: '12%', width: '10vw', ratio: '9 / 16', rotate: 5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-4',
    title: 'Me enseñaste tu lugar favorito',
    content:
      'Atienza',
    text: 'No sé si lo sabes, pero que me enseñaras tu pueblo fue muy importante para mí. Conocer tu sitio favorito fue conocerte un poco más.',
    bg: '#4a2c3a',
    fg: '#f3cdb8',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap04/1.webp`, caption: '', top: '7%', left: '9%', width: '11vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap04/2.webp`, caption: '', top: '67%', left: '76%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.5 },
    ],
  },
  {
    id: 'capitulo-6',
    title: 'Nuestro primer viaje',
    content:
      'Cantabria',
    bg: '#6b4f2a',
    fg: '#f7e7c6',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap06/1.webp`, caption: '', top: '7%', left: '9%', width: '11vw', ratio: '3 / 4', rotate: -5, depth: 0.4 },
      { src: `${FOTOS}cap06/2.webp`, caption: '', top: '9%', left: '77%', width: '12vw', ratio: '3 / 4', rotate: 4, depth: -0.5 },
      { src: `${FOTOS}cap06/3.webp`, caption: '', top: '63%', left: '12%', width: '12vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
      { src: `${FOTOS}cap06/4.webp`, caption: '', top: '67%', left: '76%', width: '12vw', ratio: '3 / 4', rotate: -3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-7',
    title: 'Las primeras fiestas',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#f1e9dc',
    fg: '#2b2b2b',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap07/1.webp`, caption: '', top: '10%', left: '72%', width: '11vw', ratio: '3 / 4', rotate: 5, depth: 0.4 },
      { src: `${FOTOS}cap07/2.webp`, caption: '', top: '8%', left: '12%', width: '9vw', ratio: '9 / 16', rotate: -4, depth: -0.5 },
      { src: `${FOTOS}cap07/3.webp`, caption: '', top: '64%', left: '76%', width: '12vw', ratio: '3 / 4', rotate: -3, depth: -0.8 },
      { src: `${FOTOS}cap07/4.webp`, caption: '', top: '58%', left: '13%', width: '9vw', ratio: '9 / 16', rotate: 3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-8',
    title: '',
    content:
      'Aquí irá un texto más largo. Puede ser una anécdota, una lista de pequeñas cosas o lo que te apetezca contar en este punto de la historia. Se ajusta solo al ancho y crece con el zoom como el resto, así que escribe lo que necesites sin pensar en el espacio.',
    bg: '#274c4a',
    fg: '#f2c14e',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
  {
    id: 'capitulo-9',
    title: 'Mil fiestas juntos',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#1b1b1f',
    fg: '#e6e2d6',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap09/1.webp`, caption: '', top: '15%', left: '17%', width: '11vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap09/2.webp`, caption: '', top: '9%', left: '77%', width: '12vw', ratio: '3 / 4', rotate: 5, depth: -0.5 },
      { src: `${FOTOS}cap09/3.webp`, caption: '', top: '63%', left: '12%', width: '12vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
      { src: `${FOTOS}cap09/4.webp`, caption: '', top: '67%', left: '76%', width: '12vw', ratio: '3 / 4', rotate: -3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-10',
    title: 'Más fiestas...',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#7a3b2e',
    fg: '#f6dcc8',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap10/1.webp`, caption: '', top: '10%', left: '72%', width: '11vw', ratio: '3 / 4', rotate: 5, depth: 0.4 },
      { src: `${FOTOS}cap10/2.webp`, caption: '', top: '8%', left: '12%', width: '9vw', ratio: '9 / 16', rotate: -4, depth: -0.5 },
      { src: `${FOTOS}cap10/3.webp`, caption: '', top: '64%', left: '76%', width: '12vw', ratio: '3 / 4', rotate: -3, depth: -0.8 },
      { src: `${FOTOS}cap10/4.webp`, caption: '', top: '58%', left: '13%', width: '9vw', ratio: '9 / 16', rotate: 3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-12',
    title: 'En las buenas juntos, pero en las malas también',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#3f7566',
    fg: '#e9c88f',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap12/1.webp`, caption: '', top: '19%', left: '20%', width: '12vw', ratio: '3 / 4', rotate: -4, depth: 0.7 },
      { src: `${FOTOS}cap12/2.webp`, caption: '', top: '66%', left: '76%', width: '13vw', ratio: '3 / 4', rotate: 3, depth: -0.6 },
      { src: `${FOTOS}cap12/3.webp`, caption: '', top: '62%', left: '12%', width: '11vw', ratio: '3 / 4', rotate: 5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-13',
    title: 'De vuelta donde empezó todo',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#12211f',
    fg: '#f0725a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap13/1.webp`, caption: '', top: '19%', left: '70%', width: '12vw', ratio: '3 / 4', rotate: 4, depth: 0.7 },
      { src: `${FOTOS}cap13/2.webp`, caption: '', top: '66%', left: '12%', width: '13vw', ratio: '3 / 4', rotate: -3, depth: -0.6 },
      { src: `${FOTOS}cap13/3.webp`, caption: '', top: '62%', left: '77%', width: '11vw', ratio: '3 / 4', rotate: -5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-14',
    title: 'Nuestras primeras navidades',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#e8dccb',
    fg: '#1d2a44',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap14/1.webp`, caption: '', top: '15%', left: '17%', width: '11vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap14/2.webp`, caption: '', top: '9%', left: '77%', width: '12vw', ratio: '3 / 4', rotate: 5, depth: -0.5 },
      { src: `${FOTOS}cap14/3.webp`, caption: '', top: '63%', left: '12%', width: '12vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
      { src: `${FOTOS}cap14/4.webp`, caption: '', top: '67%', left: '76%', width: '12vw', ratio: '3 / 4', rotate: -3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-15',
    title: 'Viaje a la nieve',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#2f3e46',
    fg: '#f1e4c3',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap15/1.webp`, caption: '', top: '19%', left: '18%', width: '12vw', ratio: '3 / 4', rotate: -4, depth: 0.7 },
      { src: `${FOTOS}cap15/2.webp`, caption: '', top: '66%', left: '76%', width: '13vw', ratio: '3 / 4', rotate: 3, depth: -0.6 },
      { src: `${FOTOS}cap15/3.webp`, caption: '', top: '62%', left: '12%', width: '11vw', ratio: '3 / 4', rotate: 5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-16',
    title: '',
    content: '',
    bg: '#4a2c3a',
    fg: '#f3cdb8',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap16/1.webp`, caption: '', top: '15%', left: '17%', width: '11vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap16/2.webp`, caption: '', top: '9%', left: '77%', width: '12vw', ratio: '3 / 4', rotate: 5, depth: -0.5 },
      { src: `${FOTOS}cap16/3.webp`, caption: '', top: '66%', left: '68%', width: '17vw', ratio: '3 / 2', rotate: -3, depth: 0.3 },
      { src: `${FOTOS}cap16/4.webp`, caption: '', top: '63%', left: '12%', width: '12vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
    ],
  },
  {
    id: 'capitulo-17',
    title: 'Nuestro nuevo hogar',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#1d2a44',
    fg: '#f0725a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap17/1.webp`, caption: '', top: '19%', left: '70%', width: '12vw', ratio: '3 / 4', rotate: 4, depth: 0.7 },
      { src: `${FOTOS}cap17/2.webp`, caption: '', top: '66%', left: '12%', width: '13vw', ratio: '3 / 4', rotate: -3, depth: -0.6 },
      { src: `${FOTOS}cap17/3.webp`, caption: '', top: '62%', left: '77%', width: '11vw', ratio: '3 / 4', rotate: -5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-18',
    title: 'Albania, nuestro primer gran viaje',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#6b4f2a',
    fg: '#f7e7c6',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap18/1.webp`, caption: '', top: '66%', left: '10%', width: '15vw', ratio: '4 / 3', rotate: -4, depth: -0.6 },
      { src: `${FOTOS}cap18/2.webp`, caption: '', top: '16%', left: '77%', width: '9vw', ratio: '9 / 16', rotate: 4, depth: 0 },
      { src: `${FOTOS}cap18/3.webp`, caption: '', top: '62%', left: '77%', width: '11vw', ratio: '3 / 4', rotate: 5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-19',
    title: '',
    content: '',
    bg: '#f1e9dc',
    fg: '#2b2b2b',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap19/1.webp`, caption: '', top: '15%', left: '17%', width: '11vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap19/2.webp`, caption: '', top: '9%', left: '77%', width: '12vw', ratio: '3 / 4', rotate: 5, depth: -0.5 },
      { src: `${FOTOS}cap19/3.webp`, caption: '', top: '63%', left: '12%', width: '12vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
      { src: `${FOTOS}cap19/4.webp`, caption: '', top: '67%', left: '76%', width: '12vw', ratio: '3 / 4', rotate: -3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-20',
    title: '',
    content: '',
    bg: '#274c4a',
    fg: '#f2c14e',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap20/1.webp`, caption: '', top: '15%', left: '72%', width: '11vw', ratio: '3 / 4', rotate: 4, depth: 0.4 },
      { src: `${FOTOS}cap20/2.webp`, caption: '', top: '9%', left: '11%', width: '12vw', ratio: '3 / 4', rotate: -5, depth: -0.5 },
      { src: `${FOTOS}cap20/3.webp`, caption: '', top: '63%', left: '77%', width: '12vw', ratio: '3 / 4', rotate: -3, depth: -0.8 },
      { src: `${FOTOS}cap20/4.webp`, caption: '', top: '67%', left: '12%', width: '12vw', ratio: '3 / 4', rotate: 3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-21',
    title: 'Nuestra primera boda',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#1b1b1f',
    fg: '#e6e2d6',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap21/1.webp`, caption: '', top: '17%', left: '72%', width: '9vw', ratio: '9 / 16', rotate: 4, depth: 0.3 },
      { src: `${FOTOS}cap21/2.webp`, caption: '', top: '66%', left: '12%', width: '13vw', ratio: '3 / 4', rotate: -3, depth: -0.6 },
      { src: `${FOTOS}cap21/3.webp`, caption: '', top: '62%', left: '77%', width: '11vw', ratio: '3 / 4', rotate: -5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-22',
    title: 'Origueria...',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#7a3b2e',
    fg: '#f6dcc8',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap22/1.webp`, caption: '', top: '19%', left: '18%', width: '12vw', ratio: '3 / 4', rotate: -4, depth: 0.5 },
      { src: `${FOTOS}cap22/2.webp`, caption: '', top: '62%', left: '78%', width: '9vw', ratio: '9 / 16', rotate: 3, depth: -0.6 },
      { src: `${FOTOS}cap22/3.webp`, caption: '', top: '62%', left: '12%', width: '11vw', ratio: '3 / 4', rotate: 5, depth: 0.2 },
    ],
  },
  {
    id: 'final',
    title: 'Te quiero',
    content:
      'Y esto es solo el principio. Aquí irá el texto de cierre: unas líneas para terminar la historia por ahora y dejar la puerta abierta a todo lo que viene.',
    bg: '#d9c8b4',
    fg: '#3a2e2a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
]

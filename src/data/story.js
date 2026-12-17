// Fotos: src son placeholders de picsum.photos hasta tener las reales (ratio 4/3 = 1200x900).
// caption es el texto grande al abrir la foto; description (opcional) el párrafo debajo.
// top/left/width posicionan la tarjeta dentro de la pantalla; rotate en grados;
// depth entre -1 (al fondo, casi quieta) y 1 (muy cerca de la cámara, pasa rápido).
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
    title: 'La dedicatoria',
    content:
      'Feliz cumpleaños, mi amor. Sabes que siempre me gusta regalarte algo hecho por mí, un detalle más personal, y este año he querido que fuera un paseo por todo lo que hemos vivido juntos: desde el día en que empezó todo hasta el día de hoy. Baja despacio y pulsa en cada foto para volver a vivir ese recuerdo conmigo.',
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
      'Subtítulo o frase corta de este capítulo',
    bg: '#e8dccb',
    fg: '#1d2a44',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: 'https://picsum.photos/seed/foto1/1200/900', caption: 'Foto 1', top: '8%', left: '10%', width: '18vw', rotate: -4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto2/1200/900', caption: 'Foto 2', top: '56%', left: '68%', width: '16vw', rotate: 3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto3/1200/900', caption: 'Foto 3', top: '64%', left: '22%', width: '12vw', rotate: 5, depth: 0.2 },
    ],
  },
  {
    id: 'capitulo-3',
    title: '',
    content:
      'Aquí irá un texto más largo. Puede ser una anécdota, una lista de pequeñas cosas o lo que te apetezca contar en este punto de la historia. Se ajusta solo al ancho y crece con el zoom como el resto, así que escribe lo que necesites sin pensar en el espacio.',
    bg: '#2f3e46',
    fg: '#f1e4c3',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
  {
    id: 'capitulo-4',
    title: 'Me enseñaste tu lugar favorito',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#4a2c3a',
    fg: '#f3cdb8',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: 'https://picsum.photos/seed/foto4/1200/900', caption: 'Foto 4', top: '10%', left: '12%', width: '18vw', rotate: -4, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto5/1200/900', caption: 'Foto 5', top: '58%', left: '66%', width: '16vw', rotate: 4, depth: -0.5 },
    ],
  },
  {
    id: 'capitulo-5',
    title: '',
    content:
      'Aquí irá un texto más largo. Puede ser una anécdota, una lista de pequeñas cosas o lo que te apetezca contar en este punto de la historia. Se ajusta solo al ancho y crece con el zoom como el resto, así que escribe lo que necesites sin pensar en el espacio.',
    bg: '#1d2a44',
    fg: '#f0725a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
  {
    id: 'capitulo-6',
    title: 'Nuestro primer viaje',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#6b4f2a',
    fg: '#f7e7c6',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: 'https://picsum.photos/seed/foto6/1200/900', caption: 'Foto 6', top: '8%', left: '8%', width: '19vw', rotate: -5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto7/1200/900', caption: 'Foto 7', top: '12%', left: '70%', width: '15vw', rotate: 4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto8/1200/900', caption: 'Foto 8', top: '60%', left: '18%', width: '14vw', rotate: 3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto9/1200/900', caption: 'Foto 9', top: '56%', left: '64%', width: '18vw', rotate: -3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto10/1200/900', caption: 'Foto 10', top: '8%', left: '73%', width: '19vw', rotate: 5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto11/1200/900', caption: 'Foto 11', top: '12%', left: '15%', width: '15vw', rotate: -4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto12/1200/900', caption: 'Foto 12', top: '60%', left: '68%', width: '14vw', rotate: -3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto13/1200/900', caption: 'Foto 13', top: '56%', left: '18%', width: '18vw', rotate: 3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto14/1200/900', caption: 'Foto 14', top: '8%', left: '73%', width: '19vw', rotate: 5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto15/1200/900', caption: 'Foto 15', top: '12%', left: '15%', width: '15vw', rotate: -4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto16/1200/900', caption: 'Foto 16', top: '60%', left: '68%', width: '14vw', rotate: -3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto17/1200/900', caption: 'Foto 17', top: '56%', left: '18%', width: '18vw', rotate: 3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto18/1200/900', caption: 'Foto 18', top: '8%', left: '8%', width: '19vw', rotate: -5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto19/1200/900', caption: 'Foto 19', top: '12%', left: '70%', width: '15vw', rotate: 4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto20/1200/900', caption: 'Foto 20', top: '60%', left: '18%', width: '14vw', rotate: 3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto21/1200/900', caption: 'Foto 21', top: '56%', left: '64%', width: '18vw', rotate: -3, depth: 0.9 },
    ],
  },
  {
    id: 'capitulo-11',
    title: 'Y más todavía',
    content:
      'Subtítulo o frase corta de este capítulo',
    bg: '#d9c8b4',
    fg: '#3a2e2a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: 'https://picsum.photos/seed/foto22/1200/900', caption: 'Foto 22', top: '8%', left: '73%', width: '19vw', rotate: 5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto23/1200/900', caption: 'Foto 23', top: '12%', left: '15%', width: '15vw', rotate: -4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto24/1200/900', caption: 'Foto 24', top: '60%', left: '68%', width: '14vw', rotate: -3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto25/1200/900', caption: 'Foto 25', top: '56%', left: '18%', width: '18vw', rotate: 3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto26/1200/900', caption: 'Foto 26', top: '8%', left: '10%', width: '18vw', rotate: -4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto27/1200/900', caption: 'Foto 27', top: '56%', left: '68%', width: '16vw', rotate: 3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto28/1200/900', caption: 'Foto 28', top: '64%', left: '22%', width: '12vw', rotate: 5, depth: 0.2 },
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
      { src: 'https://picsum.photos/seed/foto29/1200/900', caption: 'Foto 29', top: '8%', left: '72%', width: '18vw', rotate: 4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto30/1200/900', caption: 'Foto 30', top: '56%', left: '16%', width: '16vw', rotate: -3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto31/1200/900', caption: 'Foto 31', top: '64%', left: '66%', width: '12vw', rotate: -5, depth: 0.2 },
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
      { src: 'https://picsum.photos/seed/foto32/1200/900', caption: 'Foto 32', top: '8%', left: '8%', width: '19vw', rotate: -5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto33/1200/900', caption: 'Foto 33', top: '12%', left: '70%', width: '15vw', rotate: 4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto34/1200/900', caption: 'Foto 34', top: '60%', left: '18%', width: '14vw', rotate: 3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto35/1200/900', caption: 'Foto 35', top: '56%', left: '64%', width: '18vw', rotate: -3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto36/1200/900', caption: 'Foto 36', top: '8%', left: '72%', width: '18vw', rotate: 4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto37/1200/900', caption: 'Foto 37', top: '56%', left: '16%', width: '16vw', rotate: -3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto38/1200/900', caption: 'Foto 38', top: '64%', left: '66%', width: '12vw', rotate: -5, depth: 0.2 },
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
      { src: 'https://picsum.photos/seed/foto39/1200/900', caption: 'Foto 39', top: '8%', left: '8%', width: '19vw', rotate: -5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto40/1200/900', caption: 'Foto 40', top: '12%', left: '70%', width: '15vw', rotate: 4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto41/1200/900', caption: 'Foto 41', top: '60%', left: '18%', width: '14vw', rotate: 3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto42/1200/900', caption: 'Foto 42', top: '56%', left: '64%', width: '18vw', rotate: -3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto43/1200/900', caption: 'Foto 43', top: '8%', left: '72%', width: '18vw', rotate: 4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto44/1200/900', caption: 'Foto 44', top: '56%', left: '16%', width: '16vw', rotate: -3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto45/1200/900', caption: 'Foto 45', top: '64%', left: '66%', width: '12vw', rotate: -5, depth: 0.2 },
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
      { src: 'https://picsum.photos/seed/foto46/1200/900', caption: 'Foto 46', top: '8%', left: '10%', width: '18vw', rotate: -4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto47/1200/900', caption: 'Foto 47', top: '56%', left: '68%', width: '16vw', rotate: 3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto48/1200/900', caption: 'Foto 48', top: '64%', left: '22%', width: '12vw', rotate: 5, depth: 0.2 },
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
      { src: 'https://picsum.photos/seed/foto49/1200/900', caption: 'Foto 49', top: '8%', left: '73%', width: '19vw', rotate: 5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto50/1200/900', caption: 'Foto 50', top: '12%', left: '15%', width: '15vw', rotate: -4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto51/1200/900', caption: 'Foto 51', top: '60%', left: '68%', width: '14vw', rotate: -3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto52/1200/900', caption: 'Foto 52', top: '56%', left: '18%', width: '18vw', rotate: 3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto53/1200/900', caption: 'Foto 53', top: '8%', left: '8%', width: '19vw', rotate: -5, depth: 0.6 },
      { src: 'https://picsum.photos/seed/foto54/1200/900', caption: 'Foto 54', top: '12%', left: '70%', width: '15vw', rotate: 4, depth: -0.5 },
      { src: 'https://picsum.photos/seed/foto55/1200/900', caption: 'Foto 55', top: '60%', left: '18%', width: '14vw', rotate: 3, depth: -0.9 },
      { src: 'https://picsum.photos/seed/foto56/1200/900', caption: 'Foto 56', top: '56%', left: '64%', width: '18vw', rotate: -3, depth: 0.9 },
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
      { src: 'https://picsum.photos/seed/foto57/1200/900', caption: 'Foto 57', top: '8%', left: '72%', width: '18vw', rotate: 4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto58/1200/900', caption: 'Foto 58', top: '56%', left: '16%', width: '16vw', rotate: -3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto59/1200/900', caption: 'Foto 59', top: '64%', left: '66%', width: '12vw', rotate: -5, depth: 0.2 },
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
      { src: 'https://picsum.photos/seed/foto60/1200/900', caption: 'Foto 60', top: '8%', left: '10%', width: '18vw', rotate: -4, depth: 0.7 },
      { src: 'https://picsum.photos/seed/foto61/1200/900', caption: 'Foto 61', top: '56%', left: '68%', width: '16vw', rotate: 3, depth: -0.6 },
      { src: 'https://picsum.photos/seed/foto62/1200/900', caption: 'Foto 62', top: '64%', left: '22%', width: '12vw', rotate: 5, depth: 0.2 },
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

// Fotos: src son placeholders de picsum.photos hasta tener las reales (ratio 4/3 = 1200x900).
// caption es el texto grande al abrir la foto; description (opcional) el párrafo debajo.
// top/left/width posicionan la tarjeta dentro de la pantalla; rotate en grados;
// depth entre -1 (al fondo, casi quieta) y 1 (muy cerca de la cámara, pasa rápido).
// Fotos reales: public/fotos/capNN/*.webp (optimizadas, lado largo 1600 px). Con BASE_URL
// funcionan igual en dev (/) y en GitHub Pages (/regalo/).
const FOTOS = `${import.meta.env.BASE_URL}fotos/`

export const hero = {
  id: 'portada',
  kicker: 'Para Andrea',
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
      { src: `${FOTOS}cap02/1.webp`, caption: '', top: '14%', left: '6%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap02/2.webp`, caption: '', top: '12%', left: '81%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 25 },
      { src: `${FOTOS}cap02/3.webp`, caption: '', top: '72%', left: '44%', width: '11vw', ratio: '9 / 16', rotate: -2, depth: 0.1, alto: 21 },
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
      { src: `${FOTOS}cap04/1.webp`, caption: '', top: '59%', left: '12%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap04/2.webp`, caption: '', top: '59%', left: '76%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.5 },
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
      { src: `${FOTOS}cap06/1.webp`, caption: '', top: '15%', left: '15%', width: '14vw', ratio: '3 / 4', rotate: -5, depth: 0.4 },
      { src: `${FOTOS}cap06/2.webp`, caption: '', top: '9%', left: '77%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.5 },
      { src: `${FOTOS}cap06/3.webp`, caption: '', top: '59%', left: '12%', width: '14vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
      { src: `${FOTOS}cap06/4.webp`, caption: '', top: '59%', left: '76%', width: '14vw', ratio: '3 / 4', rotate: -3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-7',
    title: 'Las primeras fiestas',
    content:
      'Amor a la parranda',
    bg: '#274c4a',
    fg: '#f2c14e',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap07/1.webp`, caption: '', top: '15%', left: '72%', width: '14vw', ratio: '3 / 4', rotate: 5, depth: 0.4 },
      { src: `${FOTOS}cap07/2.webp`, caption: '', top: '8%', left: '12%', width: '11vw', ratio: '9 / 16', rotate: -4, depth: -0.5 },
      { src: `${FOTOS}cap07/3.webp`, caption: '', top: '59%', left: '76%', width: '14vw', ratio: '3 / 4', rotate: -3, depth: -0.8 },
      { src: `${FOTOS}cap07/4.webp`, caption: '', top: '58%', left: '13%', width: '11vw', ratio: '9 / 16', rotate: 3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-8',
    title: '',
    content:
      'Aquí es donde terminé de enamorarme de Atienza: de su gente, de su ambiente… y entendí todo lo que supone y lo importante que es para ti.',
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
      'Creo que es donde más fotos juntos tenemos...',
    bg: '#1b1b1f',
    fg: '#e6e2d6',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap09/1.webp`, caption: '', top: '15%', left: '17%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap09/2.webp`, caption: '', top: '9%', left: '77%', width: '14vw', ratio: '3 / 4', rotate: 5, depth: -0.5 },
      { src: `${FOTOS}cap09/3.webp`, caption: '', top: '59%', left: '12%', width: '14vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
      { src: `${FOTOS}cap09/4.webp`, caption: '', top: '59%', left: '76%', width: '14vw', ratio: '3 / 4', rotate: -3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-10',
    title: 'Más fiestas...',
    content:
      'Y eso nos define como personas y como pareja',
    bg: '#7a3b2e',
    fg: '#f6dcc8',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap10/1.webp`, caption: '', top: '15%', left: '72%', width: '14vw', ratio: '3 / 4', rotate: 5, depth: 0.4 },
      { src: `${FOTOS}cap10/2.webp`, caption: '', top: '8%', left: '12%', width: '11vw', ratio: '9 / 16', rotate: -4, depth: -0.5 },
      { src: `${FOTOS}cap10/3.webp`, caption: '', top: '59%', left: '76%', width: '14vw', ratio: '3 / 4', rotate: -3, depth: -0.8 },
      { src: `${FOTOS}cap10/4.webp`, caption: '', top: '58%', left: '13%', width: '11vw', ratio: '9 / 16', rotate: 3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-11',
    title: '',
    content:
      'Porque una de las cosas que más me gusta de nosotros es poder ser tal y como somos, disfrutando siempre al máximo y sabiendo que nunca nos vamos a juzgar.',
    bg: '#7a3b2e',
    fg: '#f6dcc8',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
  {
    id: 'capitulo-12',
    title: 'En las buenas juntos, pero en las malas también',
    content:
      'Posiblemente una de las peores semanas de tu vida. Aun así la recuerdo con mucho amor y cariño, porque es muy fácil estar en las buenas, pero es en estos momentos cuando se ve el amor de verdad.',
    bg: '#3d3a5c',
    fg: '#f2d0a4',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap12/1.webp`, caption: '', top: '14%', left: '6%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap12/2.webp`, caption: '', top: '12%', left: '81%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 25 },
      { src: `${FOTOS}cap12/3.webp`, caption: '', top: '66%', left: '44%', width: '14vw', ratio: '3 / 4', rotate: -2, depth: 0.1, alto: 24 },
    ],
  },
  {
    id: 'capitulo-13',
    title: 'De vuelta donde empezó todo',
    content:
      'Otra semana que, a pesar de haber pasado una DANA y estar encerrados en casa, también recuerdo con mucho cariño, porque contigo es imposible aburrirse, estemos donde estemos y hagamos lo que hagamos.',
    bg: '#9c4f2e',
    fg: '#fff1e0',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap13/1.webp`, caption: '', top: '14%', left: '6%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap13/2.webp`, caption: '', top: '12%', left: '81%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 25 },
      { src: `${FOTOS}cap13/3.webp`, caption: '', top: '66%', left: '44%', width: '14vw', ratio: '3 / 4', rotate: -2, depth: 0.1, alto: 24 },
    ],
  },
  {
    id: 'capitulo-14',
    title: 'Nuestras primeras navidades',
    content:
      'Gracias a ti he vuelto a tener ilusión por la Navidad, algo que perdí hace mucho tiempo. Me hiciste sentir como un niño pequeño de nuevo, aunque siempre te lo diré: mi mejor regalo eres tú.',
    bg: '#173f2f',
    fg: '#f0646a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap14/1.webp`, caption: '', top: '14%', left: '6%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0 },
      { src: `${FOTOS}cap14/2.webp`, caption: '', top: '9%', left: '77%', width: '14vw', ratio: '3 / 4', rotate: 5, depth: -0.5 },
      { src: `${FOTOS}cap14/3.webp`, caption: '', top: '59%', left: '12%', width: '14vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
      { src: `${FOTOS}cap14/4.webp`, caption: '', top: '59%', left: '76%', width: '14vw', ratio: '3 / 4', rotate: -3, depth: 0.4 },
    ],
  },
  {
    id: 'capitulo-15',
    title: 'Viaje a los Alpes',
    content:
      '¿Repetimos?',
    bg: '#2f3e46',
    fg: '#f1e4c3',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap15/1.webp`, caption: '', top: '14%', left: '6%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap15/2.webp`, caption: '', top: '12%', left: '81%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 25 },
      { src: `${FOTOS}cap15/3.webp`, caption: '', top: '66%', left: '44%', width: '14vw', ratio: '3 / 4', rotate: -2, depth: 0.1, alto: 24 },
    ],
  },
  {
    id: 'capitulo-16',
    title: '',
    content: 'Todavía tengo pesadillas con la pista de 12 kilómetros...',
    bg: '#2f3e46',
    fg: '#f1e4c3',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap16/1.webp`, caption: '', top: '15%', left: '17%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0.4 },
      { src: `${FOTOS}cap16/2.webp`, caption: '', top: '9%', left: '77%', width: '14vw', ratio: '3 / 4', rotate: 5, depth: -0.5 },
      { src: `${FOTOS}cap16/3.webp`, caption: '', top: '59%', left: '68%', width: '20vw', ratio: '3 / 2', rotate: -3, depth: 0.3 },
      { src: `${FOTOS}cap16/4.webp`, caption: '', top: '59%', left: '12%', width: '14vw', ratio: '3 / 4', rotate: 3, depth: -0.8 },
    ],
  },
  {
    id: 'capitulo-17',
    title: 'Nuestro nuevo hogar',
    content:
      'No puede ser que no tengamos ni una foto juntos en casa...',
    bg: '#1d2a44',
    fg: '#f0725a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap17/1.webp`, caption: '', top: '14%', left: '6%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap17/2.webp`, caption: '', top: '12%', left: '81%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 25 },
      { src: `${FOTOS}cap17/3.webp`, caption: '', top: '66%', left: '44%', width: '14vw', ratio: '3 / 4', rotate: -2, depth: 0.1, alto: 24 },
    ],
  },
  {
    id: 'capitulo-17b',
    title: '',
    content:
      'Una nueva etapa de nuestra vida y de nuestra relación: el comienzo de nuestro proyecto de vida juntos.',
    bg: '#1d2a44',
    fg: '#f0725a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
  {
    id: 'capitulo-18',
    title: 'Albania, nuestro primer gran viaje',
    content:
      '¿Qué mejor forma de celebrar nuestro primer año juntos?',
    bg: '#1f4e6b',
    fg: '#f0dcb4',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap18/1.webp`, caption: '', top: '66%', left: '44%', width: '20vw', ratio: '4 / 3', rotate: -2, depth: 0.1, alto: 24 },
      { src: `${FOTOS}cap18/2.webp`, caption: '', top: '14%', left: '6%', width: '11vw', ratio: '9 / 16', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap18/3.webp`, caption: '', top: '12%', left: '81%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 25 },
    ],
  },
  {
    id: 'capitulo-19',
    title: '',
    content: '',
    bg: '#1f4e6b',
    fg: '#f0dcb4',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap19/1.webp`, caption: '', top: '18%', left: '9%', width: '30vw', ratio: '3 / 4', rotate: -4, depth: 0, alto: 26 },
      { src: `${FOTOS}cap19/2.webp`, caption: '', top: '18%', left: '57%', width: '30vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 26 },
      { src: `${FOTOS}cap19/3.webp`, caption: '', top: '53%', left: '30%', width: '30vw', ratio: '3 / 4', rotate: 3, depth: 0.1, alto: 26 },
      { src: `${FOTOS}cap19/4.webp`, caption: '', top: '50%', left: '79%', width: '30vw', ratio: '3 / 4', rotate: -3, depth: -0.1, alto: 26 },
    ],
  },
  {
    id: 'capitulo-20',
    title: '',
    content: '',
    bg: '#1f4e6b',
    fg: '#f0dcb4',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap20/1.webp`, caption: '', top: '17%', left: '77%', width: '30vw', ratio: '3 / 4', rotate: 4, depth: 0, alto: 26 },
      { src: `${FOTOS}cap20/2.webp`, caption: '', top: '15%', left: '31%', width: '30vw', ratio: '3 / 4', rotate: -5, depth: -0.2, alto: 26 },
      { src: `${FOTOS}cap20/3.webp`, caption: '', top: '52%', left: '56%', width: '30vw', ratio: '3 / 4', rotate: -3, depth: 0.1, alto: 26 },
      { src: `${FOTOS}cap20/4.webp`, caption: '', top: '55%', left: '8%', width: '30vw', ratio: '3 / 4', rotate: 3, depth: -0.1, alto: 26 },
    ],
  },
  {
    id: 'capitulo-21',
    title: 'Nuestra primera boda',
    content:
      '¿Para cuándo la nuestra?',
    bg: '#1b1b1f',
    fg: '#e6e2d6',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap21/1.webp`, caption: '', top: '14%', left: '6%', width: '11vw', ratio: '9 / 16', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap21/2.webp`, caption: '', top: '12%', left: '81%', width: '14vw', ratio: '3 / 4', rotate: 4, depth: -0.2, alto: 25 },
      { src: `${FOTOS}cap21/3.webp`, caption: '', top: '66%', left: '44%', width: '14vw', ratio: '3 / 4', rotate: -2, depth: 0.1, alto: 24 },
    ],
  },
  {
    id: 'capitulo-22',
    title: 'Ortigueira...',
    content:
      'Sé que no ha sido tu viaje favorito, pero me alegro de haberlo vivido contigo.',
    bg: '#b7c4a7',
    fg: '#2d3a2a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [
      { src: `${FOTOS}cap22/1.webp`, caption: '', top: '14%', left: '6%', width: '14vw', ratio: '3 / 4', rotate: -4, depth: 0, alto: 25 },
      { src: `${FOTOS}cap22/2.webp`, caption: '', top: '12%', left: '81%', width: '11vw', ratio: '9 / 16', rotate: 4, depth: -0.2, alto: 25 },
      { src: `${FOTOS}cap22/3.webp`, caption: '', top: '66%', left: '44%', width: '14vw', ratio: '3 / 4', rotate: -2, depth: 0.1, alto: 24 },
    ],
  },
  {
    id: 'final',
    title: 'Te amo',
    content:
      'Espero que te haya gustado este pequeño paseo por algunos de los momentos que hemos vivido juntos, y espero no haberme pasado de cursi. Parece mentira todo lo que hemos vivido en menos de dos años y todo lo que nos queda por vivir juntos. Sé que no hemos pasado nuestra mejor racha como pareja y que hemos vivido cosas muy duras, pero creo que todo lo que nos ha pasado nos ha reforzado y siento que estamos en nuestro mejor momento. Quiero que sepas que me haces la persona más feliz del mundo y que no quiero compartir mi vida con otra persona que no seas tú.',
    bg: '#d9c8b4',
    fg: '#3a2e2a',
    labelLeft: 'Una mirada atrás',
    labelRight: 'Un momento para recordar',
    photos: [],
  },
]

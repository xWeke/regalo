// Música de fondo. El volumen y el fundido de entrada van grabados en el propio mp3
// (Safari en iOS ignora audio.volume). Los navegadores solo dejan empezar a sonar
// dentro de un toque del usuario: por eso arranca en el click de «Comenzar».
// Lista que suena en orden y vuelve a empezar (Sauvignon Blanc → Magnolias → …).
// Están igualadas de volumen al convertirlas; si se añade otra, igualarla también.
const PISTAS = ['musica1.mp3', 'musica2.mp3'].map((f) => `${import.meta.env.BASE_URL}${f}`)
const CLAVE = 'regalo-musica-off'

let audio = null
let pista = 0
let iniciada = false
let silenciada = leerSilencio()
const oyentes = new Set()

function leerSilencio() {
  try {
    return localStorage.getItem(CLAVE) === '1'
  } catch {
    return false
  }
}

function avisar() {
  oyentes.forEach((fn) => fn())
}

function obtener() {
  if (!audio) {
    // Un único <audio> al que se le cambia la pista: en iOS ya quedó desbloqueado con
    // el toque de «Comenzar», así que la siguiente canción arranca sin otro toque.
    audio = new Audio(PISTAS[0])
    audio.preload = 'auto'
    audio.addEventListener('ended', () => {
      pista = (pista + 1) % PISTAS.length
      audio.src = PISTAS[pista]
      if (!silenciada) sonar()
    })
  }
  return audio
}

function sonar() {
  obtener()
    .play()
    .catch(() => {
      // Si el navegador lo bloquea, se reintenta en el siguiente toque.
      const reintentar = () => !silenciada && obtener().play().catch(() => {})
      window.addEventListener('pointerdown', reintentar, { once: true })
    })
}

// Se pausa al cambiar de pestaña o bloquear el móvil, y vuelve al regresar.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!iniciada || silenciada) return
    if (document.hidden) audio?.pause()
    else sonar()
  })
}

export const musica = {
  precargar: () => obtener(),
  // Llamar dentro del click.
  arrancar() {
    iniciada = true
    if (!silenciada) sonar()
    avisar()
  },
  alternar() {
    silenciada = !silenciada
    try {
      localStorage.setItem(CLAVE, silenciada ? '1' : '0')
    } catch {
      /* sin almacenamiento: solo dura esta visita */
    }
    if (silenciada) audio?.pause()
    else if (iniciada) sonar()
    avisar()
  },
  suscribir(fn) {
    oyentes.add(fn)
    return () => oyentes.delete(fn)
  },
  estado: () => (iniciada ? (silenciada ? 'off' : 'on') : 'espera'),
}

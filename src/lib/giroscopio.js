// Inclinación del móvil como sustituto del ratón (useMouseParallax).
// iOS (13+) exige pedir permiso con DeviceOrientationEvent.requestPermission(), y solo
// se puede llamar dentro de un toque del usuario: se hace en el click de «Comenzar».
// Android no pide permiso. En ambos hace falta HTTPS (GitHub Pages lo es).

export function pedirPermisoGiroscopio() {
  const DOE = typeof window !== 'undefined' ? window.DeviceOrientationEvent : undefined
  if (DOE && typeof DOE.requestPermission === 'function') {
    DOE.requestPermission().catch(() => {})
  }
}

// Grados de inclinación respecto al centro que equivalen a llevar el ratón al borde.
const RANGO = 18
// Cuánto se acerca el centro a la postura actual en cada lectura (~60 por segundo):
// si se recuesta o cambia de postura, la escena vuelve sola en unos segundos.
const DERIVA = 0.004

const limitar = (v) => Math.max(-1, Math.min(1, v))

// Llama a onTilt(nx, ny) en [-1, 1], igual que la posición normalizada del ratón.
export function escucharInclinacion(onTilt) {
  let centro = null

  const onOrient = (e) => {
    if (e.beta == null || e.gamma == null) return
    // Con el móvil en horizontal se intercambian los ejes.
    const ang = (screen.orientation?.angle ?? window.orientation ?? 0) % 360
    let x = e.gamma
    let y = e.beta
    if (ang === 90) [x, y] = [e.beta, -e.gamma]
    else if (ang === 270 || ang === -90) [x, y] = [-e.beta, e.gamma]

    if (!centro) centro = { x, y }
    centro.x += (x - centro.x) * DERIVA
    centro.y += (y - centro.y) * DERIVA
    // Signo invertido respecto al ratón: al inclinar el móvil la escena acompaña el
    // gesto (como mirar por una ventana); con el signo del ratón se sentía al revés.
    onTilt(limitar((centro.x - x) / RANGO), limitar((centro.y - y) / RANGO))
  }
  // Al girar la pantalla, se recalibra desde la nueva postura.
  const onRotar = () => (centro = null)

  window.addEventListener('deviceorientation', onOrient)
  window.addEventListener('orientationchange', onRotar)
  return () => {
    window.removeEventListener('deviceorientation', onOrient)
    window.removeEventListener('orientationchange', onRotar)
  }
}

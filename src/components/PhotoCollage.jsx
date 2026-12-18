import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

// Separación en Z entre la foto más lejana (depth -1) y la más cercana (depth 1).
export const DEPTH_UNIT = 380

// Alto máximo de una foto (en vh, antes de la perspectiva) y ratio '3 / 4' → 0.75.
const MAX_ALTO_VH = 27
const ratioNum = (ratio = '4 / 3') => {
  const [a, b] = String(ratio).split('/').map(Number)
  return b ? a / b : a
}

// ---- Escritorio ----
// El texto aparece (y se lee) cuando la sección aún está a media distancia, a ~70-85 % de
// escala: con las posiciones de story.js tal cual, las fotos se veían pequeñas y
// apiñadas en el centro. Por eso en escritorio crecen (CRECE) y se separan un poco
// del centro (SEPARA); al seguir avanzando, las más cercanas salen por los bordes
// como en un túnel.
// Las posiciones se separan poco (si no, de cerca se salían por los bordes) y el
// tamaño crece más; cada foto crece desde su propio centro.
const SEPARA = 1.1
const CRECE = 1.35
function colocacionEscritorio(photo) {
  const r = ratioNum(photo.ratio)
  // Ancho base: en vw, limitado por la altura de pantalla (en pantallas anchas y bajas
  // las verticales llegaban al título). `alto` (vh) sube ese tope en diapositivas sin texto.
  const w0 = `min(${photo.width}, ${photo.alto ?? MAX_ALTO_VH}vh * ${r})`
  const k = (CRECE - SEPARA) / 2
  const pos = (pct) => 50 + (parseFloat(pct) - 50) * SEPARA
  return {
    top: `calc(${pos(photo.top)}% - ${w0} / ${r} * ${k})`,
    left: `calc(${pos(photo.left)}% - ${w0} * ${k})`,
    width: `calc(${w0} * ${CRECE})`,
  }
}

// Solo las fotos propias (.webp en /fotos/) tienen miniatura.
const miniatura = (src) => (/\/fotos\/.+\.webp$/.test(src) ? src.replace(/\.webp$/, '-p.webp') : src)

// ---- Móvil en vertical ----
// Las posiciones de story.js están pensadas para escritorio: en un móvil las fotos
// salían diminutas (11vw ≈ 45 px) y en las esquinas. En vertical se reparten en una
// franja encima del texto y otra debajo, más grandes y con menos profundidad (una foto
// muy cercana a la cámara crece hacia fuera y se cortaba por los bordes).
const MOVIL_QUERY = '(orientation: portrait) and (max-width: 820px)'
const MOVIL_ALTO_VH = 17
const MOVIL_PROFUNDIDAD = 0.35

function colocacionMovil(photo) {
  const top = parseFloat(photo.top)
  const left = parseFloat(photo.left)
  const w = parseFloat(photo.width)
  const arriba = top < 45
  const izquierda = left + w / 2 < 50
  // Arriba: entre el 11 y el 20 % · abajo: entre el 60 y el 68 % (el texto queda en medio).
  const t = arriba ? 11 + Math.max(0, top - 7) * 0.6 : 60 + Math.max(0, top - 56) * 0.7
  // Separación al borde: conserva un poco la variedad de las posiciones originales.
  const borde = izquierda ? 5 + Math.max(0, left - 7) * 0.5 : 5 + Math.max(0, 100 - left - w - 8) * 0.5
  return {
    top: `${t}%`,
    left: izquierda ? `${borde}%` : 'auto',
    right: izquierda ? 'auto' : `${borde}%`,
    width: `min(38vw, calc(${MOVIL_ALTO_VH}vh * ${ratioNum(photo.ratio)}))`,
  }
}

const profundidad = (photo, movil) => (photo.depth ?? 0) * (movil ? MOVIL_PROFUNDIDAD : 1)

function useEsMovil() {
  const [movil, setMovil] = useState(() => window.matchMedia(MOVIL_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(MOVIL_QUERY)
    const onChange = () => setMovil(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return movil
}

export default function PhotoCollage({ photos, phase, onOpen }) {
  const rootRef = useRef(null)
  const tlRef = useRef(null)
  const floatsRef = useRef([])
  const movil = useEsMovil()

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const items = Array.from(root.querySelectorAll('[data-photo]'))

    const floats = items.map((el, i) => {
      const photo = photos[i]
      gsap.set(el, {
        z: profundidad(photo, movil) * DEPTH_UNIT,
        rotation: photo.rotate ?? 0,
        transformStyle: 'preserve-3d',
      })
      return gsap.to(el, {
        y: `+=${10 + (i % 3) * 6}`,
        duration: 3.2 + i * 0.7,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        paused: true,
      })
    })
    floatsRef.current = floats

    const tl = gsap.timeline({ paused: true })
    tl.fromTo(
      items,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12 },
    )
    tlRef.current = tl

    return () => {
      tl.kill()
      floats.forEach((f) => f.kill())
      tlRef.current = null
    }
  }, [photos, movil])

  useEffect(() => {
    const tl = tlRef.current
    if (!tl) return
    if (phase >= 1) tl.timeScale(1).play()
    else tl.timeScale(2).reverse()
    // El balanceo solo corre mientras la sección se ve (62 tweens permanentes pesaban).
    floatsRef.current.forEach((f) => (phase >= 1 ? f.play() : f.pause()))
  }, [phase])

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {photos.map((photo, i) => (
        <button
          key={i}
          type="button"
          data-photo
          data-depth={profundidad(photo, movil)}
          data-cursor="eye"
          onClick={(e) => onOpen?.(photo, e.currentTarget)}
          className="group absolute border-0 p-0 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)]"
          style={{
            pointerEvents: phase === 2 ? 'auto' : 'none',
            ...(movil
              ? colocacionMovil(photo)
              : colocacionEscritorio(photo)),
            aspectRatio: photo.ratio ?? '4 / 3',
            backfaceVisibility: 'hidden',
          }}
        >
          {photo.src ? (
            <span
              className="relative block h-full w-full overflow-hidden"
              // isolation: el mix-blend del tinte se resuelve solo dentro de la foto,
              // no contra toda la página (mucho más barato en GPU).
              style={{ isolation: 'isolate' }}
            >
              <img
                // Miniatura (capNN/n-p.webp, 600 px de alto): con las 58 fotos a 1600 px
                // cargadas a la vez en la escena 3D, Safari en iPhone se quedaba sin memoria
                // gráfica y dejaba de pintarlas. La grande la pone Lightbox al abrir.
                src={miniatura(photo.src)}
                data-full={photo.src}
                decoding="async"
                alt={photo.caption ?? ''}
                className="h-full w-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"
              />
              <span
                aria-hidden
                data-tint
                className="absolute inset-0 opacity-85 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
                style={{ background: 'var(--section-bg)' }}
              />
            </span>
          ) : (
            <span className="flex h-full w-full items-center justify-center bg-stone-200">
              <span className="font-sans text-[0.6rem] uppercase tracking-[0.25em] opacity-40">
                Foto pendiente
              </span>
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

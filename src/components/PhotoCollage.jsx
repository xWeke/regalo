import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Separación en Z entre la foto más lejana (depth -1) y la más cercana (depth 1).
export const DEPTH_UNIT = 380

// Alto máximo de una foto (en vh, antes de la perspectiva) y ratio '3 / 4' → 0.75.
const MAX_ALTO_VH = 22
const ratioNum = (ratio = '4 / 3') => {
  const [a, b] = String(ratio).split('/').map(Number)
  return b ? a / b : a
}

// Solo las fotos propias (.webp en /fotos/) tienen miniatura.
const miniatura = (src) => (/\/fotos\/.+\.webp$/.test(src) ? src.replace(/\.webp$/, '-p.webp') : src)

export default function PhotoCollage({ photos, phase, onOpen }) {
  const rootRef = useRef(null)
  const tlRef = useRef(null)
  const floatsRef = useRef([])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const items = Array.from(root.querySelectorAll('[data-photo]'))

    const floats = items.map((el, i) => {
      const photo = photos[i]
      gsap.set(el, {
        z: (photo.depth ?? 0) * DEPTH_UNIT,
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
  }, [photos])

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
          data-depth={photo.depth ?? 0}
          data-cursor="eye"
          onClick={(e) => onOpen?.(photo, e.currentTarget)}
          className="group absolute border-0 p-0 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)]"
          style={{
            pointerEvents: phase === 2 ? 'auto' : 'none',
            top: photo.top,
            left: photo.left,
            // El ancho viene en vw, pero también se limita por la altura de pantalla: en
            // pantallas anchas y bajas las fotos verticales llegaban hasta el título.
            width: `min(${photo.width}, calc(${MAX_ALTO_VH}vh * ${ratioNum(photo.ratio)}))`,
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

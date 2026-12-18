import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Envuelve cada palabra en un span con máscara y expone play/reverse según `active`.
// No usa ScrollTrigger: dentro de la escena 3D fija las posiciones de layout no
// significan nada, así que el estado activo lo decide DepthStage.
export function useSplitReveal(ref, { active = false, stagger = 0.03, delay = 0 } = {}) {
  const tlRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const original = el.innerHTML
    const words = el.textContent.split(/(\s+)/).filter((w) => w.length > 0)
    el.innerHTML = ''
    const spans = words
      .map((word) => {
        if (/^\s+$/.test(word)) {
          el.appendChild(document.createTextNode(word))
          return null
        }
        const outer = document.createElement('span')
        outer.style.display = 'inline-block'
        outer.style.overflow = 'hidden'
        outer.style.verticalAlign = 'top'
        const inner = document.createElement('span')
        inner.style.display = 'inline-block'
        inner.textContent = word
        outer.appendChild(inner)
        el.appendChild(outer)
        return inner
      })
      .filter(Boolean)

    // Fija los saltos de línea: las palabras que han caído en la misma línea se
    // agrupan en un bloque nowrap. Así el reparto no cambia al escalar el texto
    // (con spans sueltos, el redondeo a píxel hacía saltar palabras entre líneas).
    // Se mide cuando ya ha cargado la tipografía: medido con la de reserva (más
    // estrecha), al llegar Fraunces las líneas no cabían y se salían de la pantalla.
    let cancelado = false
    const fijarLineas = () => {
      if (cancelado) return
      const lines = []
      Array.from(el.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          if (lines.length) lines[lines.length - 1].nodes.push(node)
          return
        }
        const top = node.offsetTop
        const last = lines[lines.length - 1]
        if (last && Math.abs(last.top - top) < 1) last.nodes.push(node)
        else lines.push({ top, nodes: [node] })
      })
      if (lines.length > 1) {
        lines.forEach((line) => {
          const row = document.createElement('span')
          row.style.display = 'block'
          row.style.whiteSpace = 'nowrap'
          line.nodes.forEach((node) => row.appendChild(node))
          el.appendChild(row)
        })
      }
    }
    if (document.fonts?.ready) document.fonts.ready.then(fijarLineas)
    else fijarLineas()

    const tl = gsap.timeline({ paused: true })
    tl.fromTo(
      spans,
      { yPercent: 110 },
      { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger },
      delay,
    )
    tlRef.current = tl

    return () => {
      cancelado = true
      tl.kill()
      tlRef.current = null
      el.innerHTML = original
    }
  }, [ref, stagger, delay])

  useEffect(() => {
    const tl = tlRef.current
    if (!tl) return
    if (active) tl.timeScale(1).play()
    else tl.timeScale(2).reverse()
  }, [active])
}

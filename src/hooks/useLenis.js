import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let instance = null

export function getLenis() {
  return instance
}

export function useLenis() {
  useEffect(() => {
    // lerp en vez de duration: interpolación continua hacia el objetivo en cada frame,
    // más fluida y sin "escalones" entre golpes de rueda.
    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: true,
    })
    instance = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      if (instance === lenis) instance = null
    }
  }, [])
}

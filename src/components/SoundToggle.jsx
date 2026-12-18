import { useSyncExternalStore } from 'react'
import { musica } from '../lib/musica'

// Botón de sonido (arriba, centrado): cuatro barritas que bailan mientras suena.
export default function SoundToggle() {
  const estado = useSyncExternalStore(musica.suscribir, musica.estado)
  if (estado === 'espera') return null
  const on = estado === 'on'

  return (
    <button
      type="button"
      onClick={musica.alternar}
      data-cursor="grow"
      aria-label={on ? 'Silenciar música' : 'Activar música'}
      // En móvil no cabe en el centro (choca con «Volver al inicio»): solo las barritas,
      // al lado de «Para Andrea».
      className="pointer-events-auto absolute left-[8.75rem] top-8 flex h-7 items-center gap-3 px-1 font-sans text-[0.65rem] tracking-[0.3em] uppercase transition-opacity hover:opacity-70 sm:left-1/2 sm:h-auto sm:-translate-x-1/2"
    >
      <span className="flex h-3 items-end gap-[2px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[2px] origin-bottom bg-current"
            style={{
              height: '100%',
              transform: on ? undefined : 'scaleY(0.25)',
              animation: on ? `ecualizador 0.${8 + i}s ease-in-out ${i * 0.15}s infinite alternate` : 'none',
            }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">{on ? 'Sonido' : 'Silencio'}</span>
    </button>
  )
}

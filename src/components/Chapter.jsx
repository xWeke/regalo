import RevealText from './RevealText'
import PhotoCollage from './PhotoCollage'
import { fitTitle } from '../lib/fitTitle'

// Los tamaños de texto se multiplican por --zoom (lo fija DepthStage por frame)
// en lugar de escalarse con la perspectiva, para que las letras sigan nítidas.
export default function Chapter({ chapter, phase, onOpen }) {
  const active = phase === 2

  return (
    <div
      // pointer-events-none: la caja del contenedor está en z=0 y, si captara clicks,
      // taparía a las fotos con profundidad negativa (las que quedan "detrás").
      className="pointer-events-none relative flex h-full w-full items-center justify-center text-center"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {chapter.photos?.length > 0 && (
        <PhotoCollage photos={chapter.photos} phase={phase} onOpen={onOpen} />
      )}

      <div
        data-dolly
        className="pointer-events-none relative flex flex-col items-center"
        // width: max-content → el bloque no se ve limitado por la pantalla al crecer,
        // así los saltos de línea del párrafo no cambian con el zoom.
        style={{ transformStyle: 'preserve-3d', width: 'max-content', flexShrink: 0 }}
      >
        {chapter.title && (
          <RevealText
            as="h2"
            active={active}
            className="font-display leading-[0.9] font-normal tracking-tight whitespace-nowrap"
            style={{ fontSize: fitTitle(chapter.title, 'clamp(3rem, 7.5vw, 10rem)') }}
          >
            {chapter.title}
          </RevealText>
        )}
        {chapter.content && (
          <RevealText
            as="p"
            active={active}
            delay={0.35}
            className="font-display italic leading-relaxed opacity-85"
            // El ancho se fija a zoom 1 (34 em o el 88 % de la pantalla, lo menor) y
            // se multiplica por el zoom, igual que el tamaño de letra: las líneas
            // parten siempre por el mismo sitio.
            style={{
              fontSize: 'calc(clamp(1.1rem, 1.6vw, 1.7rem) * var(--zoom, 1))',
              width: 'calc(min(34 * clamp(1.1rem, 1.6vw, 1.7rem), 88vw) * var(--zoom, 1))',
              marginTop: chapter.title ? '1.2em' : 0,
            }}
          >
            {chapter.content}
          </RevealText>
        )}
        {chapter.text && (
          // Frase sobre las fotos de este capítulo, en la misma diapositiva (si fuera en
          // una propia parecería de la siguiente). Va después del subtítulo, sin cursiva.
          <RevealText
            as="p"
            active={active}
            delay={0.7}
            className="font-display leading-relaxed opacity-90"
            style={{
              fontSize: 'calc(clamp(1rem, 1.35vw, 1.45rem) * var(--zoom, 1))',
              width: 'calc(min(30 * clamp(1rem, 1.35vw, 1.45rem), 84vw) * var(--zoom, 1))',
              marginTop: chapter.title || chapter.content ? '1.6em' : 0,
            }}
          >
            {chapter.text}
          </RevealText>
        )}
      </div>
    </div>
  )
}

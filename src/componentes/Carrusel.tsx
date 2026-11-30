import { useState, type CSSProperties, type ReactNode } from 'react'

type Foto = { src: string; alt: string }

type Props = { fotos: Foto[]; pie?: ReactNode }

export default function Carrusel({ fotos, pie }: Props) {
  const [actual, setActual] = useState(0)
  const total = fotos.length

  const anterior = () => setActual((i) => (i - 1 + total) % total)
  const siguiente = () => setActual((i) => (i + 1) % total)

  return (
    <div role="region" aria-roledescription="carrusel" aria-label="Fotos del Alpine A110 GTS" className="flex w-full flex-col xl:min-h-0 xl:flex-1">
      <div className="overflow-hidden rounded-pieza shadow-lg shadow-sombra/30 xl:min-h-0 xl:flex-1">
        {/* Al cargar, barrido de la última foto a la primera (va aparte del translateX del carrusel) */}
        <div
          className="motion-safe:animate-barrido xl:h-full"
          style={{ '--inicio-barrido': `-${(total - 1) * 100}%` } as CSSProperties}
        >
          <div
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none xl:h-full"
            style={{ transform: `translateX(-${actual * 100}%)` }}
          >
            {fotos.map((foto, i) => (
              <div
                key={foto.src}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${i + 1} de ${total}`}
                aria-hidden={i !== actual}
                className="w-full shrink-0 xl:h-full"
              >
                <img
                  src={foto.src}
                  alt={foto.alt}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="aspect-video w-full object-cover md:aspect-[5/2] xl:aspect-auto xl:h-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-[auto_1fr_auto] items-center gap-3">
        <button
          type="button"
          onClick={anterior}
          aria-label="Foto anterior"
          className="boton-solido"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>

        <div className="flex flex-col items-center gap-1">
          {pie}

          <div className="flex items-center gap-2">
            {fotos.map((foto, i) => (
              <button
                key={foto.src}
                type="button"
                onClick={() => setActual(i)}
                aria-label={`Ir a la foto ${i + 1}`}
                aria-current={i === actual ? 'true' : undefined}
                className="py-2"
              >
                <span
                  className={`block h-1.5 rounded-xs transition-all duration-300 ${
                    i === actual ? 'w-10 bg-superficie' : 'w-6 bg-superficie/35'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={siguiente}
          aria-label="Foto siguiente"
          className="boton-solido"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}

import { useState, type CSSProperties, type ReactNode } from 'react'

type Foto = { src: string; alt: string }

type Props = { fotos: Foto[]; pie?: ReactNode }

export default function Carrusel({ fotos, pie }: Props) {
  const [actual, setActual] = useState(0)
  const total = fotos.length

  const anterior = () => setActual((i) => (i - 1 + total) % total)
  const siguiente = () => setActual((i) => (i + 1) % total)

  return (
    <div aria-roledescription="carrusel" aria-label="Fotos del Alpine A110 GTS" className="flex w-full flex-col 2xl:min-h-0 2xl:flex-1">
      <div className="overflow-hidden rounded-sm shadow-lg shadow-alpine/30 2xl:min-h-0 2xl:flex-1">
        {/* Al cargar, barrido de la última foto a la primera (va aparte del translateX del carrusel) */}
        <div
          className="motion-safe:animate-barrido 2xl:h-full"
          style={{ '--inicio-barrido': `-${(total - 1) * 100}%` } as CSSProperties}
        >
          <div
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none 2xl:h-full"
            style={{ transform: `translateX(-${actual * 100}%)` }}
          >
            {fotos.map((foto, i) => (
              <div
                key={foto.src}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${i + 1} de ${total}`}
                aria-hidden={i !== actual}
                className="w-full shrink-0 2xl:h-full"
              >
                <img
                  src={foto.src}
                  alt={foto.alt}
                  className="aspect-[5/2] w-full object-cover 2xl:aspect-auto 2xl:h-full"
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
          className="grid size-10 place-items-center rounded-sm bg-alpine text-white shadow-sm shadow-alpine/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-alpine/50 dark:bg-alpine-oscuro dark:text-plata"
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
                aria-current={i === actual}
                className="py-2"
              >
                <span
                  className={`block h-1.5 rounded-xs transition-all duration-300 ${
                    i === actual ? 'w-10 bg-alpine dark:bg-alpine-oscuro' : 'w-6 bg-alpine/35 dark:bg-alpine-oscuro/35'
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
          className="grid size-10 place-items-center rounded-sm bg-alpine text-white shadow-sm shadow-alpine/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-alpine/50 dark:bg-alpine-oscuro dark:text-plata"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}

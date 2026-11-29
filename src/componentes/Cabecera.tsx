import { useState } from 'react'
import { enlaces } from '../datos/enlaces'
import BotonTema from './BotonTema'
import { enlaceReserva } from '../datos/contacto'

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-alpine dark:bg-alpine-oscuro">
      <nav
        aria-label="Principal"
        className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8"
      >
        <a
          href="#inicio"
          className="boton-contorno px-3 py-1 font-marca text-lg tracking-marca uppercase"
        >
          A110 GTS
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-md p-2 text-white lg:hidden dark:text-plata"
            aria-expanded={abierto}
            aria-controls="menu-principal"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setAbierto((a) => !a)}
          >
            <svg
              className="size-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {abierto ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          <ul
            id="menu-principal"
            className={`${abierto ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-2 border-b border-white/15 bg-alpine px-4 pb-4 dark:bg-alpine-oscuro lg:static lg:flex lg:flex-row lg:gap-3 lg:border-0 lg:p-0`}
          >
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  onClick={() => setAbierto(false)}
                  className="boton-contorno block px-4 py-2 text-sm font-medium tracking-wide lg:py-1.5"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>

          <a href={enlaceReserva} className="boton-cta-rosa hidden xl:inline-flex">
            Reserva una prueba
          </a>

          <BotonTema />
        </div>
      </nav>
    </header>
  )
}

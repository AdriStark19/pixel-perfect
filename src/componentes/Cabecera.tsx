import { useState } from 'react'
import { enlaces } from '../datos/enlaces'
import BotonTema from './BotonTema'

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-alpine dark:bg-alpine-oscuro">
      <nav
        aria-label="Principal"
        className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8 2xl:max-w-none"
      >
        <a
          href="#inicio"
          className="rounded-sm border-2 border-bwt px-3 py-1 text-lg font-bold tracking-widest text-white uppercase shadow-sm shadow-bwt/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-bwt/60 dark:border-bwt-oscuro dark:text-plata dark:shadow-bwt-oscuro/30 dark:hover:shadow-bwt-oscuro/60"
        >
          A110 GTS
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-md p-2 text-white 2xl:hidden dark:text-plata"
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
            className={`${abierto ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-2 border-b border-white/15 bg-alpine px-4 pb-4 dark:bg-alpine-oscuro 2xl:static 2xl:flex 2xl:flex-row 2xl:gap-3 2xl:border-0 2xl:p-0`}
          >
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  onClick={() => setAbierto(false)}
                  className="block rounded-sm border-2 border-bwt px-4 py-2 text-sm font-medium tracking-wide text-white shadow-sm shadow-bwt/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-bwt/60 dark:border-bwt-oscuro dark:text-plata dark:shadow-bwt-oscuro/30 dark:hover:shadow-bwt-oscuro/60 2xl:py-1.5"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>

          <BotonTema />
        </div>
      </nav>
    </header>
  )
}

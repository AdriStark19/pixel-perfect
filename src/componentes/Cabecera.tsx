import { useState } from 'react'

const enlaces = [
  { href: '#especificaciones', texto: 'Especificaciones' },
  { href: '#versiones', texto: 'Versiones' },
  { href: '#galeria', texto: 'Galería' },
  { href: '#manual', texto: 'Manual' },
  { href: '#contacto', texto: 'Contacto' },
]

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-grafito/10 bg-niebla/90 backdrop-blur dark:border-plata/10 dark:bg-carbono/90">
      <nav
        aria-label="Principal"
        className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8"
      >
        <a
          href="#inicio"
          className="text-lg font-bold tracking-widest text-grafito uppercase dark:text-plata"
        >
          A110 <span className="text-alpine dark:text-alpine-claro">GTS</span>
        </a>

        <button
          type="button"
          className="rounded-md p-2 text-grafito md:hidden dark:text-plata"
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
          className={`${abierto ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-grafito/10 bg-niebla px-4 pb-4 md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0 dark:border-plata/10 dark:bg-carbono md:dark:bg-transparent`}
        >
          {enlaces.map((enlace) => (
            <li key={enlace.href}>
              <a
                href={enlace.href}
                onClick={() => setAbierto(false)}
                className="block py-2 text-sm font-medium tracking-wide text-grafito/80 transition-colors hover:text-alpine md:py-0 dark:text-plata/80 dark:hover:text-alpine-claro"
              >
                {enlace.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

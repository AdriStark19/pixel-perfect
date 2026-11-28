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
    <header className="sticky top-0 z-50 border-b border-white/15 bg-alpine">
      <nav
        aria-label="Principal"
        className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8"
      >
        <a
          href="#inicio"
          className="rounded-sm border-2 border-bwt px-3 py-1 text-lg font-bold tracking-widest text-white uppercase shadow-sm shadow-bwt/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-bwt/60"
        >
          A110 GTS
        </a>

        <button
          type="button"
          className="rounded-md p-2 text-white md:hidden"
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
          className={`${abierto ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-2 border-b border-white/15 bg-alpine px-4 pb-4 md:static md:flex md:flex-row md:gap-3 md:border-0 md:p-0`}
        >
          {enlaces.map((enlace) => (
            <li key={enlace.href}>
              <a
                href={enlace.href}
                onClick={() => setAbierto(false)}
                className="block rounded-sm border-2 border-bwt px-4 py-2 text-sm font-medium tracking-wide text-white shadow-sm shadow-bwt/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-bwt/60 md:py-1.5"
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

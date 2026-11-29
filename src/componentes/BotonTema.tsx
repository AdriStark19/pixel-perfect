import { useState } from 'react'

// El tema inicial lo pone el script de index.html antes de pintar la página
// (preferencia guardada o, si no hay, la del sistema). Aquí solo se lee y se cambia.
export default function BotonTema() {
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'))

  const cambiarTema = () => {
    const nuevo = !oscuro
    document.documentElement.classList.toggle('dark', nuevo)
    try {
      localStorage.setItem('tema', nuevo ? 'oscuro' : 'claro')
    } catch {
      // Sin localStorage el tema cambia igual, solo que no se recuerda.
    }
    setOscuro(nuevo)
  }

  return (
    <button
      type="button"
      onClick={cambiarTema}
      aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
      className="grid size-10 place-items-center rounded-sm border-2 border-bwt text-white shadow-sm shadow-bwt/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-bwt/60 dark:border-bwt-oscuro dark:text-plata dark:shadow-bwt-oscuro/30 dark:hover:shadow-bwt-oscuro/60"
    >
      <svg
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {oscuro ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  )
}

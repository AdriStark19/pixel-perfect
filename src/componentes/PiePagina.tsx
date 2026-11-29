import { enlaces } from '../datos/enlaces'
import { correo } from '../datos/contacto'

export default function PiePagina() {
  return (
    <footer id="contacto" className="border-t-2 border-bwt bg-alpine text-white dark:border-bwt-oscuro dark:bg-alpine-oscuro dark:text-plata">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-3 md:px-8 xl:flex xl:items-center xl:justify-between xl:py-3">
        <div>
          <p className="font-marca text-lg tracking-marca uppercase">A110 GTS</p>
          <p className="mt-2 max-w-xs text-sm text-white/85 dark:text-plata/85 xl:hidden">
            Ligero, compacto y de motor central. Un deportivo pensado para disfrutar de cada curva.
          </p>
        </div>

        <nav aria-label="Pie de página" className="xl:hidden">
          <h2 className="text-sm font-bold tracking-wide uppercase">Navegación</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} className="text-sm text-white/85 dark:text-plata/85 underline-offset-4 hover:text-white dark:hover:text-plata hover:underline">
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-wide uppercase xl:sr-only">Contacto</h2>
          <address className="mt-3 flex flex-col gap-2 text-sm text-white/85 dark:text-plata/85 not-italic xl:mt-0 xl:flex-row xl:gap-6">
            <span>Calle Ejemplo 110, 28000 Madrid</span>
            <a href="tel:+34900000000" className="hover:text-white dark:hover:text-plata">+34 900 000 000</a>
            <a href={`mailto:${correo}`} className="hover:text-white dark:hover:text-plata">{correo}</a>
            <span>Lunes a viernes, 9:00–19:00</span>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-white/85 dark:text-plata/85 sm:flex-row xl:py-2 sm:justify-between md:px-8">
          <p>© 2026 Adrián Lapuente · Proyecto académico U-tad</p>
          <p>Página no oficial, sin relación con Alpine ni BWT. Fotos y logotipo propiedad de Alpine.</p>
        </div>
      </div>
    </footer>
  )
}

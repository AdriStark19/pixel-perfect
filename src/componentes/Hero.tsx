import Carrusel from './Carrusel'
import MiniCard from './MiniCard'
import DatosPrincipales from './DatosPrincipales'
import { enlaceReserva } from '../datos/contacto'
import delantera from '../assets/imagenes/delantera.jfif'
import trasera from '../assets/imagenes/45grados.jfif'
import top from '../assets/imagenes/top.jfif'
import perfil from '../assets/imagenes/perfil.jfif'
import logo from '../assets/imagenes/Alpine_logo.png'
import llantas from '../assets/imagenes/llantas.jfif'
import escape from '../assets/imagenes/escape.jpg'
import interior from '../assets/imagenes/interior.jfif'
import asientos from '../assets/imagenes/asientos.jfif'
import volante from '../assets/imagenes/volante.jpg'

const fotos = [
  { src: delantera, alt: 'Alpine A110 GTS azul visto de frente en tres cuartos' },
  { src: trasera, alt: 'Alpine A110 GTS azul visto desde atrás en tres cuartos' },
  { src: top, alt: 'Alpine A110 GTS azul visto desde arriba' },
  { src: perfil, alt: 'Alpine A110 GTS azul de perfil' },
]

const lateral = 'motion-safe:animate-entrada'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grid grid-cols-2 gap-4 px-4 pb-6 md:grid-cols-3 md:px-8 xl:h-full xl:grid-cols-[minmax(0,1fr)_minmax(0,3fr)_minmax(0,1fr)] xl:grid-rows-[minmax(0,1fr)] xl:pb-4 2xl:grid-cols-[1fr_56rem_1fr]"
    >
      <div className="col-span-full mx-auto w-full max-w-4xl rounded-b-pieza border-2 border-t-0 border-superficie bg-acento p-3 shadow-lg shadow-alpine/40 motion-safe:animate-entrada md:p-4 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:flex xl:min-h-0 xl:flex-col">
        <Carrusel
          fotos={fotos}
          pie={
            <div className="flex flex-col items-center gap-2">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                <div
                  role="img"
                  aria-label="Logotipo de Alpine"
                  className="aspect-[1200/573] w-20 bg-superficie mask-contain mask-center mask-no-repeat md:w-24"
                  style={{ maskImage: `url(${logo})` }}
                />

                <h1 className="text-center font-marca text-xl tracking-marca text-superficie uppercase md:text-2xl">
                  <span className="sr-only">Alpine </span>A110 GTS
                </h1>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <p className="text-center text-sm text-sobre-acento">
                  <span className="font-semibold">El poder de la ligereza.</span> Elegancia y rendimiento con la
                  eficiencia de un peso pluma.
                </p>
                <a href={enlaceReserva} className="boton-cta">
                  Reserva una prueba
                </a>
              </div>
            </div>
          }
        />
      </div>

      {/* Columnas laterales: en móvil y tablet "contents" deja las cards en la rejilla principal;
          en xl cada columna es su propia rejilla de 3 filas. */}
      <div className="contents xl:col-start-1 xl:row-start-1 xl:grid xl:min-h-0 xl:grid-rows-3 xl:gap-4">
        <DatosPrincipales className={`col-span-full md:col-span-1 [--retraso:250ms] ${lateral}`} />
        <MiniCard id="llantas" src={llantas} alt="Llanta de aleación oscura con pinza de freno azul" titulo="Llantas GT Race" className={`[--retraso:330ms] ${lateral}`} />
        <MiniCard id="escape" src={escape} alt="Doble salida de escape Akrapovič bajo el difusor" titulo="Escape Akrapovič" className={`[--retraso:410ms] ${lateral}`} />
      </div>

      <div className="contents xl:col-start-3 xl:row-start-1 xl:grid xl:min-h-0 xl:grid-rows-3 xl:gap-4">
        <MiniCard id="interior" src={interior} alt="Salpicadero y volante vistos desde el asiento trasero" titulo="Interior" className={`[--retraso:250ms] ${lateral}`} />
        <MiniCard id="asientos" src={asientos} alt="Asientos baquet Sabelt en azul y negro" titulo="Asientos Sabelt" className={`[--retraso:330ms] ${lateral}`} />
        <MiniCard id="volante" src={volante} alt="Volante con el logo de Alpine y botón Sport" titulo="Volante" className={`[--retraso:410ms] ${lateral}`} />
      </div>
    </section>
  )
}

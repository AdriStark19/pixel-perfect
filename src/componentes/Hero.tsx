import Carrusel from './Carrusel'
import MiniCard from './MiniCard'
import DatosPrincipales from './DatosPrincipales'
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

// En 2xl las cards laterales no cuentan para la altura de las filas:
// la marca la tarjeta del carrusel y ellas se ajustan a su fila.
const lateral = '2xl:h-0 2xl:min-h-full motion-safe:animate-entrada'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grid grid-cols-2 gap-4 px-4 pb-6 md:grid-cols-3 md:px-8 2xl:h-full 2xl:grid-cols-[1fr_56rem_1fr] 2xl:grid-rows-3 2xl:pb-4"
    >
      <div className="col-span-full mx-auto w-full max-w-4xl rounded-b-sm border-2 border-t-0 border-alpine bg-bwt dark:border-alpine-oscuro dark:bg-bwt-oscuro p-3 shadow-lg shadow-alpine/40 motion-safe:animate-entrada md:p-4 2xl:flex 2xl:min-h-0 2xl:flex-col 2xl:col-span-1 2xl:col-start-2 2xl:row-span-3 2xl:row-start-1">
        <Carrusel
          fotos={fotos}
          pie={
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <div
                role="img"
                aria-label="Logotipo de Alpine"
                className="aspect-[1200/573] w-20 bg-alpine mask-contain dark:bg-alpine-oscuro mask-center mask-no-repeat md:w-24"
                style={{ maskImage: `url(${logo})` }}
              />

              <h1 className="text-center text-xl font-bold tracking-widest text-alpine uppercase md:text-2xl dark:text-alpine-oscuro">
                <span className="sr-only">Alpine </span>A110 GTS
              </h1>
            </div>
          }
        />
      </div>

      <DatosPrincipales className={`2xl:col-start-1 2xl:row-start-1 [--retraso:250ms] ${lateral}`} />
      <MiniCard id="llantas" src={llantas} alt="Llanta de aleación oscura con pinza de freno azul" titulo="Llantas GT Race" className={`2xl:col-start-1 2xl:row-start-2 [--retraso:330ms] ${lateral}`} />
      <MiniCard id="escape" src={escape} alt="Doble salida de escape Akrapovič bajo el difusor" titulo="Escape Akrapovič" className={`2xl:col-start-1 2xl:row-start-3 [--retraso:410ms] ${lateral}`} />

      <MiniCard id="interior" src={interior} alt="Salpicadero y volante vistos desde el asiento trasero" titulo="Interior" className={`2xl:col-start-3 2xl:row-start-1 [--retraso:250ms] ${lateral}`} />
      <MiniCard id="asientos" src={asientos} alt="Asientos baquet Sabelt en azul y negro" titulo="Asientos Sabelt" className={`2xl:col-start-3 2xl:row-start-2 [--retraso:330ms] ${lateral}`} />
      <MiniCard id="volante" src={volante} alt="Volante con el logo de Alpine y botón Sport" titulo="Volante" className={`2xl:col-start-3 2xl:row-start-3 [--retraso:410ms] ${lateral}`} />
    </section>
  )
}

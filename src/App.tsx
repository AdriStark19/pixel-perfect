import Cabecera from './componentes/Cabecera'
import Hero from './componentes/Hero'
import PiePagina from './componentes/PiePagina'

export default function App(){
  return(
    <div className="flex min-h-svh flex-col 2xl:h-svh">
      <Cabecera />
      <main className="flex-1 2xl:min-h-0">
        <Hero />
      </main>
      <PiePagina />
    </div>
  )
}

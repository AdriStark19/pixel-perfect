import Cabecera from './componentes/Cabecera'
import Hero from './componentes/Hero'
import PiePagina from './componentes/PiePagina'

export default function App(){
  return(
    <div className="flex min-h-svh flex-col xl:h-svh xl:min-h-[40rem]">
      <Cabecera />
      <main className="flex-1 xl:min-h-0">
        <Hero />
      </main>
      <PiePagina />
    </div>
  )
}

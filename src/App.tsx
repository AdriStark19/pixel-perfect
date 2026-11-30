import Cabecera from './componentes/Cabecera'
import Hero from './componentes/Hero'
import Detalles from './componentes/Detalles'
import PiePagina from './componentes/PiePagina'

export default function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <Cabecera />
      <main className="flex-1">
        <Hero />
        <Detalles />
      </main>
      <PiePagina />
    </div>
  )
}

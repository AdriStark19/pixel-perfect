import { detalles } from '../datos/detalles'

export default function Detalles() {
  return (
    <section aria-labelledby="titulo-detalles" className="mx-auto max-w-6xl px-4 py-12 md:px-8">
      <h2 id="titulo-detalles" className="font-marca text-2xl tracking-marca uppercase">
        Al detalle
      </h2>

      <div className="mt-6 flex flex-col gap-6">
        {detalles.map((detalle, i) => (
          <article key={detalle.id} id={detalle.id} className="tarjeta-lateral grid xl:grid-cols-2">
            {/* Zigzag: en las filas pares la foto pasa a la derecha */}
            <img
              src={detalle.src}
              alt={detalle.alt}
              loading="lazy"
              className={`aspect-video w-full object-cover xl:aspect-auto xl:h-full xl:min-h-72 ${i % 2 === 1 ? 'xl:order-last' : ''}`}
            />

            <div className="flex flex-col justify-center gap-3 p-6 xl:p-8">
              <h3 className="font-marca text-lg tracking-marca uppercase">{detalle.titulo}</h3>
              <p className="text-sobre-superficie/85">{detalle.texto}</p>

              {detalle.datos && (
                <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 xl:grid-cols-3">
                  {detalle.datos.map((dato) => (
                    <div key={dato.etiqueta}>
                      <dt className="text-xs text-sobre-superficie/85">{dato.etiqueta}</dt>
                      <dd className="font-bold">{dato.valor}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

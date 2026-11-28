const datos = [
  { etiqueta: 'Potencia', valor: '300 CV' },
  { etiqueta: 'Motor', valor: '1.8 turbo' },
  { etiqueta: '0-100 km/h', valor: '4,2 s' },
  { etiqueta: 'Peso', valor: '1.180 kg' },
]

type Props = { className?: string }

export default function DatosPrincipales({ className = '' }: Props) {
  return (
    <article
      className={`flex flex-col justify-center overflow-hidden rounded-sm border-2 border-bwt bg-alpine p-3 text-white shadow-md shadow-alpine/30 ${className}`}
    >
      <h2 className="text-sm font-bold tracking-wide uppercase">Datos principales</h2>

      <dl className="mt-1 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
        {datos.map((dato) => (
          <div key={dato.etiqueta}>
            <dt className="text-xs text-white/85">{dato.etiqueta}</dt>
            <dd className="text-base font-bold">{dato.valor}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

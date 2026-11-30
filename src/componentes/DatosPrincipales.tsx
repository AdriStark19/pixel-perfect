import { ficha } from '../datos/ficha'

const datos = [
  { etiqueta: 'Potencia', valor: ficha.potencia },
  { etiqueta: 'Motor', valor: ficha.motor },
  { etiqueta: '0-100 km/h', valor: ficha.aceleracion },
  { etiqueta: 'Peso', valor: ficha.peso },
]

type Props = { className?: string }

export default function DatosPrincipales({ className = '' }: Props) {
  return (
    <article
      className={`tarjeta-lateral flex flex-col justify-center p-3 ${className}`}
    >
      <h2 className="text-sm font-bold tracking-wide uppercase">Datos principales</h2>

      <dl className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1">
        {datos.map((dato) => (
          <div key={dato.etiqueta}>
            <dt className="text-xs text-sobre-superficie/85">{dato.etiqueta}</dt>
            <dd className="text-base font-bold">{dato.valor}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

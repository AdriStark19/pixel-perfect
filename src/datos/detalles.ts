import trasera from '../assets/imagenes/45grados.jfif'
import llantas from '../assets/imagenes/llantas.jfif'
import escape from '../assets/imagenes/escape.jpg'
import interior from '../assets/imagenes/interior.jfif'
import asientos from '../assets/imagenes/asientos.jfif'
import volante from '../assets/imagenes/volante.jpg'
import { ficha } from './ficha'

export type Detalle = {
  id: string
  /** Texto corto para la navbar y el footer */
  corto: string
  titulo: string
  src: string
  alt: string
  texto: string
  datos?: { etiqueta: string; valor: string }[]
}

// Textos redactados a partir de la información de Alpine sobre el A110 GTS.
export const detalles: Detalle[] = [
  {
    id: 'datos-principales',
    corto: 'Datos',
    titulo: 'Datos principales',
    src: trasera,
    alt: 'Alpine A110 GTS azul visto desde atrás en tres cuartos',
    texto:
      `Un ${ficha.motor} de ${ficha.potencia} en posición central trasera, sobre un chasis y una carrocería de aluminio. Con un reparto de pesos de ${ficha.reparto} y cambio de doble embrague de 7 marchas, pasa de 0 a 100 km/h en ${ficha.aceleracion}.`,
    datos: [
      { etiqueta: `Potencia a ${ficha.regimenPotencia}`, valor: ficha.potencia },
      { etiqueta: 'Par', valor: ficha.par },
      { etiqueta: '0-100 km/h', valor: ficha.aceleracion },
      { etiqueta: 'Cambio doble embrague', valor: ficha.marchas },
      { etiqueta: 'Peso', valor: ficha.peso },
      { etiqueta: 'Reparto de pesos', valor: ficha.reparto },
    ],
  },
  {
    id: 'llantas',
    corto: 'Llantas',
    titulo: 'Llantas GT Race',
    src: llantas,
    alt: 'Llanta de aleación oscura con pinza de freno azul',
    texto:
      'Llantas GT Race de 18 pulgadas, diamantadas en gris Thunder. Entre sus radios asoman los frenos Brembo, con discos ventilados de 320 mm en las cuatro ruedas.',
  },
  {
    id: 'escape',
    corto: 'Escape',
    titulo: 'Escape Akrapovič',
    src: escape,
    alt: 'Doble salida de escape Akrapovič bajo el difusor',
    texto:
      'El escape lleva la firma de Akrapovič y le da al 1.8 turbo una voz propia, cada vez más presente a medida que sube de vueltas.',
  },
  {
    id: 'interior',
    corto: 'Interior',
    titulo: 'Interior',
    src: interior,
    alt: 'Salpicadero y volante vistos desde el asiento trasero',
    texto:
      'Cuero, carbono brillante y aluminio en un habitáculo pensado para quien conduce. El equipo de sonido Focal Premium con subwoofer y los pedales deportivos de aluminio completan un interior de deportivo que no renuncia al confort.',
  },
  {
    id: 'asientos',
    corto: 'Asientos',
    titulo: 'Asientos Sabelt',
    src: asientos,
    alt: 'Asientos baquet Sabelt en azul y negro',
    texto:
      'De serie monta asientos Sabelt Comfort con calefacción y seis reglajes. Como opción, los baquets Sabelt Racing en Alcantara, como los azules de la foto, sujetan todavía más en las curvas.',
  },
  {
    id: 'volante',
    corto: 'Volante',
    titulo: 'Volante',
    src: volante,
    alt: 'Volante con el logo de Alpine y botón Sport',
    texto:
      'Aro de cuero con marca a las 12 y pespuntes en azul Alpine. Desde uno de sus radios se elige el modo de conducción (Normal, Sport o Track), detrás quedan las levas del cambio y se regula en altura y profundidad.',
  },
]

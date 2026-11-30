import { detalles } from './detalles'

// Los enlaces salen de los propios apartados de detalle, así nunca apuntan a un id que no existe.
export const enlaces = detalles.map((detalle) => ({ href: `#${detalle.id}`, texto: detalle.corto }))

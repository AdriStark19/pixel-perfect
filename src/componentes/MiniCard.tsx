type Props = {
  id: string
  src: string
  alt: string
  titulo: string
  className?: string
}

export default function MiniCard({ id, src, alt, titulo, className = '' }: Props) {
  return (
    <article
      id={id}
      className={`flex scroll-mt-20 flex-col overflow-hidden rounded-sm border-2 border-bwt bg-alpine dark:border-bwt-oscuro dark:bg-alpine-oscuro text-white shadow-md shadow-alpine/30 transition-shadow duration-200 hover:shadow-lg hover:shadow-bwt/60 target:shadow-xl target:shadow-bwt/70 dark:text-plata dark:hover:shadow-bwt-oscuro/60 dark:target:shadow-bwt-oscuro/70 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="aspect-video w-full object-cover 2xl:aspect-auto 2xl:h-0 2xl:min-h-0 2xl:flex-1"
      />
      <h2 className="p-3 text-sm font-bold tracking-wide uppercase">{titulo}</h2>
    </article>
  )
}

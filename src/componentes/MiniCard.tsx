type Props = {
  src: string
  alt: string
  titulo: string
  className?: string
}

export default function MiniCard({ src, alt, titulo, className = '' }: Props) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-sm border-2 border-bwt bg-alpine text-white shadow-md shadow-alpine/30 ${className}`}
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

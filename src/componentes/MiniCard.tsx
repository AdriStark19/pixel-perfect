type Props = {
  src: string
  alt: string
  titulo: string
  className?: string
}

export default function MiniCard({ src, alt, titulo, className = '' }: Props) {
  return (
    <article
      className={`tarjeta-lateral flex flex-col ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="aspect-video w-full object-cover xl:aspect-auto xl:min-h-0 xl:flex-1"
      />
      <h2 className="p-3 text-sm font-bold tracking-wide text-balance uppercase">{titulo}</h2>
    </article>
  )
}

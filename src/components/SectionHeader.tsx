import Reveal from './Reveal'

interface SectionHeaderProps {
  /** Номер секции, например "01" */
  index: string
  label: string
  title: string
  description?: string
}

export default function SectionHeader({
  index,
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <span className="liquid-glass border border-white/20 rounded-lg inline-flex items-center gap-2 px-4 py-1.5 text-xs tracking-widest uppercase text-gray-300">
          <span className="text-white">{index}</span>
          {label}
        </span>
      </Reveal>

      <Reveal delay={100}>
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-normal mt-6"
          style={{ letterSpacing: '-0.04em' }}
        >
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={200}>
          <p className="text-base md:text-lg text-gray-300 mt-4">{description}</p>
        </Reveal>
      )}
    </div>
  )
}

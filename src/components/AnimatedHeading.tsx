import { useEffect, useState, type CSSProperties } from 'react'

/** Неразрывный пробел (U+00A0) — чтобы пробелы между словами не схлопывались */
const NBSP = String.fromCharCode(160)

interface AnimatedHeadingProps {
  /** Текст заголовка; \n разбивает его на строки */
  text: string
  /** Задержка перед стартом анимации, мс */
  delay?: number
  /** Шаг задержки между символами, мс */
  charDelay?: number
  /** Длительность появления символа, мс */
  duration?: number
  className?: string
  style?: CSSProperties
}

export default function AnimatedHeading({
  text,
  delay = 200,
  charDelay = 30,
  duration = 500,
  className = '',
  style,
}: AnimatedHeadingProps) {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  const lines = text.split('\n')

  return (
    <h1 className={className} style={style}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.split('').map((char, charIndex) => (
            <span
              key={charIndex}
              className="inline-block"
              style={{
                opacity: started ? 1 : 0,
                transform: started ? 'translateX(0)' : 'translateX(-18px)',
                transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
                transitionDelay: `${lineIndex * line.length * charDelay + charIndex * charDelay}ms`,
              }}
            >
              {char === ' ' ? NBSP : char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

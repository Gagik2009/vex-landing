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

  const charStyle = (delayMs: number): CSSProperties => ({
    opacity: started ? 1 : 0,
    transform: started ? 'translateX(0)' : 'translateX(-18px)',
    transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
    transitionDelay: `${delayMs}ms`,
  })

  return (
    <h1 className={className} style={style}>
      {lines.map((line, lineIndex) => {
        // Разбиваем строку на слова и пробелы отдельно: каждое слово анимируется
        // по буквам, но обёрнуто в white-space: nowrap, чтобы браузер не мог
        // перенести строку посередине слова — переносы возможны только по пробелам.
        const tokens = line.split(/( )/)
        let charIndex = 0

        return (
          <span key={lineIndex} className="block">
            {tokens.map((token, tokenIndex) => {
              if (token === '') return null

              if (token === ' ') {
                const delayMs = lineIndex * line.length * charDelay + charIndex * charDelay
                charIndex += 1
                return (
                  <span key={tokenIndex} className="inline-block" style={charStyle(delayMs)}>
                    {NBSP}
                  </span>
                )
              }

              return (
                <span key={tokenIndex} className="inline-block" style={{ whiteSpace: 'nowrap' }}>
                  {token.split('').map((char) => {
                    const delayMs = lineIndex * line.length * charDelay + charIndex * charDelay
                    charIndex += 1
                    return (
                      <span key={charIndex} className="inline-block" style={charStyle(delayMs)}>
                        {char}
                      </span>
                    )
                  })}
                </span>
              )
            })}
          </span>
        )
      })}
    </h1>
  )
}

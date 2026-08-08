import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS, scrollToSection, scrollToTop } from '../lib/scroll'

export default function Navbar() {
  const [active, setActive] = useState<string>('')
  const [open, setOpen] = useState(false)

  // Подсветка пункта меню для секции, которая сейчас на экране
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-16 pt-6">
      <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
        <button
          type="button"
          onClick={scrollToTop}
          className="text-2xl font-semibold tracking-tight"
        >
          VEX
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              className={`text-sm transition-colors hover:text-gray-300 ${
                active === id ? 'text-white' : 'text-gray-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go('chat')}
            className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100"
          >
            Начать чат
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
            aria-expanded={open}
            className="md:hidden p-2 rounded-lg transition-colors hover:bg-white/10"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden liquid-glass rounded-xl mt-2 p-2 flex flex-col">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              className="text-left text-sm px-4 py-3 rounded-lg transition-colors hover:bg-white/10"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}

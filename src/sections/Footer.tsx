import { ArrowUp } from 'lucide-react'
import { NAV_ITEMS, scrollToSection, scrollToTop } from '../lib/scroll'

export default function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-16 pb-12">
      <div className="liquid-glass rounded-xl px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <button
            type="button"
            onClick={scrollToTop}
            className="text-2xl font-semibold tracking-tight self-start"
          >
            VEX
          </button>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="text-sm text-gray-300 transition-colors hover:text-white"
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('chat')}
              className="text-sm text-gray-300 transition-colors hover:text-white"
            >
              Начать чат
            </button>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="border border-white/20 rounded-lg p-3 transition-colors hover:bg-white hover:text-black self-start"
            aria-label="Наверх"
          >
            <ArrowUp size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-sm text-gray-400">
            2026 VEX. Инвестиции. Разработка. Консалтинг.
          </p>
          <p className="text-sm text-gray-400">hello@vex.studio</p>
        </div>
      </div>
    </footer>
  )
}

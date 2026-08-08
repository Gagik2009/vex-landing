import { Coins, LineChart, Rocket } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import { scrollToSection } from '../lib/scroll'

const stages = [
  {
    icon: Rocket,
    stage: 'Pre-seed',
    check: '$50K — $250K',
    text: 'Заходим до продукта, когда есть команда и ясная гипотеза. Помогаем дойти до первых пользователей.',
  },
  {
    icon: Coins,
    stage: 'Seed',
    check: '$250K — $2M',
    text: 'Подключаемся, когда продукт нашёл первых клиентов и нужно превратить спрос в повторяемую модель.',
  },
  {
    icon: LineChart,
    stage: 'Series A и дальше',
    check: '$2M — $10M',
    text: 'Поддерживаем портфель на масштабировании и приводим соинвесторов из своей сети.',
  },
]

const focus = [
  'ИИ и данные',
  'Финтех',
  'B2B SaaS',
  'Климатические технологии',
  'Deep tech',
  'Цифровое здоровье',
]

export default function Investing() {
  return (
    <section id="investing" className="scroll-mt-28 px-6 md:px-12 lg:px-16 py-24 md:py-32">
      <SectionHeader
        index="02"
        label="Инвестиции"
        title="Мы заходим рано и остаёмся надолго."
        description="Решение по сделке — за две недели, без бесконечных комитетов. Дальше работаем как часть команды: от найма первых людей до подготовки следующего раунда."
      />

      <div className="grid md:grid-cols-3 gap-4 mt-14">
        {stages.map((item, i) => {
          const Icon = item.icon
          return (
            <Reveal key={item.stage} delay={i * 100}>
              <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full flex flex-col">
                <Icon size={24} className="text-white" strokeWidth={1.5} />
                <h3 className="text-xl md:text-2xl font-light mt-6">{item.stage}</h3>
                <div className="text-sm text-gray-400 mt-1">{item.check}</div>
                <p className="text-base text-gray-300 mt-4">{item.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={120}>
        <div className="liquid-glass border border-white/20 rounded-xl p-8 mt-4 flex flex-col lg:flex-row lg:items-center gap-6 lg:justify-between">
          <div>
            <h3 className="text-lg font-light">Фокус по направлениям</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {focus.map((tag) => (
                <span
                  key={tag}
                  className="border border-white/20 rounded-lg px-4 py-1.5 text-sm text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('chat')}
            className="bg-white text-black px-8 py-3 rounded-lg font-medium transition-colors hover:bg-gray-100 shrink-0"
          >
            Прислать питч
          </button>
        </div>
      </Reveal>
    </section>
  )
}

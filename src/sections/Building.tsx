import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import { scrollToSection } from '../lib/scroll'

const steps = [
  {
    num: '01',
    title: 'Исследование',
    text: 'Две недели на рынок, интервью с пользователями и честный ответ, стоит ли вообще это строить.',
  },
  {
    num: '02',
    title: 'Прототип',
    text: 'Кликабельный продукт за месяц. Проверяем спрос на реальных людях, а не на слайдах.',
  },
  {
    num: '03',
    title: 'Инженерия',
    text: 'Собираем production-версию: архитектура, интеграции, аналитика и всё, что нужно для роста.',
  },
  {
    num: '04',
    title: 'Запуск и рост',
    text: 'Выводим на рынок, настраиваем метрики и передаём продукт вашей команде.',
  },
]

const capabilities = [
  'Продуктовая стратегия',
  'UX и интерфейсы',
  'Фронтенд и бэкенд',
  'Мобильные приложения',
  'Инфраструктура и DevOps',
  'Внедрение ИИ',
]

export default function Building() {
  return (
    <section id="building" className="scroll-mt-28 px-6 md:px-12 lg:px-16 py-24 md:py-32">
      <SectionHeader
        index="03"
        label="Разработка"
        title="Строим продукты вместе с основателями."
        description="Собственная студия из инженеров, дизайнеров и продакт-менеджеров. Работаем как ваша первая продуктовая команда, пока вы не соберёте собственную."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
        {steps.map((step, i) => (
          <Reveal key={step.num} delay={i * 100}>
            <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full">
              <div className="text-sm text-gray-400 tracking-widest">{step.num}</div>
              <h3 className="text-xl md:text-2xl font-light mt-6">{step.title}</h3>
              <p className="text-base text-gray-300 mt-3">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-4">
        <Reveal>
          <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full">
            <h3 className="text-lg font-light">Что умеем</h3>
            <ul className="mt-4 space-y-3">
              {capabilities.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-300">
                  <span className="h-px w-6 bg-white/30 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full flex flex-col justify-between gap-8">
            <div>
              <h3
                className="text-2xl md:text-3xl font-normal"
                style={{ letterSpacing: '-0.04em' }}
              >
                От идеи до первой версии — 90 дней.
              </h3>
              <p className="text-base text-gray-300 mt-4">
                Фиксированный срок и фиксированная команда. Если укладываемся раньше, оставшееся время идёт на рост.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('chat')}
              className="border border-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors hover:bg-white hover:text-black self-start"
            >
              Обсудить проект
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

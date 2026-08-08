import { Compass, Handshake, Users } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'

const services = [
  {
    icon: Compass,
    title: 'Стратегия и позиционирование',
    text: 'Разбираем рынок, конкурентов и вашу историю. На выходе — понятное обещание, в которое верят клиенты и инвесторы.',
  },
  {
    icon: Handshake,
    title: 'Подготовка к раунду',
    text: 'Финансовая модель, дек, дата-рум и репетиции питчей. Знакомим с фондами из своей сети.',
  },
  {
    icon: Users,
    title: 'Команда и процессы',
    text: 'Помогаем нанять первых руководителей и выстроить ритм работы, который не ломается при росте.',
  },
]

const formats = [
  { title: 'Разовая сессия', text: '2 часа с партнёром по конкретному вопросу.' },
  { title: 'Спринт', text: '4 недели плотной работы над одной задачей.' },
  { title: 'Постоянное сопровождение', text: 'Ежемесячный формат для команд на масштабировании.' },
]

export default function Advisory() {
  return (
    <section id="advisory" className="scroll-mt-28 px-6 md:px-12 lg:px-16 py-24 md:py-32">
      <SectionHeader
        index="04"
        label="Консалтинг"
        title="Опыт, который экономит годы."
        description="Мы уже проходили этот путь — с ошибками и выводами. Делимся ими, чтобы вы не повторяли их за свой счёт."
      />

      <div className="grid md:grid-cols-3 gap-4 mt-14">
        {services.map((item, i) => {
          const Icon = item.icon
          return (
            <Reveal key={item.title} delay={i * 100}>
              <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full">
                <Icon size={24} className="text-white" strokeWidth={1.5} />
                <h3 className="text-xl md:text-2xl font-light mt-6">{item.title}</h3>
                <p className="text-base text-gray-300 mt-4">{item.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {formats.map((item, i) => (
          <Reveal key={item.title} delay={i * 80}>
            <div className="liquid-glass border border-white/20 rounded-xl px-6 py-6 h-full">
              <h4 className="text-base font-medium">{item.title}</h4>
              <p className="text-sm text-gray-300 mt-2">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

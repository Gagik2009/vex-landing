import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'

const stats = [
  { value: '12', label: 'лет на рынке' },
  { value: '48', label: 'компаний в портфеле' },
  { value: '$120M', label: 'под управлением' },
  { value: '9', label: 'стран присутствия' },
]

const timeline = [
  {
    year: '2014',
    title: 'Первая команда',
    text: 'Три человека, одна комната и убеждение, что хорошие продукты начинаются с людей.',
  },
  {
    year: '2018',
    title: 'Первый фонд',
    text: 'Собрали $15M и сделали двенадцать инвестиций на самой ранней стадии.',
  },
  {
    year: '2022',
    title: 'Студия разработки',
    text: 'Начали строить продукты вместе с основателями, а не только финансировать их.',
  },
  {
    year: '2026',
    title: 'Международная сеть',
    text: 'Команды в девяти странах и партнёрская программа для поздних стадий.',
  },
]

export default function Story() {
  return (
    <section id="story" className="scroll-mt-28 px-6 md:px-12 lg:px-16 py-24 md:py-32">
      <SectionHeader
        index="01"
        label="История"
        title="От первой идеи до глобальных ставок."
        description="VEX начинался как небольшая команда практиков. Сегодня это фонд, продуктовая студия и партнёрская сеть, которые работают как единый механизм."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 80}>
            <div className="liquid-glass border border-white/20 rounded-xl px-6 py-6 h-full">
              <div
                className="text-3xl md:text-4xl font-normal"
                style={{ letterSpacing: '-0.04em' }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-300 mt-2">{stat.label}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 border-t border-white/10">
        {timeline.map((item, i) => (
          <Reveal key={item.year} delay={i * 80}>
            <div className="grid md:grid-cols-[140px_1fr] gap-2 md:gap-8 py-8 border-b border-white/10">
              <div className="text-sm text-gray-400 tracking-widest">{item.year}</div>
              <div>
                <h3 className="text-xl md:text-2xl font-light">{item.title}</h3>
                <p className="text-base text-gray-300 mt-2 max-w-2xl">{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

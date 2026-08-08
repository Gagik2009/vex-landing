import { useState, type FormEvent } from 'react'
import { AlertCircle, Check, Clock, Loader2, Mail, MapPin } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import { submitLead } from '../lib/submitLead'

const topics = ['Инвестиции', 'Разработка', 'Консалтинг', 'Другое']

const contacts = [
  { icon: Mail, label: 'hello@vex.studio' },
  { icon: Clock, label: 'Отвечаем в течение 48 часов' },
  { icon: MapPin, label: 'Ереван / Лиссабон / Дубай' },
]

// Без .liquid-glass: этот класс задаёт border: none, и рамка фокуса была бы не видна
const inputClass =
  'w-full bg-black/40 backdrop-blur-[4px] border border-white/20 rounded-lg px-4 py-3 text-base text-white placeholder:text-gray-500 outline-none transition-colors focus:border-white/60 disabled:opacity-50'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const emptyForm = { name: '', email: '', company: '', message: '' }

export default function Chat() {
  const [form, setForm] = useState(emptyForm)
  const [topic, setTopic] = useState(topics[0])
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const sending = status === 'sending'

  const update = (field: keyof typeof emptyForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    setError('')

    try {
      await submitLead({ ...form, topic })
      setStatus('sent')
      setForm(emptyForm)
      setTopic(topics[0])
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'неизвестная ошибка')
    }
  }

  return (
    <section id="chat" className="scroll-mt-28 px-6 md:px-12 lg:px-16 py-24 md:py-32">
      <SectionHeader
        index="05"
        label="Начать чат"
        title="Расскажите о своём проекте."
        description="Опишите в двух абзацах, что вы строите и где нужна помощь. Читает партнёр, а не ассистент."
      />

      <div className="grid lg:grid-cols-[1fr_360px] gap-4 mt-14">
        <Reveal>
          <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full">
            {status === 'sent' ? (
              <div className="flex flex-col items-start justify-center h-full min-h-[380px]">
                <div className="liquid-glass border border-white/20 rounded-full p-3">
                  <Check size={24} strokeWidth={1.5} />
                </div>
                <h3
                  className="text-2xl md:text-3xl font-normal mt-6"
                  style={{ letterSpacing: '-0.04em' }}
                >
                  Спасибо, сообщение отправлено.
                </h3>
                <p className="text-base text-gray-300 mt-3 max-w-md">
                  Заявка записана, мы ответим на указанную почту в течение двух рабочих дней.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="border border-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors hover:bg-white hover:text-black mt-8"
                >
                  Написать ещё раз
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-2">
                    <span className="text-sm text-gray-300">Имя</span>
                    <input
                      type="text"
                      required
                      disabled={sending}
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Как к вам обращаться"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-sm text-gray-300">Email</span>
                    <input
                      type="email"
                      required
                      disabled={sending}
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-sm text-gray-300">Компания или проект</span>
                  <input
                    type="text"
                    disabled={sending}
                    value={form.company}
                    onChange={update('company')}
                    placeholder="Название и ссылка, если есть"
                    className={inputClass}
                  />
                </label>

                <div className="flex flex-col gap-2">
                  <span className="text-sm text-gray-300">Тема обращения</span>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((item) => (
                      <button
                        key={item}
                        type="button"
                        disabled={sending}
                        onClick={() => setTopic(item)}
                        className={`rounded-lg px-4 py-2 text-sm transition-colors border disabled:opacity-50 ${
                          topic === item
                            ? 'bg-white text-black border-white'
                            : 'border-white/20 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-sm text-gray-300">Сообщение</span>
                  <textarea
                    required
                    rows={5}
                    disabled={sending}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Что вы строите и в чём нужна помощь"
                    className={`${inputClass} resize-none`}
                  />
                </label>

                {status === 'error' && (
                  <div className="flex items-start gap-3 border border-white/20 rounded-lg px-4 py-3 text-sm text-gray-300">
                    <AlertCircle size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-white" />
                    <span>
                      Не удалось отправить: {error}. Попробуйте ещё раз или напишите на hello@vex.studio.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="bg-white text-black px-8 py-3 rounded-lg font-medium transition-colors hover:bg-gray-100 self-start mt-2 inline-flex items-center gap-2 disabled:opacity-60"
                >
                  {sending && <Loader2 size={18} className="animate-spin" />}
                  {sending ? 'Отправляем...' : 'Отправить сообщение'}
                </button>
              </form>
            )}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full flex flex-col justify-between gap-8">
            <div>
              <h3 className="text-lg font-light">Контакты</h3>
              <ul className="mt-6 space-y-4">
                {contacts.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.label} className="flex items-start gap-3 text-gray-300">
                      <Icon size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-white" />
                      <span className="text-sm">{item.label}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            <p className="text-sm text-gray-400">
              Если вы основатель на ранней стадии, просто напишите пару абзацев своими словами. Формальный дек не обязателен.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import AnimatedHeading from './AnimatedHeading'
import FadeIn from './FadeIn'
import { scrollToSection } from '../lib/scroll'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4'

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-black text-white">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-12 lg:pb-16">
          <div className="lg:grid lg:grid-cols-2 lg:items-end">
            {/* Левая колонка */}
            <div>
              <AnimatedHeading
                text={'Формируем завтрашний день\nс видением и действием.'}
                delay={200}
                charDelay={30}
                duration={500}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4"
                style={{ letterSpacing: '-0.04em' }}
              />

              <FadeIn delay={800} duration={1000}>
                <p className="text-base md:text-lg text-gray-300 mb-5">
                  Мы поддерживаем визионеров и создаём проекты, которые определяют будущее.
                </p>
              </FadeIn>

              <FadeIn delay={1200} duration={1000}>
                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('chat')}
                    className="bg-white text-black px-8 py-3 rounded-lg font-medium transition-colors hover:bg-gray-100"
                  >
                    Начать чат
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('story')}
                    className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors hover:bg-white hover:text-black"
                  >
                    Узнать больше
                  </button>
                </div>
              </FadeIn>
            </div>

            {/* Правая колонка */}
            <div className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0">
              <FadeIn delay={1400} duration={1000}>
                <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                  <p className="text-lg md:text-xl lg:text-2xl font-light">
                    Инвестиции. Разработка. Консалтинг.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

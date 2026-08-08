import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Advisory from './sections/Advisory'
import Building from './sections/Building'
import Chat from './sections/Chat'
import Footer from './sections/Footer'
import Investing from './sections/Investing'
import Story from './sections/Story'

export default function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Investing />
        <Building />
        <Advisory />
        <Chat />
      </main>
      <Footer />
    </div>
  )
}

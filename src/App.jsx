import Preloader from './components/Preloader'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Subscribe from './components/Subscribe'
import Footer from './components/Footer'

function App() {
  return (
    <>
      {/* Cinematic preloader — lifts away after 3s */}
      <Preloader />

      {/* Main site — always rendered with CSS animations */}
      <main>
        <Hero />
        <Countdown />
        <Subscribe />
        <Footer />
      </main>
    </>
  )
}

export default App

import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Expertise from './components/Expertise'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import { ScrollProgress, BackToTop, WhatsAppFab } from './components/ui'
import { profile } from './data/content'

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main>
        <Hero /><Marquee /><About /><Experience /><Skills /><Expertise /><Education /><Contact />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppFab href={profile.whatsapp} />
    </>
  )
}

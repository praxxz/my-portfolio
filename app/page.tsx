import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Capabilities from './sections/Capabilities'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function Home() {
  return (
    <main className="relative bg-obsidian min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Capabilities />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}

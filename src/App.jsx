import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Capabilities from './components/Capabilities'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="relative bg-ink-950 text-bone-50 min-h-screen overflow-x-hidden">
      <div className="grain" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Capabilities />
        <Contact />
      </main>
    </div>
  )
}

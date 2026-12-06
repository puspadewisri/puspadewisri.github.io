import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Expertise from './components/Expertise'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Results from './components/Results'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Expertise />
        <Results />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

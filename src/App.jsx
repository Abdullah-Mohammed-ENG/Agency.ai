import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedCompanies from './components/TrustedCompanies'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-[#475569] transition-colors duration-200 dark:bg-[#0B0F19] dark:text-[#CBD5E1]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <TrustedCompanies />
        <Services theme={theme} />
        <Portfolio />
        <Team />
        <Contact />
      </main>
      <Footer theme={theme} />
    </div>
  )
}

export default App

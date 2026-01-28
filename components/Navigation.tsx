'use client'

import { useState, useEffect } from 'react'

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'projects', 'skills', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-primary-bg/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <div className="text-2xl font-jetbrains font-semibold text-accent-primary">
          &lt;MH/&gt;
        </div>
        
        <ul className="flex gap-8">
          {['Home', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`font-medium transition-colors relative group ${
                  activeSection === item.toLowerCase()
                    ? 'text-accent-primary'
                    : 'text-text-secondary hover:text-accent-primary'
                }`}
              >
                {item}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-primary transition-all ${
                  activeSection === item.toLowerCase() ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

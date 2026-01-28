'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center py-16">
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-jetbrains text-accent-gold text-sm uppercase tracking-[3px] mb-4"
        >
          Senior Software Engineer
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-7xl font-black leading-tight mb-6 gradient-text"
        >
          Mehedee Hasan
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl text-text-secondary mb-8 font-light"
        >
          .NET Specialist | Full-Stack Developer
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg text-text-secondary leading-relaxed mb-12 max-w-3xl"
        >
          Transforming complex business challenges into elegant software solutions. With 4+ years of expertise in .NET ecosystem, I build scalable, high-performance applications that drive operational efficiency and deliver measurable business impact.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex gap-6"
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="px-10 py-4 bg-accent-primary text-white font-semibold rounded-lg border-2 border-accent-primary hover:bg-transparent transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(59,130,246,0.3)]"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-10 py-4 bg-transparent text-text-primary font-semibold rounded-lg border-2 border-border hover:border-accent-primary hover:text-accent-primary transition-all hover:-translate-y-1"
          >
            Get in Touch
          </button>
        </motion.div>
      </div>
    </section>
  )
}

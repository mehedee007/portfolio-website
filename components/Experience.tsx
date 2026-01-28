'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    date: 'September 2025 – Present',
    title: 'Software Engineer',
    company: 'Innospace Infotech Ltd',
    location: 'Dhaka, Bangladesh',
    description: 'Leading development initiatives and architecting scalable solutions for enterprise clients.',
    achievements: [],
  },
  {
    date: 'February 2022 – August 2025',
    title: 'Software Developer',
    company: 'Naturub Accessories BD Plc',
    location: 'Chittagong',
    description: '',
    achievements: [
      'Led development of a Compliance Management System using .NET Core and SQL Server, reducing assessment time by 50%',
      'Engineered a Testing Lab System with integrated workflows, cutting test request processing time by 25% and reducing paperwork by 40%',
      'Automated scrap material tracking through an IoT-enabled system, reducing manual errors by 80% and cutting paperwork by 90%',
      'Designed a KPI Management System, automating monthly performance reviews and improving incentive allocation efficiency by 20%',
      'Streamlined inventory module using QR/barcode technology with ASP.NET, cutting stock evaluation time by 90%',
    ],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" className="py-32">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <div className="font-jetbrains text-accent-primary text-sm uppercase tracking-[3px] mb-4">
          Career Journey
        </div>
        <h2 className="font-playfair text-6xl font-black text-text-primary mb-4">
          Professional Experience
        </h2>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Building enterprise solutions that transform business operations
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto relative">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border hidden lg:block" />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`mb-16 relative ${
              index % 2 === 0 ? 'lg:pr-[55%]' : 'lg:pl-[55%] lg:text-right'
            }`}
          >
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-accent-primary rounded-full border-4 border-primary-bg shadow-[0_0_20px_rgba(59,130,246,0.6)] z-10 hidden lg:block" />

            <div className="bg-primary-card p-8 rounded-xl border border-border hover:border-accent-primary transition-all hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)]">
              <div className="font-jetbrains text-accent-gold text-sm mb-2">
                {exp.date}
              </div>
              <h3 className="text-2xl font-semibold text-text-primary mb-2">
                {exp.title}
              </h3>
              <div className="text-accent-primary font-semibold mb-4">
                {exp.company} | {exp.location}
              </div>
              {exp.description && (
                <p className="text-text-secondary leading-relaxed mb-4">
                  {exp.description}
                </p>
              )}
              {exp.achievements.length > 0 && (
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-text-secondary leading-relaxed pl-6 relative">
                      <span className="absolute left-0 text-accent-primary font-bold">▹</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

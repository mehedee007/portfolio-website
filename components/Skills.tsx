'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skillCategories = [
  {
    title: 'Backend & Frameworks',
    skills: ['.NET Core', 'ASP.NET MVC', 'Entity Framework', 'C#', 'Web API'],
  },
  {
    title: 'Frontend Technologies',
    skills: ['ReactJS', 'Angular', 'HTML5', 'CSS3', 'jQuery', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    skills: ['SQL Server', 'MongoDB', 'Oracle', 'PostgreSQL'],
  },
  {
    title: 'Reporting & Tools',
    skills: ['SSRS', 'Crystal Report', 'Git', 'Azure DevOps'],
  },
  {
    title: 'Development Practices',
    skills: ['Agile Methodologies', 'Problem Solving', 'Team Collaboration', 'Code Review'],
  },
  {
    title: 'Specialized Systems',
    skills: ['IoT Integration', 'QR/Barcode Systems', 'Real-time Data', 'Workflow Automation'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="py-32">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <div className="font-jetbrains text-accent-primary text-sm uppercase tracking-[3px] mb-4">
          Technical Expertise
        </div>
        <h2 className="font-playfair text-6xl font-black text-text-primary mb-4">
          Skills & Technologies
        </h2>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Comprehensive technology stack for modern software development
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="bg-primary-card p-8 rounded-xl border border-border hover:border-accent-primary hover:-translate-y-2 transition-all"
          >
            <h3 className="font-jetbrains text-xl text-accent-primary mb-6">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="text-text-secondary px-4 py-2 bg-white/5 rounded-md hover:bg-accent-primary/10 hover:text-accent-secondary transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

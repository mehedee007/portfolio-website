'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const projects = [
  {
    icon: '🛡️',
    title: 'Compliance Management System',
    description: 'Developed a centralized system to manage HRP, environmental, and quality control compliance tasks. Enabled targeted assessments, reducing non-compliance incidents by 20%.',
    tech: ['.NET Core', 'SQL Server', 'ASP.NET MVC', 'SSRS'],
    stats: [
      { value: '50%', label: 'Time Reduced' },
      { value: '20%', label: 'Fewer Incidents' },
    ],
    gradient: 'gradient-1',
  },
  {
    icon: '🔬',
    title: 'Testing Lab System',
    description: 'Built a comprehensive workflow system integrating test requests, assignments, and external lab management, reducing approval delays by 30% and paperwork by 40%.',
    tech: ['.NET Core', 'Entity Framework', 'SQL Server', 'Crystal Report'],
    stats: [
      { value: '30%', label: 'Faster Approvals' },
      { value: '40%', label: 'Less Paperwork' },
    ],
    gradient: 'gradient-2',
  },
  {
    icon: '📊',
    title: 'KPI Management System',
    description: 'Created a role-based KPI assignment system, enabling performance-based incentive reviews and improving transparency in evaluations, with 100% transparent evaluation process.',
    tech: ['ASP.NET MVC', 'C#', 'SQL Server', 'SSRS'],
    stats: [
      { value: '20%', label: 'More Efficient' },
      { value: '100%', label: 'Transparent' },
    ],
    gradient: 'gradient-3',
  },
  {
    icon: '⚖️',
    title: 'IoT Scrap Material Tracking',
    description: 'Automated real-time data integration from weight scales to track and manage inventory, saving 50+ hours monthly in manual data entry and reducing errors by 80%.',
    tech: ['.NET Core', 'IoT Integration', 'SQL Server', 'Real-time Data'],
    stats: [
      { value: '80%', label: 'Fewer Errors' },
      { value: '50+', label: 'Hours Saved' },
    ],
    gradient: 'gradient-1',
  },
  {
    icon: '🏪',
    title: 'One Store Management',
    description: 'Fully streamlined store management process including Stock, Receive, Issue, and Stock Counting using QR codes and barcodes, cutting evaluation time by 90%.',
    tech: ['ASP.NET', 'QR/Barcode', 'SQL Server', 'Inventory'],
    stats: [
      { value: '90%', label: 'Faster Stock Check' },
      { value: '100%', label: 'Digital Process' },
    ],
    gradient: 'gradient-2',
  },
  {
    icon: '📈',
    title: 'Managerial Information System (MIS)',
    description: 'Implemented comprehensive system to summarize key areas of different company sections in one place on a single dashboard for executive decision-making.',
    tech: ['.NET Core', 'Dashboard', 'SQL Server', 'SSRS'],
    stats: [
      { value: 'Single', label: 'Dashboard' },
      { value: 'Real-time', label: 'Data Insights' },
    ],
    gradient: 'gradient-3',
  },
]

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="py-32">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <div className="font-jetbrains text-accent-primary text-sm uppercase tracking-[3px] mb-4">
          Portfolio
        </div>
        <h2 className="font-playfair text-6xl font-black text-text-primary mb-4">
          Featured Projects
        </h2>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Enterprise solutions delivering measurable business impact
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="bg-primary-card rounded-xl border border-border overflow-hidden relative group hover:-translate-y-3 hover:border-accent-primary transition-all hover:shadow-[0_20px_50px_rgba(59,130,246,0.2)]"
          >
            <div className={`absolute top-0 left-0 w-full h-1 ${project.gradient} scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
            
            <div className="p-8">
              <div className={`w-12 h-12 ${project.gradient} rounded-lg flex items-center justify-center text-2xl mb-6`}>
                {project.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                {project.title}
              </h3>
              
              <p className="text-text-secondary leading-relaxed mb-6">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="font-jetbrains text-xs px-3 py-2 bg-accent-primary/10 text-accent-secondary rounded border border-accent-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
                {project.stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-bold text-accent-primary">
                      {stat.value}
                    </div>
                    <div className="text-sm text-text-secondary mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

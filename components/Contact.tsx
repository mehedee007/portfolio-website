'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: 'mehedee.cu.soc@gmail.com',
    link: 'mailto:mehedee.cu.soc@gmail.com',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '+880 1676651053',
    link: 'tel:+8801676651053',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'CDA, Chittagong, Bangladesh',
    link: null,
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/mehedee007',
    link: 'https://linkedin.com/in/mehedee007',
  },
]

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="contact" className="py-32">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <div className="font-jetbrains text-accent-primary text-sm uppercase tracking-[3px] mb-4">
          Get In Touch
        </div>
        <h2 className="font-playfair text-6xl font-black text-text-primary mb-4">
          Let&apos;s Connect
        </h2>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Open to exciting opportunities and collaborations
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactInfo.map((info, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="bg-primary-card p-8 rounded-xl border border-border hover:border-accent-primary hover:-translate-y-2 transition-all text-center"
          >
            <div className="text-4xl mb-4">{info.icon}</div>
            <div className="text-sm text-text-secondary mb-2">{info.label}</div>
            {info.link ? (
              <a
                href={info.link}
                target={info.link.startsWith('http') ? '_blank' : undefined}
                rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-accent-primary font-semibold hover:text-accent-secondary transition-colors break-words"
              >
                {info.value}
              </a>
            ) : (
              <div className="text-text-primary font-semibold break-words">
                {info.value}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

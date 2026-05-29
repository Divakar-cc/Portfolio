import AnimatedPage from '../components/AnimatedPage'
import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'Python Developer Intern',
    company: 'Tech Solutions Inc.',
    period: 'Jan 2025 – Present',
    desc: 'Building REST APIs with Django REST Framework, optimizing database queries, and writing automated test suites.',
  },
  {
    role: 'Freelance Developer',
    company: 'Self-Employed',
    period: 'Jun 2024 – Dec 2024',
    desc: 'Developed custom web applications and automation scripts for small businesses using Python and Flask.',
  },
  {
    role: 'Open Source Contributor',
    company: 'GitHub',
    period: '2023 – Present',
    desc: 'Contributed to several Python open-source projects including bug fixes, feature implementations, and documentation.',
  },
]

export default function Experience() {
  return (
    <AnimatedPage>
      <section className="experience-section">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Experience
        </motion.h1>
        <div className="timeline">
          {experiences.map((e, i) => (
            <motion.div
              className="timeline-item"
              key={e.role}
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="timeline-dot" />
              <div className="timeline-content">
                <span className="timeline-period">{e.period}</span>
                <h2>{e.role}</h2>
                <h3>{e.company}</h3>
                <p>{e.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </AnimatedPage>
  )
}

import AnimatedPage from '../components/AnimatedPage'
import { motion } from 'framer-motion'

const skills = [
  { name: 'Python', level: 95 },
  { name: 'Django / DRF', level: 90 },
  { name: 'FastAPI', level: 80 },
  { name: 'Flask', level: 75 },
  { name: 'React', level: 70 },
  { name: 'JavaScript / TypeScript', level: 70 },
  { name: 'PostgreSQL', level: 85 },
  { name: 'MongoDB', level: 70 },
  { name: 'Docker', level: 75 },
  { name: 'Git / GitHub', level: 85 },
  { name: 'Pandas / NumPy', level: 80 },
  { name: 'REST APIs', level: 90 },
]

export default function Skills() {
  return (
    <AnimatedPage>
      <section className="skills-section">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Skills
        </motion.h1>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <motion.div
              className="skill-item"
              key={s.name}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="skill-header">
                <span className="skill-name">{s.name}</span>
                <span className="skill-level">{s.level}%</span>
              </div>
              <div className="skill-bar-track">
                <motion.div
                  className="skill-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${s.level}%` }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </AnimatedPage>
  )
}

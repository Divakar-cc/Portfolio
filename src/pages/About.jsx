import AnimatedPage from '../components/AnimatedPage'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <AnimatedPage>
      <section className="about-section">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          About Me
        </motion.h1>
        <div className="about-grid">
          <motion.div
            className="about-card"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2>Who I Am</h2>
            <p>
              A passionate Python developer with experience building scalable
              web applications, RESTful APIs, and data-driven solutions. I love
              turning complex problems into simple, elegant code.
            </p>
          </motion.div>
          <motion.div
            className="about-card"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2>What I Do</h2>
            <p>
              Backend development with Django & FastAPI, data analysis with
              Pandas/NumPy, automation scripts, and full-stack projects using
              React on the frontend.
            </p>
          </motion.div>
          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2>My Philosophy</h2>
            <p>
              Clean code, continuous learning, and collaboration. I believe in
              writing maintainable software that makes a real impact.
            </p>
          </motion.div>
        </div>
      </section>
    </AnimatedPage>
  )
}

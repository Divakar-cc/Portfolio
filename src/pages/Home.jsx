import AnimatedPage from '../components/AnimatedPage'
import { motion } from 'framer-motion'
import ThreeScene from '../components/ThreeScene'

export default function Home() {
  return (
    <AnimatedPage>
      <ThreeScene />
      <section className="hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <motion.p
            className="greeting"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Divakar
          </motion.h1>
          <motion.h2
            className="subtitle"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Python Developer
          </motion.h2>
          <motion.p
            className="bio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            I build robust backends, data pipelines, and full-stack applications
            with Python, Django, and modern web technologies.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href="/projects" className="btn primary">View Projects</a>
            <a href="/contact" className="btn secondary">Contact Me</a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="code-block">
            <pre>{`def hello():
    return "Welcome!"`}</pre>
          </div>
        </motion.div>
      </section>
    </AnimatedPage>
  )
}

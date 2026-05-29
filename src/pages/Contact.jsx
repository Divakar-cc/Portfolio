import AnimatedPage from '../components/AnimatedPage'
import { motion } from 'framer-motion'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent! (Demo)')
  }

  return (
    <AnimatedPage>
      <section className="contact-section">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Get In Touch
        </motion.h1>
        <motion.p
          className="contact-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Have a project in mind? Let's work together.
        </motion.p>
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" required placeholder="Your name" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" required placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" required placeholder="Tell me about your project..." />
          </div>
          <motion.button
            type="submit"
            className="btn primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </motion.form>
        <motion.div
          className="contact-links"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <a href="mailto:divakar@example.com">divakar@example.com</a>
          <a href="https://github.com/divakar" target="_blank">GitHub</a>
          <a href="https://linkedin.com/in/divakar" target="_blank">LinkedIn</a>
        </motion.div>
      </section>
    </AnimatedPage>
  )
}

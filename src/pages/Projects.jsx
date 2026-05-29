import AnimatedPage from '../components/AnimatedPage'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import TicTacToe from '../games/TicTacToe'
import Snake from '../games/Snake'
import Memory from '../games/Memory'
import Calculator from '../games/Calculator'
import ToDo from '../games/ToDo'
import RockPaperScissors from '../games/RockPaperScissors'
import TypingTest from '../games/TypingTest'
import SimonSays from '../games/SimonSays'

const projects = [
  {
    title: 'Tic Tac Toe',
    tag: 'Basic',
    desc: 'Classic two-player Tic Tac Toe with win detection and draw handling. Clean UI with alternating turns and score tracking.',
    Game: TicTacToe,
  },
  {
    title: 'Calculator',
    tag: 'Basic',
    desc: 'Fully functional calculator with basic arithmetic, percentage, sign toggle, and error handling. Responsive button grid layout.',
    Game: Calculator,
  },
  {
    title: 'To-Do App',
    tag: 'Basic',
    desc: 'A minimalist task manager with add, toggle completion, and delete. Persistent state management with keyboard shortcut support.',
    Game: ToDo,
  },
  {
    title: 'Rock Paper Scissors',
    tag: 'Basic',
    desc: 'Play against the computer with real-time result feedback, win/loss/draw tracking, and emoji-based visual indicators.',
    Game: RockPaperScissors,
  },
  {
    title: 'Memory Card Game',
    tag: 'Intermediate',
    desc: 'Flip and match pairs of cards. Tracks moves, detects victory, and shuffles board on reset. Great for testing your memory!',
    Game: Memory,
  },
  {
    title: 'Snake Game',
    tag: 'Intermediate',
    desc: 'Classic snake game with keyboard controls. Eat food to grow and score. Collision detection with walls and self. Score tracking.',
    Game: Snake,
  },
  {
    title: 'Simon Says',
    tag: 'Intermediate',
    desc: 'Memory sequence game with colored buttons. Watch the pattern, repeat it, and progress through increasingly long sequences.',
    Game: SimonSays,
  },
  {
    title: 'Typing Test',
    tag: 'Advanced',
    desc: 'Measure your typing speed (WPM) and accuracy. Random sample texts with real-time character highlighting and results analysis.',
    Game: TypingTest,
  },
]

function GameModal({ project, onClose }) {
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <h2>{project.title}</h2>
          <span className="project-badge" style={{background:'var(--accent-glow)',color:'var(--accent)'}}>{project.tag}</span>
        </div>

        <p className="modal-desc">{project.desc}</p>

        <div style={{padding:'20px 0',borderTop:'1px solid var(--border)',marginTop:8}}>
          <project.Game />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <AnimatedPage>
      <section className="projects-section">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Projects
        </motion.h1>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.div
              className="project-card clickable"
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              onClick={() => setSelected(p)}
            >
              <div className="project-top">
                <h2>{p.title}</h2>
                <span className="project-badge">{p.tag}</span>
              </div>
              <p>{p.desc}</p>
              <div className="project-links">
                <span className="project-link">Click to play →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <GameModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </AnimatedPage>
  )
}

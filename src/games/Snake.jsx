import { useState, useEffect, useCallback } from 'react'

const SIZE = 20
const DIRECTIONS = [
  { x: 0, y: -1 }, { x: 0, y: 1 },
  { x: -1, y: 0 }, { x: 1, y: 0 },
]

export default function Snake() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }])
  const [food, setFood] = useState({ x: 15, y: 15 })
  const [dir, setDir] = useState({ x: 1, y: 0 })
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [started, setStarted] = useState(false)

  const spawnFood = useCallback(() => {
    const f = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) }
    setFood(f)
  }, [])

  const reset = () => {
    setSnake([{ x: 10, y: 10 }])
    setDir({ x: 1, y: 0 })
    setGameOver(false)
    setScore(0)
    setStarted(false)
    spawnFood()
  }

  useEffect(() => {
    if (!started || gameOver) return
    const id = setInterval(() => {
      setSnake(prev => {
        const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y }
        if (head.x < 0 || head.x >= SIZE || head.y < 0 || head.y >= SIZE) {
          setGameOver(true); return prev
        }
        if (prev.some(s => s.x === head.x && s.y === head.y)) {
          setGameOver(true); return prev
        }
        const ate = head.x === food.x && head.y === food.y
        if (ate) { setScore(s => s + 1); spawnFood() }
        return [head, ...prev.slice(0, ate ? prev.length : prev.length - 1)]
      })
    }, 120)
    return () => clearInterval(id)
  }, [dir, food, started, gameOver, spawnFood])

  useEffect(() => {
    const handler = (e) => {
      if (!started) { setStarted(true); return }
      const k = { ArrowUp: { x:0,y:-1 }, ArrowDown: { x:0,y:1 }, ArrowLeft: { x:-1,y:0 }, ArrowRight: { x:1,y:0 } }[e.key]
      if (k && (k.x !== -dir.x || k.y !== -dir.y)) setDir(k)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [dir, started])

  return (
    <div style={{textAlign:'center'}}>
      <h3 style={{marginBottom:8,color:'var(--text-heading)'}}>Score: {score}</h3>
      <p style={{fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:10}}>
        {!started ? 'Press any arrow key to start' : gameOver ? 'Game Over!' : 'Use arrow keys'}
      </p>
      <div style={{display:'grid',gridTemplateColumns:`repeat(${SIZE},16px)`,gap:1,justifyContent:'center',background:'var(--bg-elevated)',padding:4,borderRadius:8,border:'1px solid var(--border)'}}>
        {Array.from({length:SIZE*SIZE}).map((_,i) => {
          const x = i % SIZE, y = Math.floor(i / SIZE)
          const isSnake = snake.some(s => s.x === x && s.y === y)
          const isHead = snake[0]?.x === x && snake[0]?.y === y
          const isFood = food.x === x && food.y === y
          return <div key={i} style={{
            width:16,height:16,borderRadius:3,
            background: isHead ? 'var(--accent)' : isSnake ? 'var(--accent-secondary)' : isFood ? '#ef4444' : 'var(--bg-card)',
          }} />
        })}
      </div>
      {(gameOver || started) && <button onClick={reset} className="btn primary" style={{marginTop:12}}>Restart</button>}
    </div>
  )
}

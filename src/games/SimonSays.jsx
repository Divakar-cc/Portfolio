import { useState, useEffect, useCallback } from 'react'

const colors = ['#ef4444','#3b82f6','#10b981','#f59e0b']

export default function SimonSays() {
  const [seq, setSeq] = useState([])
  const [playerSeq, setPlayerSeq] = useState([])
  const [phase, setPhase] = useState('waiting')
  const [active, setActive] = useState(null)
  const [score, setScore] = useState(0)

  const nextRound = useCallback(() => {
    const next = Math.floor(Math.random() * 4)
    setSeq(prev => [...prev, next])
    setPlayerSeq([])
    setPhase('showing')
  }, [])

  const start = () => {
    setSeq([]); setPlayerSeq([]); setScore(0); setPhase('showing')
    setTimeout(() => nextRound(), 300)
  }

  useEffect(() => {
    if (phase !== 'showing' || seq.length === 0) return
    let i = 0
    const id = setInterval(() => {
      setActive(seq[i])
      setTimeout(() => setActive(null), 400)
      i++
      if (i >= seq.length) { clearInterval(id); setPhase('playing') }
    }, 600)
    return () => clearInterval(id)
  }, [seq, phase])

  const click = (i) => {
    if (phase !== 'playing') return
    setActive(i)
    setTimeout(() => setActive(null), 200)
    const next = [...playerSeq, i]
    setPlayerSeq(next)
    if (next[next.length-1] !== seq[next.length-1]) {
      setPhase('lost'); return
    }
    if (next.length === seq.length) {
      setScore(s => s + 1)
      setTimeout(() => nextRound(), 600)
    }
  }

  return (
    <div style={{textAlign:'center'}}>
      <h3 style={{color:'var(--text-heading)',marginBottom:8}}>
        {phase === 'waiting' ? 'Simon Says' : phase === 'showing' ? 'Watch...' : phase === 'lost' ? `Game Over! Score: ${score}` : `Score: ${score}`}
      </h3>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,maxWidth:200,margin:'0 auto 16px'}}>
        {colors.map((c,i) => (
          <button key={i} onClick={() => click(i)}
            style={{
              width:90,height:90,borderRadius:12,border:'2px solid var(--border)',cursor:'pointer',
              background: active === i ? c : 'var(--bg-elevated)',
              opacity: active === i ? 1 : 0.5,
              transition:'0.1s',
            }}
          />
        ))}
      </div>
      {phase === 'waiting' || phase === 'lost' ? (
        <button onClick={start} className="btn primary">{phase === 'lost' ? 'Play Again' : 'Start Game'}</button>
      ) : null}
    </div>
  )
}

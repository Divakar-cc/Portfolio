import { useState, useEffect } from 'react'

const emojis = ['🐍','🚀','🎮','💻','🐍','🚀','🎮','💻','🔥','⚡','🔥','⚡']

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Memory() {
  const [cards, setCards] = useState(() => shuffle([...emojis].map((e,i) => ({ id: i, emoji: e, flipped: false, matched: false }))))
  const [flipped, setFlipped] = useState([])
  const [moves, setMoves] = useState(0)

  useEffect(() => {
    if (flipped.length === 2) {
      const [a,b] = flipped
      if (cards[a].emoji === cards[b].emoji) {
        setCards(prev => prev.map((c,i) => i === a || i === b ? { ...c, matched: true } : c))
      }
      const id = setTimeout(() => setFlipped([]), 800)
      return () => clearTimeout(id)
    }
  }, [flipped, cards])

  const click = (i) => {
    if (flipped.length === 2 || cards[i].flipped || cards[i].matched) return
    setCards(prev => prev.map((c,j) => j === i ? { ...c, flipped: true } : c))
    setFlipped(prev => [...prev, i])
    setMoves(m => m + 1)
  }

  const reset = () => {
    setCards(shuffle([...emojis].map((e,i) => ({ id: i, emoji: e, flipped: false, matched: false }))))
    setFlipped([])
    setMoves(0)
  }

  const won = cards.every(c => c.matched)

  return (
    <div style={{textAlign:'center'}}>
      <h3 style={{marginBottom:6,color:'var(--text-heading)'}}>Moves: {moves} {won && '— You Won!'}</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,70px)',gap:8,justifyContent:'center'}}>
        {cards.map((c,i) => (
          <button key={c.id} onClick={() => click(i)}
            style={{
              width:70,height:70,borderRadius:10,fontSize:'1.5rem',
              background: c.matched ? 'var(--accent-glow)' : c.flipped ? 'var(--bg-card)' : 'var(--bg-elevated)',
              border: `2px solid ${c.matched ? 'var(--accent)' : 'var(--border)'}`,
              cursor:'pointer',transition:'0.15s',
            }}
          >{c.flipped || c.matched ? c.emoji : '?'}</button>
        ))}
      </div>
      <button onClick={reset} className="btn primary" style={{marginTop:16}}>New Game</button>
    </div>
  )
}

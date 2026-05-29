import { useState } from 'react'

const choices = ['Rock', 'Paper', 'Scissors']
const emojis = { Rock: '🪨', Paper: '📄', Scissors: '✂️' }
const beats = { Rock: 'Scissors', Paper: 'Rock', Scissors: 'Paper' }

export default function RockPaperScissors() {
  const [player, setPlayer] = useState(null)
  const [computer, setComputer] = useState(null)
  const [result, setResult] = useState('')
  const [score, setScore] = useState({ w:0, l:0, d:0 })

  const play = (p) => {
    const c = choices[Math.floor(Math.random() * 3)]
    setPlayer(p); setComputer(c)
    if (p === c) { setResult('Draw 🤝'); setScore(s => ({...s, d: s.d+1})) }
    else if (beats[p] === c) { setResult('You Win! 🎉'); setScore(s => ({...s, w: s.w+1})) }
    else { setResult('You Lose 😞'); setScore(s => ({...s, l: s.l+1})) }
  }

  return (
    <div style={{textAlign:'center'}}>
      <div style={{display:'flex',justifyContent:'center',gap:40,marginBottom:16}}>
        <div>
          <p style={{fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:4}}>Score</p>
          <p style={{color:'var(--text-heading)',fontWeight:700}}>W:{score.w} L:{score.l} D:{score.d}</p>
        </div>
      </div>
      {result && <h3 style={{color:'var(--text-heading)',marginBottom:16}}>{result}</h3>}
      {player && (
        <div style={{display:'flex',justifyContent:'center',gap:40,marginBottom:16}}>
          <div><p style={{fontSize:'2.5rem'}}>{emojis[player]}</p><p style={{color:'var(--accent)',fontWeight:600}}>You</p></div>
          <div><p style={{fontSize:'2.5rem'}}>{emojis[computer]}</p><p style={{color:'#ef4444',fontWeight:600}}>CPU</p></div>
        </div>
      )}
      <div style={{display:'flex',justifyContent:'center',gap:12}}>
        {choices.map(c => (
          <button key={c} onClick={() => play(c)}
            style={{
              padding:'12px 20px',borderRadius:10,fontSize:'1.1rem',fontWeight:600,
              border:'2px solid var(--border)',background:'var(--bg-elevated)',
              color:'var(--text-heading)',cursor:'pointer',transition:'0.15s',
            }}
          >{emojis[c]} {c}</button>
        ))}
      </div>
    </div>
  )
}

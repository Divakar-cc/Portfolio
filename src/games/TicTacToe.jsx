import { useState } from 'react'

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
]

function checkWinner(b) {
  for (const [a,c,d] of wins)
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]
  return b.every(Boolean) ? 'Draw' : null
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xTurn, setXTurn] = useState(true)
  const winner = checkWinner(board)

  const move = (i) => {
    if (board[i] || winner) return
    const next = [...board]
    next[i] = xTurn ? 'X' : 'O'
    setBoard(next)
    setXTurn(!xTurn)
  }

  const reset = () => { setBoard(Array(9).fill(null)); setXTurn(true) }

  return (
    <div style={{textAlign:'center'}}>
      <h3 style={{marginBottom:12,color:'var(--text-heading)'}}>
        {winner ? (winner === 'Draw' ? "It's a Draw!" : `${winner} Wins!`) : `${xTurn ? 'X' : 'O'}'s Turn`}
      </h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,80px)',gap:6,justifyContent:'center'}}>
        {board.map((c,i) => (
          <button key={i} onClick={() => move(i)}
            style={{
              width:80,height:80,fontSize:'2rem',fontWeight:700,
              background:'var(--bg-elevated)',border:'2px solid var(--border)',
              borderRadius:10,color:c === 'X' ? 'var(--accent)' : 'var(--accent-secondary)',
              cursor: winner ? 'default' : 'pointer',
            }}
          >{c}</button>
        ))}
      </div>
      <button onClick={reset} className="btn primary" style={{marginTop:16}}>New Game</button>
    </div>
  )
}

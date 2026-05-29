import { useState } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [prev, setPrev] = useState(null)
  const [op, setOp] = useState(null)
  const [reset, setReset] = useState(false)

  const press = (v) => {
    if (v === 'C') { setDisplay('0'); setPrev(null); setOp(null); return }
    if (v === '±') { setDisplay(d => String(-parseFloat(d))); return }
    if (v === '%') { setDisplay(d => String(parseFloat(d) / 100)); return }
    if (['+','-','×','÷'].includes(v)) {
      if (prev !== null && !reset) { compute() }
      setPrev(parseFloat(display))
      setOp(v); setReset(true)
      return
    }
    if (v === '=') { compute(); return }
    if (v === '.') {
      if (display.includes('.')) return
      setDisplay(d => reset ? '0.' : d + '.')
      if (reset) setReset(false)
      return
    }
    setDisplay(d => reset ? v : d === '0' ? v : d + v)
    if (reset) setReset(false)
  }

  const compute = () => {
    if (prev === null || !op) return
    const cur = parseFloat(display)
    const r = {
      '+': prev + cur, '-': prev - cur, '×': prev * cur, '÷': cur !== 0 ? prev / cur : 'Error',
    }[op]
    setDisplay(String(r ?? 'Error'))
    setPrev(null); setOp(null)
  }

  const btns = [
    ['C','±','%','÷'],
    ['7','8','9','×'],
    ['4','5','6','-'],
    ['1','2','3','+'],
    ['0','.','='],
  ]

  const isOp = (v) => ['+','-','×','÷'].includes(v)

  return (
    <div style={{maxWidth:300,margin:'0 auto'}}>
      <div style={{
        background:'var(--bg-elevated)',padding:'16px 20px',borderRadius:'12px 12px 0 0',
        fontSize:'2rem',fontWeight:700,color:'var(--text-heading)',
        textAlign:'right',fontFamily:'monospace',minHeight:60,
        border:'1px solid var(--border)',borderBottom:'none',
      }}>{display}</div>
      <div style={{display:'flex',flexDirection:'column',gap:6,padding:8,background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'0 0 12px 12px'}}>
        {btns.map((row,i) => (
          <div key={i} style={{display:'flex',gap:6}}>
            {row.map(b => (
              <button key={b} onClick={() => press(b)}
                style={{
                  flex: b === '0' ? 2 : 1, padding:'12px 0',borderRadius:8,fontSize:'1.1rem',
                  fontWeight:600,border:'1px solid var(--border)',
                  background: b === '=' ? 'var(--accent)' : isOp(b) ? 'var(--accent-glow)' : 'var(--bg-elevated)',
                  color: b === '=' ? '#fff' : isOp(b) ? 'var(--accent)' : 'var(--text-heading)',
                  cursor:'pointer',transition:'0.1s',
                }}
              >{b}</button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

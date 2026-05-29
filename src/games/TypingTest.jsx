import { useState, useEffect, useRef, useCallback } from 'react'

const sampleTexts = [
  'The quick brown fox jumps over the lazy dog. Programming is the art of telling a computer what to do. Practice makes perfect when learning to code.',
  'Python is a powerful programming language that is easy to learn and fun to use. Developers love its simple syntax and readable code structure.',
  'Building projects is the best way to learn web development. Start small then add features. Every expert was once a beginner who never gave up.',
  'React makes building user interfaces easy with reusable components. State management and hooks are essential concepts to master for modern web apps.',
]

export default function TypingTest() {
  const [text, setText] = useState('')
  const [input, setInput] = useState('')
  const [start, setStart] = useState(null)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [done, setDone] = useState(false)
  const inputRef = useRef()

  const init = useCallback(() => {
    setText(sampleTexts[Math.floor(Math.random() * sampleTexts.length)])
    setInput(''); setStart(null); setWpm(0); setAccuracy(100); setDone(false)
  }, [])

  useEffect(() => { init() }, [init])

  useEffect(() => {
    if (!start && input.length === 1) setStart(Date.now())
    if (start && input.length >= text.length) {
      const elapsed = (Date.now() - start) / 1000 / 60
      const words = input.split(' ').length
      setWpm(Math.round(words / elapsed))
      let correct = 0
      for (let i = 0; i < text.length; i++) if (text[i] === input[i]) correct++
      setAccuracy(Math.round((correct / text.length) * 100))
      setDone(true)
    }
  }, [input, start, text.length])

  const checkColor = (i) => {
    if (i >= input.length) return 'var(--text-muted)'
    return text[i] === input[i] ? 'var(--accent-secondary)' : '#ef4444'
  }

  if (done) return (
    <div style={{textAlign:'center'}}>
      <h3 style={{color:'var(--text-heading)',marginBottom:12}}>Results</h3>
      <div style={{display:'flex',justifyContent:'center',gap:40,marginBottom:16}}>
        <div><p style={{fontSize:'2rem',fontWeight:800,color:'var(--accent)'}}>{wpm}</p><p style={{color:'var(--text-muted)'}}>WPM</p></div>
        <div><p style={{fontSize:'2rem',fontWeight:800,color:'var(--accent-secondary)'}}>{accuracy}%</p><p style={{color:'var(--text-muted)'}}>Accuracy</p></div>
      </div>
      <button onClick={init} className="btn primary">Try Again</button>
    </div>
  )

  return (
    <div style={{maxWidth:500,margin:'0 auto'}}>
      <p style={{fontSize:'0.8rem',color:'var(--text-muted)',marginBottom:8}}>Type the text below:</p>
      <div style={{
        background:'var(--bg-elevated)',padding:16,borderRadius:10,
        border:'1px solid var(--border)',marginBottom:12,lineHeight:1.8,fontSize:'1.05rem',
        fontFamily:'monospace',minHeight:80,
      }}>
        {text.split('').map((c,i) => (
          <span key={i} style={{color: checkColor(i)}}>{c}</span>
        ))}
      </div>
      <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
        placeholder="Start typing here..."
        style={{
          width:'100%',padding:12,borderRadius:8,border:'1px solid var(--border)',
          background:'var(--bg-card)',color:'var(--text-heading)',fontSize:'1rem',
          fontFamily:'monospace',outline:'none',resize:'none',height:80,
        }}
      />
    </div>
  )
}

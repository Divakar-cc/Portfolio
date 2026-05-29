import { useState } from 'react'

export default function ToDo() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const add = () => {
    if (!input.trim()) return
    setTodos(prev => [...prev, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  const toggle = (id) => setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const remove = (id) => setTodos(prev => prev.filter(t => t.id !== id))

  return (
    <div style={{maxWidth:360,margin:'0 auto'}}>
      <div style={{display:'flex',gap:8,marginBottom:16}}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="Add a task..."
          style={{
            flex:1,padding:'10px 14px',borderRadius:8,border:'1px solid var(--border)',
            background:'var(--bg-elevated)',color:'var(--text-heading)',fontSize:'0.95rem',outline:'none',
          }}
        />
        <button onClick={add} className="btn primary" style={{padding:'10px 20px'}}>Add</button>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:6}}>
        {todos.map(t => (
          <div key={t.id} style={{
            display:'flex',alignItems:'center',gap:10,
            padding:'10px 14px',borderRadius:8,
            background:'var(--bg-elevated)',border:'1px solid var(--border)',
          }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)}
              style={{width:18,height:18,accentColor:'var(--accent)',cursor:'pointer'}} />
            <span style={{
              flex:1,color:'var(--text-heading)',
              textDecoration: t.done ? 'line-through' : 'none',
              opacity: t.done ? 0.5 : 1,
            }}>{t.text}</span>
            <button onClick={() => remove(t.id)}
              style={{background:'none',border:'none',color:'#ef4444',cursor:'pointer',fontSize:'1.1rem'}}>✕</button>
          </div>
        ))}
        {todos.length === 0 && <p style={{textAlign:'center',color:'var(--text-muted)',padding:20}}>No tasks yet. Add one above!</p>}
      </div>
    </div>
  )
}

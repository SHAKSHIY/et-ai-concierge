import { useState, useRef, useEffect } from 'react'
import { FLOW, REC_DB } from './data'
import { askConcierge } from './api'

function App() {
  const [messages, setMessages] = useState([])
  const [quickReplies, setQuickReplies] = useState([])
  const [inputVal, setInputVal] = useState('')
  const [stepIdx, setStepIdx] = useState(0)
  const [profile, setProfile] = useState({ type: null, exp: null, goal: null, risk: null })
  const [profilingDone, setProfilingDone] = useState(false)
  const [recs, setRecs] = useState([])
  const [loading, setLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState([])
  const msgsRef = useRef(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true
    setTimeout(() => {
      addBot(FLOW[0].question)
      setQuickReplies(FLOW[0].quick)
    }, 500)
  }, [])

  useEffect(() => {
    if (msgsRef.current) {
      msgsRef.current.scrollTop = msgsRef.current.scrollHeight
    }
  }, [messages, loading])

  function addBot(text) {
    setMessages(prev => [...prev, { role: 'bot', content: text }])
  }

  function addUser(text) {
    setMessages(prev => [...prev, { role: 'user', content: text }])
  }

  async function handleReply(text) {
    if (loading) return
    setQuickReplies([])
    addUser(text)

    if (!profilingDone && stepIdx < FLOW.length) {
      const step = FLOW[stepIdx]
      const mapped = step.map[text] || text
      const newProfile = { ...profile, [step.profile_key]: mapped }
      setProfile(newProfile)

      if (step.profile_key === 'type') {
        setRecs(REC_DB[mapped] || REC_DB["Wealth builder"])
      }

      const nextIdx = stepIdx + 1
      setStepIdx(nextIdx)
      setLoading(true)

      await delay(900)
      setLoading(false)

      if (nextIdx < FLOW.length) {
        addBot(FLOW[nextIdx].question)
        setQuickReplies(FLOW[nextIdx].quick)
      } else {
        setProfilingDone(true)
        const topRec = (REC_DB[newProfile.type] || REC_DB["Wealth builder"])[0].name
        addBot(`Perfect! I've built your personalized ET profile. Based on your goals, ${topRec} is your top match. I've mapped 3 products for you on the right. Ask me anything about ET — I'm your guide now.`)
        setQuickReplies(["Tell me about ET Prime", "Best SIP for beginners", "Tax saving options for me", "Upcoming ET events"])
        setChatHistory([])
      }
    } else {
      setLoading(true)
      const newHistory = [...chatHistory, { role: 'user', content: text }]
      try {
        const reply = await askConcierge(text, profile, chatHistory)
        addBot(reply)
        setChatHistory([...newHistory, { role: 'assistant', content: reply }])
        setQuickReplies(["Tell me more", "Show me alternatives", "How do I get started?", "What else matches my profile?"])
      } catch (e) {
        console.error(e)
        addBot("Sorry, I couldn't connect right now. Please check your API key in the .env file and try again.")
      }
      setLoading(false)
    }
  }

  function handleSend() {
    if (!inputVal.trim() || loading) return
    const val = inputVal.trim()
    setInputVal('')
    handleReply(val)
  }

  const progress = profilingDone ? 100 : (stepIdx / FLOW.length) * 100

  return (
    <div className="app">
      <div className="top-bar">
        <div className="logo-chip">ET</div>
        <div>
          <div className="top-title">AI Concierge</div>
          <div className="top-sub">Economic Times — your personal financial guide</div>
        </div>
        <div className="status-row">
          <div className="status-dot" />
          <span className="status-label">Online</span>
        </div>
      </div>

      <div className="layout">
        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-avatar">ET</div>
            <div>
              <div className="chat-name">ET Concierge</div>
              <div className="chat-sub">{profilingDone ? 'Profile complete — ask me anything' : 'Building your profile...'}</div>
            </div>
            <div className="prog-wrap">
              <div className="prog-label">{profilingDone ? 'Complete' : `Step ${stepIdx + 1} of ${FLOW.length}`}</div>
              <div className="prog-track">
                <div className="prog-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>

          <div className="messages" ref={msgsRef}>
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}>
                <div className="msg-av">{m.role === 'bot' ? 'ET' : 'You'}</div>
                <div className="bubble">{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className="msg bot">
                <div className="msg-av">ET</div>
                <div className="bubble">
                  <div className="typing">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            )}
          </div>

          {quickReplies.length > 0 && (
            <div className="quick-zone">
              {quickReplies.map(q => (
                <button key={q} className="qr-btn" onClick={() => handleReply(q)}>{q}</button>
              ))}
            </div>
          )}

          <div className="input-row">
            <input
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Type your reply..."
            />
            <button className="send-btn" onClick={handleSend}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="white">
                <path d="M1 1l12 6-12 6V8.5L9 7 1 5.5V1z"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="right-panel">
          <div className="panel-card">
            <div className="panel-head">Your profile</div>
            <div className="profile-grid">
              {[
                ['Investor type', profile.type],
                ['Goal', profile.goal],
                ['Experience', profile.exp],
                ['Risk appetite', profile.risk]
              ].map(([k, v]) => (
                <div key={k} className="profile-row">
                  <span className="p-key">{k}</span>
                  <span className={`p-val ${!v ? 'empty' : ''}`}>{v || '—'}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-head">Recommended for you</div>
            <div className="recs">
              {recs.length === 0 ? (
                <div className="recs-empty">Recommendations will appear as we learn about you...</div>
              ) : recs.map((r, i) => (
                <a key={r.name} href={r.url} target="_blank" rel="noreferrer" className={`rec-item ${i === 0 ? 'active' : ''}`}>
                  <div className="rec-icon" style={{ background: r.color }}>{r.icon}</div>
                  <div className="rec-body">
                    <div className="rec-name">{r.name}</div>
                    <div className="rec-reason">{r.reason}</div>
                  </div>
                  <span className="score-badge" style={{ background: r.color, color: r.tc }}>{r.score}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)) }

export default App
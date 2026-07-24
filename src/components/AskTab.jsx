import { useState } from 'react';
import Icon from './Icon.jsx';

// Simple keyword-scoring retrieval — simulates what a real embeddings +
// vector-search backend would do, entirely client-side for this prototype.
function retrieve(contract, question) {
  const toks = question.toLowerCase().match(/[a-z0-9]+/g) || [];
  let best = null, score = 0;
  for (const c of contract.clauses) {
    const hay = (c.title + ' ' + c.text + ' ' + c.plain).toLowerCase();
    let sc = 0;
    for (const t of toks) {
      if (t.length < 3) continue;
      if (c.kw.includes(t)) sc += 3;
      else if (hay.includes(t)) sc += 1;
    }
    if (sc > score) { score = sc; best = c; }
  }
  return score >= 2 ? best : null;
}

export default function AskTab({ contract }) {
  const [messages, setMessages] = useState([]);
  const [q, setQ] = useState('');
  const [thinking, setThinking] = useState(false);

  function ask(text) {
    const question = (text || '').trim();
    if (!question || thinking) return;
    setMessages(m => [...m, { role: 'u', text: question }]);
    setQ('');
    setThinking(true);
    setTimeout(() => {
      const clause = retrieve(contract, question);
      setMessages(m => [...m, clause ? { role: 'a', found: true, clause } : { role: 'a', found: false }]);
      setThinking(false);
    }, 650);
  }

  return (
    <div className="wrap">
      {messages.length === 0 && (
        <div className="chips">
          {contract.suggest.map(s => (
            <button key={s} className="chip" onClick={() => ask(s)}>{s}</button>
          ))}
        </div>
      )}
      <div className="thread">
        {messages.map((m, i) => {
          if (m.role === 'u') return <div key={i} className="msg u"><div className="bubble">{m.text}</div></div>;
          if (m.found === false) return (
            <div key={i} className="msg a"><div className="miss">
              <strong>I couldn’t find that in this contract.</strong> Try asking about renewal, liability, termination, payment, IP, or confidentiality.
            </div></div>
          );
          const c = m.clause;
          return (
            <div key={i} className="msg a"><div className="answer">
              <div className="txt">{c.plain}</div>
              <span className="cite"><Icon name="doc" size={13} /> {c.id} · {c.title}</span>
              <div className="src"><div className="lbl">Source clause</div><div className="quote">“{c.text}”</div></div>
            </div></div>
          );
        })}
        {thinking && <div className="msg a"><div className="thinking"><i /><i /><i /></div></div>}
      </div>
      <div className="askbar"><div className="askbox">
        <input placeholder="Ask about this contract…" value={q} disabled={thinking}
          onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && ask(q)} />
        <button className="send" disabled={thinking} onClick={() => ask(q)}><Icon name="send" size={15} /> Ask</button>
      </div></div>
    </div>
  );
}

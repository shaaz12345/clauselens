import { useState } from 'react';
import Icon from './Icon.jsx';
import { CONTRACTS } from '../data/contracts.js';

export default function IntakeScreen({ onPick, onPaste }) {
  const [paste, setPaste] = useState('');

  return (
    <div className="screen">
      <div className="intake">
        <div className="head">
          <div className="eyebrow">Step 1 · Choose a contract</div>
          <h1>What are we reviewing today?</h1>
          <p className="sub">Pick a sample agreement to index, or paste your own text below.</p>
        </div>
        <div className="grid3">
          {CONTRACTS.map(c => (
            <button key={c.id} className="doc" onClick={() => onPick(c)}>
              <span className="kind">{c.kind}</span>
              <span className="t">{c.title}</span>
              <span className="cp">{c.cp}</span>
              <span className="meta"><span>{c.clauses.length} clauses</span><span>Effective {c.effective}</span></span>
              <span className="go">Open &amp; index <Icon name="arrow" size={12} color="#A9701F" /></span>
            </button>
          ))}
        </div>
        <div className="drop">
          <Icon name="up" size={22} />
          <div style={{ flex: 1 }}>
            <div className="lbl">Paste your own contract</div>
            <div className="hint">Drop in any agreement text and ClauseLens will index it as a plain contract.</div>
          </div>
          <textarea placeholder="Paste contract text here…" value={paste} onChange={e => setPaste(e.target.value)} />
          <button className="btn btn-dark" onClick={() => onPaste(paste)}>Index text</button>
        </div>
      </div>
    </div>
  );
}

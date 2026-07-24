import { useState } from 'react';
import Icon from './Icon.jsx';

export default function LoginScreen({ onLogin }) {
  const [name, setName] = useState('');
  const [firm, setFirm] = useState('');
  const [err, setErr] = useState('');

  function submit() {
    if (!name.trim()) { setErr('Enter your name to continue.'); return; }
    onLogin({ name: name.trim(), firm: firm.trim() });
  }

  return (
    <div className="screen stage">
      <div className="panel">
        <div className="mark"><span className="tile"><Icon name="lens" size={19} color="#231400" /></span>
          <span className="name" style={{ color: 'var(--ink)' }}>ClauseLens</span></div>
        <div className="eyebrow">Contract intelligence</div>
        <h1>Read every contract with confidence.</h1>
        <p className="sub">Ask questions in plain English, catch risky clauses, and get a cited answer every time. Sign in to open your workspace.</p>
        <div className="field">
          <label className="fld" htmlFor="nm">Your name</label>
          <input id="nm" className="in" placeholder="e.g. Jordan Ellis" autoComplete="off"
            value={name} onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()} />
        </div>
        <div className="field">
          <label className="fld" htmlFor="fm">Firm or company</label>
          <input id="fm" className="in" placeholder="e.g. Acme Corp." autoComplete="off"
            value={firm} onChange={e => setFirm(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()} />
        </div>
        <div className="err">{err}</div>
        <button className="btn btn-primary btn-block" onClick={submit}>
          Enter workspace <Icon name="arrow" size={14} color="#231400" />
        </button>
        <p className="fineprint">Prototype · runs entirely in your browser. No data leaves this page.</p>
      </div>
    </div>
  );
}

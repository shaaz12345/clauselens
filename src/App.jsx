import { useEffect, useRef, useState } from 'react';
import LoginScreen from './components/LoginScreen.jsx';
import IntakeScreen from './components/IntakeScreen.jsx';
import IndexingScreen from './components/IndexingScreen.jsx';
import Workspace from './components/Workspace.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [contract, setContract] = useState(null);
  const [indexing, setIndexing] = useState(false);
  const [tab, setTab] = useState('ask');
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);

  function toast(msg) {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 2200);
  }

  function startIndex(c) {
    setContract(c);
    setTab('ask');
    setIndexing(true);
    setTimeout(() => { setIndexing(false); toast('Contract indexed — ready to ask.'); }, 1250);
  }

  function handlePaste(text) {
    if (!text.trim()) { toast('Paste some contract text first.'); return; }
    startIndex({
      id: 'custom', kind: 'Pasted document', title: 'Your pasted contract', cp: 'Uploaded text', effective: '—', term: '—',
      clauses: [{ id: '¶ 1', title: 'Pasted text', type: 'other', risk: 'low', text: text.slice(0, 400),
        plain: 'This is your pasted text. Sample contracts have full clause analysis; pasted text is indexed as a single block for this prototype.',
        kw: text.toLowerCase().match(/[a-z]{4,}/g) || [] }],
      dates: [{ ic: 'cal', l: 'Effective date', v: '—' }],
      obs: [{ who: '—', t: 'Obligations are extracted from the sample contracts in this prototype.' }],
      suggest: ['What does this text say?'],
    });
  }

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  let body;
  if (!user) body = <LoginScreen onLogin={setUser} />;
  else if (indexing) body = <IndexingScreen contract={contract} />;
  else if (!contract) body = <IntakeScreen onPick={startIndex} onPaste={handlePaste} />;
  else body = (
    <Workspace contract={contract} user={user} tab={tab} onTab={setTab}
      onChange={() => setContract(null)} toast={toast} />
  );

  return (
    <div className="app">
      {body}
      <Toast message={toastMsg} />
    </div>
  );
}

import Icon from './Icon.jsx';

const NAV = [
  { id: 'ask', icon: 'ask', label: 'Ask' },
  { id: 'risk', icon: 'shield', label: 'Risk radar' },
  { id: 'dates', icon: 'cal', label: 'Key dates' },
  { id: 'summary', icon: 'doc', label: 'Summary' },
];

function initials(n) {
  return n.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'U';
}

export default function Sidebar({ contract, tab, onTab, onChange, user }) {
  return (
    <aside className="rail">
      <div className="mark"><span className="tile"><Icon name="lens" size={19} color="#231400" /></span><span className="name">ClauseLens</span></div>
      <div className="ctx">
        <div className="k">Active contract</div>
        <div className="t">{contract.title}</div>
        <div className="cp">{contract.cp}</div>
        <button onClick={onChange}>Change contract</button>
      </div>
      <nav className="nav">
        {NAV.map(n => (
          <button key={n.id} className={tab === n.id ? 'on' : ''} onClick={() => onTab(n.id)}>
            <Icon name={n.icon} /> <span>{n.label}</span>
          </button>
        ))}
      </nav>
      <div className="who">
        <span className="av">{initials(user.name)}</span>
        <span><span className="nm">{user.name}</span><br /><span className="fm">{user.firm || '—'}</span></span>
      </div>
    </aside>
  );
}

import { evalRisk } from '../data/contracts.js';

export default function RiskTab({ contract }) {
  const rows = evalRisk(contract);
  const risky = rows.filter(r => r.cls === 'b-risk').length;
  const review = rows.filter(r => r.cls === 'b-review').length;
  const ok = rows.filter(r => r.cls === 'b-ok').length;

  return (
    <div className="wrap">
      <div className="rsummary">
        <div className="rstat"><div className="num" style={{ color: 'var(--red)' }}>{risky}</div><div className="lab">Need review</div></div>
        <div className="rstat"><div className="num" style={{ color: 'var(--amberd)' }}>{review}</div><div className="lab">Worth a look</div></div>
        <div className="rstat"><div className="num" style={{ color: 'var(--green)' }}>{ok}</div><div className="lab">Looks standard</div></div>
      </div>
      <div className="rgrid">
        {rows.map(r => (
          <div key={r.label} className="rcard">
            <div className="rhead"><span className="n">{r.label}</span><span className={`badge ${r.cls}`}>{r.status}</span></div>
            <div className="note">{r.note}</div>
            <div className="ref">{r.ref}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

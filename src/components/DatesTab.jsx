import Icon from './Icon.jsx';

export default function DatesTab({ contract }) {
  return (
    <div className="wrap">
      <div className="dcard">
        {contract.dates.map(d => (
          <div key={d.l} className="drow">
            <span className="ic"><Icon name={d.ic} size={16} /></span>
            <span className="l">{d.l}</span>
            <span className="v">{d.v}</span>
          </div>
        ))}
      </div>
      <div className="sect-h">Obligations</div>
      <div>
        {contract.obs.map((o, i) => (
          <div key={i} className="ob"><span className="who">{o.who}</span><span>{o.t}</span></div>
        ))}
      </div>
    </div>
  );
}

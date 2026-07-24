import Sidebar from './Sidebar.jsx';
import AskTab from './AskTab.jsx';
import RiskTab from './RiskTab.jsx';
import DatesTab from './DatesTab.jsx';
import SummaryTab from './SummaryTab.jsx';

const TITLES = {
  ask: ['Ask', 'Ask about this contract'],
  risk: ['Risk radar', 'Six clauses that matter'],
  dates: ['Key dates', 'Dates & obligations'],
  summary: ['Summary', 'Plain-English summary'],
};

export default function Workspace({ contract, user, tab, onTab, onChange, toast }) {
  const [eyebrow, heading] = TITLES[tab];

  return (
    <div className="ws">
      <Sidebar contract={contract} tab={tab} onTab={onTab} onChange={onChange} user={user} />
      <div className="main">
        <div className="topbar">
          <div className="title"><span className="eyebrow">{eyebrow}</span><h2>{heading}</h2></div>
          <button className="btn btn-ghost" onClick={onChange}>New contract</button>
        </div>
        <div className="content">
          {tab === 'ask' && <AskTab contract={contract} />}
          {tab === 'risk' && <RiskTab contract={contract} />}
          {tab === 'dates' && <DatesTab contract={contract} />}
          {tab === 'summary' && <SummaryTab contract={contract} toast={toast} />}
        </div>
      </div>
    </div>
  );
}

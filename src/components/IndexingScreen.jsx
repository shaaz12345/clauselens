import Icon from './Icon.jsx';

export default function IndexingScreen({ contract }) {
  return (
    <div className="screen">
      <div className="indexing">
        <div className="ring" />
        <h2>Indexing {contract.title}</h2>
        <p>Parsing clauses and building the retrieval index…</p>
        <div className="bar"><i /></div>
        <div className="steps">
          <Icon name="check" size={14} /> Parsed document layout<br />
          <Icon name="check" size={14} /> Split into {contract.clauses.length} clause chunks<br />
          <Icon name="check" size={14} /> Embedded &amp; indexed for retrieval
        </div>
      </div>
    </div>
  );
}

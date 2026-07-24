import Icon from './Icon.jsx';

export default function Toast({ message }) {
  return (
    <div className={`toast ${message ? 'show' : ''}`}>
      {message && <><Icon name="check" size={15} /> {message}</>}
    </div>
  );
}

import './index.css';

export default function Button({ onClick, title, children }) {
  return (
    <button onClick={onClick} title={title} className="button">
      {children}
    </button>
  );
}

import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="auth-page">
      <div className="empty-panel">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>That route does not exist in Ledger.</p>
        <Link to="/" className="button-link">Back to dashboard</Link>
      </div>
    </div>
  );
}

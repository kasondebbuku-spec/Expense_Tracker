import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { initials } from '../lib/format';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" aria-label="Main">
      <div className="navbar-brand">
        <span className="navbar-mark" aria-hidden="true">L</span>
        Ledger
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Dashboard
        </NavLink>
        <NavLink to="/expenses" className={({ isActive }) => (isActive ? 'active' : '')}>
          Expenses
        </NavLink>
        <NavLink to="/budgets" className={({ isActive }) => (isActive ? 'active' : '')}>
          Budgets
        </NavLink>
      </div>
      <div className="navbar-user">
        <div className="navbar-user-row">
          <span className="avatar" aria-hidden="true">{initials(user.full_name)}</span>
          <span>{user.full_name}</span>
        </div>
        <button onClick={handleLogout}>Log out</button>
      </div>
    </nav>
  );
}

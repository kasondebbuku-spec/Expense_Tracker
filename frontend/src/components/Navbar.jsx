import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">Expense Tracker</div>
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
        <span>{user.full_name}</span>
        <button onClick={handleLogout}>Log out</button>
      </div>
    </nav>
  );
}

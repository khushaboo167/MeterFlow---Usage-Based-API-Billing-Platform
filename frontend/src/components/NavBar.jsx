import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-slate-900 text-white">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
        <div>
          <div className="text-lg font-semibold">MeterFlow</div>
          <div className="text-sm text-slate-300">Usage-based API billing platform</div>
        </div>
        <nav className="flex flex-wrap items-center gap-3">
          <NavLink to="/" className={({ isActive }) => isActive ? 'rounded-2xl bg-slate-700 px-4 py-2' : 'rounded-2xl px-4 py-2 hover:bg-slate-800'}>
            Dashboard
          </NavLink>
          <NavLink to="/keys" className={({ isActive }) => isActive ? 'rounded-2xl bg-slate-700 px-4 py-2' : 'rounded-2xl px-4 py-2 hover:bg-slate-800'}>
            API Keys
          </NavLink>
          <NavLink to="/billing" className={({ isActive }) => isActive ? 'rounded-2xl bg-slate-700 px-4 py-2' : 'rounded-2xl px-4 py-2 hover:bg-slate-800'}>
            Billing
          </NavLink>
        </nav>
        <div className="flex items-center gap-4 text-sm text-slate-300">
          <span>{user?.name}</span>
          <button onClick={logout} className="rounded-2xl bg-white/10 px-4 py-2 hover:bg-white/20">
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}

import { Link, NavLink } from 'react-router-dom'

const guestLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/acceso', label: 'Acceso' },
]

const participantLinks = [
  { to: '/panel', label: 'Panel' },
  { to: '/reservas/nueva', label: 'Nueva reserva' },
  { to: '/reservas/mias', label: 'Mis reservas' },
  { to: '/salones', label: 'Salones' },
]

const adminLinks = [
  { to: '/panel', label: 'Panel' },
  { to: '/admin/solicitudes', label: 'Solicitudes' },
  { to: '/admin/salones', label: 'Salones' },
]

export default function AppNavbar({ account, onLogout }) {
  const links = account ? (account.role === 'admin' ? adminLinks : participantLinks) : guestLinks

  return (
    <header className="topbar card">
      <div className="topbar-brand">
        <Link to="/" className="brand-mark">
          RS
        </Link>
        <div>
          <p className="topbar-kicker">Sistema académico</p>
          <h1>Reservas de salones</h1>
        </div>
      </div>

      <nav className="topbar-nav" aria-label="Navegación principal">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
            end={link.to === '/'}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="topbar-actions">
        {account ? (
          <>
            <div className="user-chip">
              <span>{account.name}</span>
              <strong>{account.role}</strong>
            </div>
            <button type="button" className="button button-secondary" onClick={onLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/acceso" className="button button-primary">
            Entrar
          </Link>
        )}
      </div>
    </header>
  )
}
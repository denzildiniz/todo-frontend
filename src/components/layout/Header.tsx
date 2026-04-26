import { Link } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <nav className="cyber-navbar">
      <div className="cyber-navbar-left">
        <h1><Link to="/" style={{ color: 'inherit', textDecoration: 'none', textShadow: 'inherit' }}>MISSION LOG</Link></h1>
      </div>
      {user ? (
        <div className="cyber-navbar-right">
          <span style={{ fontFamily: 'Orbitron', fontSize: '0.9em', color: 'var(--text-main)' }}>ID: {user.email}</span>
          <button type="button" className="danger" onClick={logout} style={{ padding: '6px 15px', fontSize: '0.8em' }}>LOGOUT</button>
        </div>
      ) : (
        <div className="cyber-navbar-right">
          <Link to="/login" style={{ fontFamily: 'Orbitron', fontSize: '0.9em', padding: '0 10px' }}>LOGIN</Link>
          <Link to="/register" style={{ fontFamily: 'Orbitron', fontSize: '0.9em', padding: '0 10px' }}>REGISTER</Link>
        </div>
      )}
    </nav>
  )
}

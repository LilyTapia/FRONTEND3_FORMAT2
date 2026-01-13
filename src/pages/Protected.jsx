import { useNavigate } from 'react-router-dom'
import {
  clearPendingEmail,
  clearToken,
  clearUserEmail,
  getToken,
  getUserEmail,
} from '../utils/auth.js'

function Protected() {
  const navigate = useNavigate()
  const email = getUserEmail()
  const token = getToken()
  const shortToken = token
    ? `${token.slice(0, 6)}...${token.slice(-4)}`
    : 'Sesion activa'

  const handleLogout = () => {
    clearToken()
    clearUserEmail()
    clearPendingEmail()
    navigate('/login', { replace: true })
  }

  return (
    <section className="card dashboard">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Panel de control</p>
          <h2>Dashboard</h2>
          <p className="subtitle">Información de tu cuenta y sesión activa.</p>
        </div>
        <button className="secondary danger" type="button" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
      <div className="dashboard-grid">
        <article className="stat-card blue">
          <p className="stat-title">Correo electrónico</p>
          <p className="stat-value">{email || 'No disponible'}</p>
        </article>
        <article className="stat-card green">
          <p className="stat-title">Sesión token</p>
          <p className="stat-value">{shortToken}</p>
        </article>
        <article className="stat-card purple">
          <p className="stat-title">Estado de cuenta</p>
          <p className="stat-value">active</p>
        </article>
      </div>
      <div className="card-banner">
        <p className="banner-title">Sesión segura activa</p>
        <p className="banner-text">
          Tu sesión está protegida con autenticación de código. Mantente atento
          a los accesos no autorizados.
        </p>
      </div>
    </section>
  )
}

export default Protected

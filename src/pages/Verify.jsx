import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { verifyToken } from '../services/authService.js'
import {
  clearPendingEmail,
  getPendingEmail,
  setToken,
  setUserEmail,
} from '../utils/auth.js'

function Verify() {
  const navigate = useNavigate()
  const pendingEmail = getPendingEmail()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!code.trim()) {
      setError('Ingresa el código recibido.')
      return
    }

    setLoading(true)

    try {
      const data = await verifyToken(code.trim())
      const sessionToken =
        data?.data?.session_token || data?.session_token || data?.token

      if (sessionToken) {
        setToken(sessionToken)
      }

      if (pendingEmail) {
        setUserEmail(pendingEmail)
      }

      clearPendingEmail()
      navigate('/protected', { replace: true })
    } catch (err) {
      setError(err?.message || 'No se pudo verificar el código.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="card narrow">
      <h2>Verificación</h2>
      <p className="subtitle">Revisa tu correo e ingresa el código recibido.</p>
      {pendingEmail && (
        <div className="info-pill">
          Código enviado a <strong>{pendingEmail}</strong>
        </div>
      )}
      <form className="form" onSubmit={handleSubmit}>
        <label className="input-group">
          Código de verificación
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Ingresa el codigo"
            className="code-input"
            required
          />
        </label>
        {error && <p className="alert error">{error}</p>}
        <button className="primary" type="submit" disabled={loading}>
          {loading ? 'Verificando...' : 'Verificar código'}
        </button>
      </form>
      <div className="helper">
        <p>
          ¿No recibiste el código? <Link to="/login">Volver al inicio</Link>
        </p>
      </div>
    </section>
  )
}

export default Verify

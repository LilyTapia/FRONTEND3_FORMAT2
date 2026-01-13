import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginStep1 } from '../services/authService.js'
import { setPendingEmail } from '../utils/auth.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim()) {
      setError('Ingresa tu correo electrónico.')
      return
    }

    if (!emailPattern.test(email)) {
      setError('Ingresa un correo válido.')
      return
    }

    setLoading(true)

    try {
      await loginStep1(email)
      setPendingEmail(email)
      navigate('/verify', { replace: true })
    } catch (err) {
      setError(err?.message || 'No se pudo enviar el código.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="card narrow">
      <h2>Inicio de sesión</h2>
      <p className="subtitle">
        Ingresa tu correo y enviaremos un código de acceso.
      </p>
      <form className="form" onSubmit={handleSubmit}>
        <label className="input-group">
          Correo electrónico
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="correo@empresa.com"
            autoComplete="email"
            required
          />
        </label>
        {error && <p className="alert error">{error}</p>}
        <button className="primary" type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar código'}
        </button>
      </form>
      <div className="helper">
        <p>
          ¿Ya recibiste un código? <Link to="/verify">Verificar</Link>
        </p>
        <p className="hint">Revisa tu correo para continuar.</p>
      </div>
    </section>
  )
}

export default Login

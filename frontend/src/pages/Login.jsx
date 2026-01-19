import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { loginUser } from '../services/authService.js'
import {
  clearPendingEmail,
  getPendingEmail,
  setToken,
  setUserEmail,
  setUserName,
} from '../utils/auth.js'

const schema = yup.object({
  email: yup
    .string()
    .trim()
    .required('Ingresa tu correo electrónico.')
    .email('Ingresa un correo válido.'),
  password: yup
    .string()
    .trim()
    .required('Ingresa tu contraseña.')
    .min(6, 'La contraseña debe tener al menos 6 caracteres.'),
})

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onBlur',
  })

  const pendingEmail = getPendingEmail()
  const infoMessage = pendingEmail
    ? `Cuenta creada para ${pendingEmail}. Ya puedes iniciar sesión.`
    : location.state?.registeredEmail
      ? `Cuenta creada para ${location.state.registeredEmail}.`
      : ''

  useEffect(() => {
    // Si venimos de registro, limpiamos el email pendiente
    if (pendingEmail) {
      clearPendingEmail()
    }
  }, [pendingEmail])

  return (
    <section className="card narrow">
      <h2>Inicio de sesión</h2>
      <p className="subtitle">
        Ingresa tu correo y contraseña para acceder al portal seguro.
      </p>
      {infoMessage && <div className="info-pill">{infoMessage}</div>}
      <form
        className="form"
        onSubmit={handleSubmit(async (values) => {
          try {
            const data = await loginUser(
              values.email.trim().toLowerCase(),
              values.password.trim(),
            )
            const sessionToken = data?.token

            if (sessionToken) {
              setToken(sessionToken)
            }

            setUserEmail(data?.user?.email || values.email.trim())
            const fullName =
              data?.user?.fullName ||
              [data?.user?.firstName, data?.user?.lastName]
                .filter(Boolean)
                .join(' ') ||
              ''
            if (fullName) {
              setUserName(fullName)
            }
            navigate('/protected', { replace: true })
          } catch (err) {
            setError('root.server', {
              type: 'server',
              message: err?.message || 'No se pudo iniciar sesión.',
            })
          }
        })}
      >
        <label className="input-group">
          Correo electrónico
          <input
            type="email"
            {...register('email')}
            placeholder="correo@empresa.com"
            autoComplete="email"
            required
          />
          {errors.email && <p className="alert error">{errors.email.message}</p>}
        </label>
        <label className="input-group">
          Contraseña
          <input
            type="password"
            {...register('password')}
            placeholder="Contraseña segura"
            autoComplete="current-password"
            required
          />
          {errors.password && (
            <p className="alert error">{errors.password.message}</p>
          )}
        </label>
        {errors.root?.server && (
          <p className="alert error">{errors.root.server.message}</p>
        )}
        <button className="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Iniciando...' : 'Iniciar sesión'}
        </button>
      </form>
      <div className="helper">
        <p>
          ¿No tienes cuenta? <Link to="/register">Crear cuenta</Link>
        </p>
        <p className="hint">
          El token de autenticación se guarda en tu navegador.
        </p>
      </div>
    </section>
  )
}

export default Login

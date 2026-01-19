import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { registerUser } from '../services/authService.js'
import { setPendingEmail } from '../utils/auth.js'

const schema = yup.object({
  firstName: yup
    .string()
    .trim()
    .required('Ingresa tu nombre.')
    .min(2, 'El nombre debe tener al menos 2 caracteres.')
    .max(50, 'El nombre es demasiado largo.'),
  lastName: yup
    .string()
    .trim()
    .required('Ingresa tu apellido.')
    .min(2, 'El apellido debe tener al menos 2 caracteres.')
    .max(50, 'El apellido es demasiado largo.'),
  email: yup
    .string()
    .trim()
    .required('Ingresa tu correo electrónico.')
    .email('Ingresa un correo válido.'),
  password: yup
    .string()
    .trim()
    .required('Ingresa una contraseña.')
    .min(6, 'La contraseña debe tener al menos 6 caracteres.')
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d).{6,}$/,
      'Debe contener al menos una letra y un número.',
    ),
  confirmPassword: yup
    .string()
    .trim()
    .required('Repite tu contraseña.')
    .oneOf([yup.ref('password')], 'Las contraseñas deben coincidir.'),
})

function Register() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    // Yup maneja la validación declarativa del formulario
    resolver: yupResolver(schema),
    mode: 'onBlur',
  })

  return (
    <section className="card narrow">
      <h2>Crear cuenta</h2>
      <p className="subtitle">
        Registra tus datos para recibir acceso al panel de la agencia.
      </p>
      <form
        className="form"
        onSubmit={handleSubmit(async (values) => {
          try {
            await registerUser(
              values.email.trim().toLowerCase(),
              values.password.trim(),
              values.firstName.trim(),
              values.lastName.trim(),
            )
            setPendingEmail(values.email.trim().toLowerCase())
            navigate('/login', {
              replace: true,
              state: { registeredEmail: values.email.trim().toLowerCase() },
            })
          } catch (err) {
            setError('root.server', {
              type: 'server',
              message: err?.message || 'No se pudo registrar al usuario.',
            })
          }
        })}
      >
        <label className="input-group">
          Nombre
          <input
            type="text"
            {...register('firstName')}
            placeholder="Tu nombre"
            autoComplete="given-name"
            required
          />
          {errors.firstName && (
            <p className="alert error">{errors.firstName.message}</p>
          )}
        </label>
        <label className="input-group">
          Apellido
          <input
            type="text"
            {...register('lastName')}
            placeholder="Tu apellido"
            autoComplete="family-name"
            required
          />
          {errors.lastName && (
            <p className="alert error">{errors.lastName.message}</p>
          )}
        </label>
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
          <div className="label-row">
            <span>Contraseña</span>
            <span className="label-hint">6+ con letra y número</span>
          </div>
          <input
            type="password"
            {...register('password')}
            placeholder="Crea una contraseña segura"
            autoComplete="new-password"
            required
          />
          {errors.password && (
            <p className="alert error">{errors.password.message}</p>
          )}
        </label>
        <label className="input-group">
          Confirmar contraseña
          <input
            type="password"
            {...register('confirmPassword')}
            placeholder="Repite la contraseña"
            autoComplete="new-password"
            required
          />
          {errors.confirmPassword && (
            <p className="alert error">{errors.confirmPassword.message}</p>
          )}
        </label>
        {errors.root?.server && (
          <p className="alert error">{errors.root.server.message}</p>
        )}
        <button className="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
      <div className="helper">
        <p>
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
        <p className="hint">
          Redirigiremos al login cuando el registro sea exitoso. Usa una
          contraseña con letras y números para mayor seguridad.
        </p>
      </div>
    </section>
  )
}

export default Register

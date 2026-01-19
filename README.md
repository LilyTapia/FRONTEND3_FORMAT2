# Integrando seguridad con backend local

Frontend III - Semana 2 (Formativa)

## Descripción
Aplicación React con autenticación local que permite registrar usuarios, iniciar
sesión contra un servidor Express y acceder a una vista protegida usando tokens
JWT almacenados en el navegador.

## Estructura
- `frontend/`: aplicación React + Vite + React Router.
- `backend/`: API local con Express, JWT y almacenamiento en JSON.

## Funcionalidades
- Registro de usuario con email y contraseña (validación de campos y formato).
- Inicio de sesión contra backend local y obtención de token JWT.
- Almacenamiento del token en `localStorage` (o `sessionStorage`).
- Ruta protegida que muestra un mensaje de bienvenida y datos de sesión.
- Cierre de sesión que limpia token y datos locales.
> El registro solicita nombre, apellido, correo y contraseña.

## Flujo de uso
1. Crear cuenta en `/register`; si el registro es exitoso se redirige a `/login`.
2. Iniciar sesión en `/login`; al éxito se guarda el token y se redirige a `/protected`.
3. Cerrar sesión desde la vista protegida para limpiar datos y volver al login.

## Tecnologías
- React + Vite + React Router
- Node.js + Express + JWT + bcryptjs (backend local)
- Fetch API
- CSS

## Instalación y ejecución
```bash
# instala dependencias de frontend y backend (workspaces)
npm install

# Servidor backend local (puerto 4000)
npm run server

# Frontend (Vite)
npm run dev
```

## Configuración de API
Los servicios están en `frontend/src/services/authService.js` y apuntan a
`http://localhost:4000/api` (puede sobrescribirse con `VITE_API_URL` en
`frontend/.env`).
Endpoints disponibles:
- POST `/api/register`
- POST `/api/login`
- POST `/api/logout`

Los usuarios se guardan en `backend/data/users.json`.

## Estructura relevante
- `frontend/src/pages/Register.jsx`: formulario de registro.
- `frontend/src/pages/Login.jsx`: login con email/contraseña y guardado de token.
- `frontend/src/pages/Protected.jsx`: vista protegida y cierre de sesión.
- `frontend/src/components/ProtectedRoute.jsx`: control de acceso por token.
- `frontend/src/utils/auth.js`: manejo de almacenamiento local y de sesión.

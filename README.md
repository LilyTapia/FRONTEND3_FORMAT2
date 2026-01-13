# Construyendo interfaces para el inicio de sesión seguro en React

Frontend III - Semana 1 (Formativa 1)

## Descripcion
En esta primera semana se realizaró una actividad formativa individual llamada
"Construyendo interfaces para el inicio de sesion seguro en React", que
consiste en desarrollar una aplicación que permita iniciar sesión con
credenciales validadas en un servidor de prueba, el cual debera entregar un
token de seguridad para la aplicación, siguiendo las indicaciones especificas
del caso.

## Objetivo del proyecto
Crear una aplicación de login que solicite un código de verificación, valide
el acceso contra un servidor de prueba y habilite una zona protegida cuando
existe un token de sesión.

## Funcionalidades
- Solicitud de código con correo electrónico.
- Verificación de código y obtención de token.
- Ruta protegida para el panel principal.
- Persistencia de sesión con localStorage y sessionStorage.
- Cierre de sesión con limpieza de datos.

## Flujo de uso
1. Ingresar en /login y solicitar el código.
2. Confirmar el coóigo en /verify para obtener el token.
3. Acceder a /protected mientras exista un token válido.

## Tecnologias
- React + Vite
- React Router
- Fetch API
- CSS

## Instalacion y ejecucion
```bash
npm install
npm run dev
```

Opcional:
```bash
npm run build
npm run preview
```

## Configuracion de API
La logica de autenticación se encuentra en `src/services/authService.js` y usa:
- Base URL: https://reqres.in/api
- Endpoints: /app-users/login y /app-users/verify
- Headers: x-api-key, x-reqres-env
- project_id: 1582

## Estructura relevante
- `src/pages/Login.jsx`: solicitud de correo y envío de código.
- `src/pages/Verify.jsx`: Verificación del código y guardado del token.
- `src/pages/Protected.jsx`: vista protegida y cierre de sesión.
- `src/components/ProtectedRoute.jsx`: control de acceso por token.
- `src/utils/auth.js`: manejo de almacenamiento local y de sesión.

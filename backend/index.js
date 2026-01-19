import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import crypto from 'crypto'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = process.env.PORT || 4000
const JWT_SECRET =
  process.env.JWT_SECRET || 'dev-secret-change-me-for-production'
const DATA_DIR = path.join(__dirname, 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Persistimos usuarios en un archivo JSON simple para el entorno local.
const ensureDataFile = async () => {
  await fs.mkdir(DATA_DIR, { recursive: true })
  try {
    await fs.access(USERS_FILE)
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(USERS_FILE, '[]', 'utf-8')
    } else {
      throw error
    }
  }
}

const readUsers = async () => {
  await ensureDataFile()
  const content = await fs.readFile(USERS_FILE, 'utf-8')
  try {
    const parsed = JSON.parse(content)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const saveUsers = async (users) => {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8')
}

// Genera un JWT breve con los datos básicos del usuario.
const createToken = (user) =>
  jwt.sign(
    {
      sub: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    },
    JWT_SECRET,
    { expiresIn: '2h' },
  )

const app = express()

app.use(
  cors({
    origin: '*',
  }),
)
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/register', async (req, res) => {
  const email = (req.body?.email || '').trim()
  const password = (req.body?.password || '').trim()
  const firstName = (req.body?.firstName || '').trim()
  const lastName = (req.body?.lastName || '').trim()

  if (!email || !password || !firstName || !lastName) {
    return res
      .status(400)
      .json({ message: 'Nombre, apellido, email y contraseña son requeridos.' })
  }

  if (!emailPattern.test(email)) {
    return res.status(400).json({ message: 'Ingresa un correo válido.' })
  }

  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: 'La contraseña debe tener al menos 6 caracteres.' })
  }

  const passwordHasLetter = /[A-Za-z]/.test(password)
  const passwordHasNumber = /\d/.test(password)

  if (!passwordHasLetter || !passwordHasNumber) {
    return res.status(400).json({
      message: 'La contraseña debe incluir al menos una letra y un número.',
    })
  }

  if (firstName.trim().length < 2 || lastName.trim().length < 2) {
    return res
      .status(400)
      .json({ message: 'Nombre y apellido deben tener al menos 2 caracteres.' })
  }

  const users = await readUsers()
  const exists = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  )

  if (exists) {
    return res.status(409).json({ message: 'El usuario ya existe.' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const newUser = {
    id: crypto.randomUUID(),
    email: email.toLowerCase(),
    firstName,
    lastName,
    passwordHash,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  await saveUsers(users)

  return res
    .status(201)
    .json({
      message: 'Usuario registrado correctamente. Inicia sesión.',
      user: {
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
      },
    })
})

app.post('/api/login', async (req, res) => {
  const email = (req.body?.email || '').trim()
  const password = (req.body?.password || '').trim()

  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son requeridos.' })
  }

  const users = await readUsers()
  const user = users.find(
    (item) => item.email.toLowerCase() === email.toLowerCase(),
  )

  if (!user) {
    return res.status(401).json({ message: 'Credenciales inválidas.' })
  }

  const isValid = await bcrypt.compare(password, user.passwordHash)

  if (!isValid) {
    return res.status(401).json({ message: 'Credenciales inválidas.' })
  }

  const token = createToken(user)

  return res.json({
    message: 'Inicio de sesión exitoso.',
    token,
    user: {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: `${user.firstName} ${user.lastName}`.trim(),
    },
  })
})

app.post('/api/logout', (req, res) => {
  return res.json({ message: 'Sesión cerrada.' })
})

app.listen(PORT, () => {
  console.log(`Servidor local escuchando en http://localhost:${PORT}`)
})

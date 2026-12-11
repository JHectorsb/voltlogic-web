import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import pool from '../config/db.js'
import { verificarToken } from '../middleware/auth.js'

const router = Router()

// Registro público (siempre rol 'cliente')
router.post('/register', async (req, res) => {
  const { nombre, correo, password } = req.body

  if (!nombre || !correo || !password) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' })
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'La contraseña debe tener al menos 6 caracteres' })
  }

  try {
    const existe = await pool.query(
      'SELECT id FROM usuarios WHERE correo = $1',
      [correo.trim().toLowerCase()]
    )

    if (existe.rows.length > 0) {
      return res.status(409).json({ message: 'Este correo ya está registrado' })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const result = await pool.query(
      `INSERT INTO usuarios (nombre, correo, password_hash, rol)
       VALUES ($1, $2, $3, 'cliente')
       RETURNING id, nombre, correo, rol, fecha_registro`,
      [nombre.trim(), correo.trim().toLowerCase(), passwordHash]
    )

    const usuario = result.rows[0]
    const token = jwt.sign(
      { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.status(201).json({
      message: 'Cuenta creada correctamente',
      token,
      usuario
    })
  } catch (error) {
    console.error('Error en registro:', error)
    res.status(500).json({ message: 'Error interno al registrar usuario' })
  }
})

// Inicio de sesión
router.post('/login', async (req, res) => {
  const { correo, password } = req.body

  if (!correo || !password) {
    return res.status(400).json({ message: 'Ingresa correo y contraseña' })
  }

  try {
    const result = await pool.query(
      'SELECT id, nombre, correo, password_hash, rol FROM usuarios WHERE correo = $1',
      [correo.trim().toLowerCase()]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Credenciales incorrectas' })
    }

    const usuario = result.rows[0]
    const passwordValida = await bcrypt.compare(password, usuario.password_hash)

    if (!passwordValida) {
      return res.status(401).json({ message: 'Credenciales incorrectas' })
    }

    const payload = {
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
      rol: usuario.rol
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.json({
      message: 'Inicio de sesión exitoso',
      token,
      usuario: payload
    })
  } catch (error) {
    console.error('Error en login:', error)
    res.status(500).json({ message: 'Error interno al iniciar sesión' })
  }
})

// Obtener perfil actual desde el token
router.get('/me', verificarToken, (req, res) => {
  res.json({ usuario: req.usuario })
})

export default router

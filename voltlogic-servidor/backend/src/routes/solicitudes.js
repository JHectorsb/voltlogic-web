import { Router } from 'express'
import pool from '../config/db.js'
import { verificarToken, soloAdmin } from '../middleware/auth.js'

const router = Router()

// Contacto rápido desde el footer (visitantes sin cuenta o con cuenta)
router.post('/contacto', async (req, res) => {
  const { nombre, correo, producto_id, mensaje } = req.body

  if (!nombre || !nombre.trim() || !correo || !correo.trim() || !mensaje || !mensaje.trim()) {
    return res.status(400).json({ message: 'Nombre, correo y mensaje son obligatorios' })
  }

  try {
    const result = await pool.query(
      `INSERT INTO solicitudes (usuario_id, producto_id, nombre, correo, mensaje)
       VALUES (NULL, $1, $2, $3, $4)
       RETURNING id, nombre, correo, estado, fecha`,
      [
        producto_id || null,
        nombre.trim(),
        correo.trim().toLowerCase(),
        mensaje.trim()
      ]
    )

    res.status(201).json({
      message: 'Mensaje enviado correctamente. Te responderemos a la brevedad.',
      solicitud: result.rows[0]
    })
  } catch (error) {
    console.error('Error en contacto rápido:', error)
    res.status(500).json({ message: 'Error al enviar el mensaje' })
  }
})

// Cliente autenticado crea una solicitud de compra o contratación
router.post('/', verificarToken, async (req, res) => {
  const { producto_id, mensaje } = req.body

  if (!mensaje || !mensaje.trim()) {
    return res.status(400).json({ message: 'Describe brevemente tu solicitud o requerimiento' })
  }

  try {
    const result = await pool.query(
      `INSERT INTO solicitudes (usuario_id, producto_id, nombre, correo, mensaje)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        req.usuario.id,
        producto_id || null,
        req.usuario.nombre,
        req.usuario.correo,
        mensaje.trim()
      ]
    )

    res.status(201).json({
      message: 'Solicitud enviada correctamente',
      solicitud: result.rows[0]
    })
  } catch (error) {
    console.error('Error al crear solicitud:', error)
    res.status(500).json({ message: 'Error al registrar la solicitud' })
  }
})

// Cliente consulta sus propias solicitudes
router.get('/mias', verificarToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         s.id,
         s.mensaje,
         s.estado,
         s.fecha,
         p.nombre AS producto_nombre,
         p.categoria AS producto_categoria,
         p.precio AS producto_precio
       FROM solicitudes s
       LEFT JOIN productos p ON s.producto_id = p.id
       WHERE s.usuario_id = $1
       ORDER BY s.fecha DESC`,
      [req.usuario.id]
    )

    res.json(result.rows)
  } catch (error) {
    console.error('Error al consultar solicitudes del cliente:', error)
    res.status(500).json({ message: 'Error al obtener tus solicitudes' })
  }
})

// Admin consulta todas las solicitudes
router.get('/', verificarToken, soloAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         s.*,
         p.nombre AS producto_nombre
       FROM solicitudes s
       LEFT JOIN productos p ON s.producto_id = p.id
       ORDER BY s.fecha DESC`
    )

    res.json(result.rows)
  } catch (error) {
    console.error('Error al consultar todas las solicitudes:', error)
    res.status(500).json({ message: 'Error al obtener solicitudes' })
  }
})

// Admin actualiza el estado de una solicitud
router.patch('/:id/estado', verificarToken, soloAdmin, async (req, res) => {
  const { estado } = req.body
  const estadosValidos = ['pendiente', 'en_revision', 'atendida', 'cancelada']

  if (!estadosValidos.includes(estado)) {
    return res.status(400).json({ message: 'Estado no válido' })
  }

  try {
    const result = await pool.query(
      'UPDATE solicitudes SET estado = $1 WHERE id = $2 RETURNING *',
      [estado, req.params.id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Solicitud no encontrada' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error('Error al actualizar estado:', error)
    res.status(500).json({ message: 'Error al actualizar estado' })
  }
})

export default router

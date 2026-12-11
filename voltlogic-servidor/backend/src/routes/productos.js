
import { Router } from 'express'
import pool from '../config/db.js'

const router = Router()

// Obtener todos los productos activos
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        p.id,
        p.slug,
        p.nombre,
        p.descripcion,
        p.categoria,
        p.precio,
        p.precio_nota,
        p.icono,
        COALESCE(
          json_agg(c.descripcion)
          FILTER (WHERE c.id IS NOT NULL),
          '[]'
        ) AS caracteristicas
      FROM productos p
      LEFT JOIN caracteristicas_producto c
        ON p.id = c.producto_id
      WHERE p.activo = TRUE
      GROUP BY p.id
      ORDER BY p.id
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Error al consultar productos'
    })
  }
})

// Obtener un producto por su slug
router.get('/:slug', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        p.*,
        COALESCE(
          json_agg(c.descripcion)
          FILTER (WHERE c.id IS NOT NULL),
          '[]'
        ) AS caracteristicas
      FROM productos p
      LEFT JOIN caracteristicas_producto c
        ON p.id = c.producto_id
      WHERE p.slug = $1 AND p.activo = TRUE
      GROUP BY p.id
    `, [req.params.slug])

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Producto no encontrado'
      })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Error al consultar producto'
    })
  }
})

export default router

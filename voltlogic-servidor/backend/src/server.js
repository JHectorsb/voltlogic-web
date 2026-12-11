import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import pool from './config/db.js'
import productosRoutes from './routes/productos.js'
import authRoutes from './routes/auth.js'
import solicitudesRoutes from './routes/solicitudes.js'

dotenv.config()

const app = express()

app.use(cors({
  origin: true,
  credentials: true
}))

app.use(express.json())

app.use('/api/productos', productosRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/solicitudes', solicitudesRoutes)

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'API de VoltLogic funcionando'
  })
})

app.get('/api/db-check', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS fecha')
    res.json({
      status: 'connected',
      database: process.env.DB_NAME || 'voltlogic',
      timestamp: result.rows[0].fecha
    })
  } catch (error) {
    console.error('Error PostgreSQL:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'No se pudo conectar con PostgreSQL'
    })
  }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, '0.0.0.0', () => {
  console.log(`VoltLogic API ejecutándose en puerto ${PORT}`)
})

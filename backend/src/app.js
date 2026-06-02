import express from 'express'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import roomRoutes from './routes/roomRoutes.js'
import reservationRoutes from './routes/reservationRoutes.js'
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js'

const app = express()

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
)
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({ success: true, message: 'Servidor de reservas activo' })
})

app.use('/api/auth', authRoutes)
app.use('/api/rooms', roomRoutes)
app.use('/api/reservations', reservationRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
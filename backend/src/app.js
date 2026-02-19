import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import authRoutes from './routes/auth.routes.js'
import carRoutes from './routes/car.routes.js'
import bookingRoutes from './routes/booking.routes.js'
import ratingRoutes from './routes/rating.routes.js'

const app = express()

app.use(cors())
app.use(express.json())

// Middleware để log request body (chỉ cho development)
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    if (req.method === 'POST' && req.path.includes('/bookings')) {
      console.log('📥 [MIDDLEWARE] Booking Request Body:', JSON.stringify(req.body, null, 2))
      console.log('📥 [MIDDLEWARE] Request Body Type:', typeof req.body)
      console.log('📥 [MIDDLEWARE] Request Body Keys:', Object.keys(req.body || {}))
      console.log('📥 [MIDDLEWARE] Request Headers:', {
        'content-type': req.headers['content-type'],
        'authorization': req.headers['authorization'] ? 'Present' : 'Missing',
        'content-length': req.headers['content-length']
      })
    }
    next()
  })
}

app.use(morgan('dev'))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/cars', carRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/ratings', ratingRoutes)

export default app





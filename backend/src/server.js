import dotenv from 'dotenv'
import app from './app.js'
import { connectDB } from './config/db.mysql.js'
import './models/associations.js' // Setup model associations

dotenv.config()

const PORT = process.env.PORT || 5000

const start = async () => {
  await connectDB()

  app.listen(PORT, () => {
    console.log(`🚗 Backend đang chạy tại http://localhost:${PORT}`)
    console.log(`📊 Database: MySQL (carweb_db)`)
  })
}

start()




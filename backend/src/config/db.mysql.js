import { Sequelize } from 'sequelize'
import dotenv from 'dotenv'

dotenv.config()

let sequelize = null

// Chỉ dùng MySQL
export const DB_TYPE = 'mysql'

// Tạo sequelize instance ngay khi import (lazy connection)
const createSequelize = () => {
  if (!sequelize) {
    const DB_HOST = process.env.DB_HOST || 'localhost'
    const DB_PORT = process.env.DB_PORT || 3306
    const DB_NAME = process.env.DB_NAME || 'carweb_db'
    const DB_USER = process.env.DB_USER || 'root'
    const DB_PASSWORD = process.env.DB_PASSWORD && process.env.DB_PASSWORD.trim() !== '' 
      ? process.env.DB_PASSWORD 
      : undefined

    sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
      host: DB_HOST,
      port: DB_PORT,
      dialect: 'mysql',
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
    })
  }
  return sequelize
}

export const connectMySQL = async () => {
  try {
    const seq = createSequelize()
    // Test connection
    await seq.authenticate()
    console.log('✅ Đã kết nối MySQL')
    return seq
  } catch (error) {
    console.error('❌ Lỗi kết nối MySQL:', error.message)
    throw error
  }
}

export const connectDB = async () => {
  try {
    await connectMySQL()
    console.log('✅ Đã kết nối database (MySQL)')
  } catch (err) {
    console.error('❌ Lỗi kết nối MySQL:', err.message)
    process.exit(1)
  }
}

export const getSequelize = () => {
  return createSequelize()
}

export default sequelize


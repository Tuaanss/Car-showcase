import { verifyToken } from './auth.middleware.js'

export const adminMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null

  if (!token) {
    return res.status(401).json({ message: 'Thiếu token' })
  }

  try {
    const decoded = verifyToken(token)
    req.user = decoded
    
    // Kiểm tra quyền admin
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Không có quyền truy cập' })
    }
    
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Token không hợp lệ' })
  }
}


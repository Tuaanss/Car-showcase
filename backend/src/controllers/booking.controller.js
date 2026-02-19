import Booking from '../models/Booking.js'
import { Op } from 'sequelize'

export const createBooking = async (req, res) => {
  try {
    console.log('=== Booking Request ===')
    console.log('Request method:', req.method)
    console.log('Request path:', req.path)
    console.log('Request body raw:', req.body)
    console.log('Request body stringified:', JSON.stringify(req.body, null, 2))
    console.log('Request body type:', typeof req.body)
    console.log('Request body is array?', Array.isArray(req.body))
    console.log('Request body keys:', Object.keys(req.body || {}))
    console.log('Request body values:', Object.values(req.body || {}))
    console.log('Content-Type header:', req.headers['content-type'])
    console.log('User from token:', req.user)
    
    // Kiểm tra xem req.body có tồn tại không
    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ 
        message: 'Request body không hợp lệ',
        received: req.body 
      })
    }
    
    const { carId, type, date, timeSlot } = req.body
    
    // Validate input - kiểm tra cả null, undefined, và empty string
    const errors = []
    
    // Validate carId - phải là số nguyên dương
    const parsedCarId = carId !== null && carId !== undefined ? parseInt(carId) : NaN
    if (isNaN(parsedCarId) || parsedCarId <= 0) {
      errors.push('carId')
    }
    
    // Validate type - phải là 'consult' hoặc 'test-drive'
    const trimmedType = type && typeof type === 'string' ? type.trim() : ''
    if (!trimmedType || !['consult', 'test-drive'].includes(trimmedType)) {
      errors.push('type')
    }
    
    // Validate date - phải là string không rỗng
    const trimmedDate = date && typeof date === 'string' ? date.trim() : ''
    if (!trimmedDate) {
      errors.push('date')
    }
    
    // Validate timeSlot - phải là string không rỗng
    const trimmedTimeSlot = timeSlot && typeof timeSlot === 'string' ? timeSlot.trim() : ''
    if (!trimmedTimeSlot) {
      errors.push('timeSlot')
    }
    
    if (errors.length > 0) {
      return res.status(400).json({ 
        message: 'Thiếu thông tin đặt lịch',
        missingFields: errors,
        received: { 
          carId: carId !== undefined ? carId : 'undefined',
          type: type !== undefined ? type : 'undefined',
          date: date !== undefined ? date : 'undefined',
          timeSlot: timeSlot !== undefined ? timeSlot : 'undefined'
        }
      })
    }

    // Validate type format (đã kiểm tra ở trên, nhưng double check)
    if (!['consult', 'test-drive'].includes(trimmedType)) {
      return res.status(400).json({ message: 'Loại đặt lịch không hợp lệ. Phải là "consult" hoặc "test-drive"' })
    }

    // Validate date format (YYYY-MM-DD)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmedDate)) {
      return res.status(400).json({ message: 'Định dạng ngày không hợp lệ. Phải là YYYY-MM-DD' })
    }

    // Validate timeSlot format (HH:mm)
    if (!/^\d{2}:\d{2}$/.test(trimmedTimeSlot)) {
      return res.status(400).json({ message: 'Định dạng giờ không hợp lệ. Phải là HH:mm' })
    }

    // Validate date không được trong quá khứ
    const bookingDate = new Date(trimmedDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (bookingDate < today) {
      return res.status(400).json({ message: 'Không thể đặt lịch trong quá khứ' })
    }

    const userId = req.user?.id || null

    console.log('Creating booking:', { carId: parsedCarId, type: trimmedType, date: trimmedDate, timeSlot: trimmedTimeSlot, userId })

    const booking = await Booking.create({ 
      carId: parsedCarId, 
      type: trimmedType, 
      date: trimmedDate, 
      timeSlot: trimmedTimeSlot, 
      userId: userId ? parseInt(userId) : null 
    })
    
    res.status(201).json(booking.toJSON())
  } catch (err) {
    // MySQL unique constraint error
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Khung giờ này đã được đặt' })
    }
    
    // Foreign key constraint error
    if (err.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({ message: 'Xe không tồn tại' })
    }
    
    console.error('Booking creation error:', err)
    res.status(500).json({ 
      message: 'Lỗi server', 
      error: err.message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    })
  }
}

export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ message: 'Chưa đăng nhập' })

    const bookings = await Booking.findAll({
      where: { userId },
      order: [['date', 'ASC'], ['timeSlot', 'ASC']],
    })
    
    const bookingsData = bookings.map(b => b.toJSON())
    res.json(bookingsData)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

export const getBookedSlots = async (req, res) => {
  try {
    const { carId, date } = req.query
    if (!carId || !date) {
      return res.status(400).json({ message: 'Thiếu carId hoặc date' })
    }

    const bookings = await Booking.findAll({
      where: { 
        carId: parseInt(carId),
        date: date,
      },
    })
    
    const bookedSlots = bookings.map((b) => b.toJSON().timeSlot)
    res.json({ bookedSlots })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

// Admin: Lấy tất cả bookings
export const getAllBookings = async (req, res) => {
  try {
    const Car = (await import('../models/Car.js')).default
    const User = (await import('../models/User.js')).default
    
    const bookings = await Booking.findAll({
      order: [['date', 'DESC'], ['timeSlot', 'ASC']],
    })
    
    // Lấy tất cả car IDs và user IDs từ bookings
    const carIds = [...new Set(bookings.map(b => b.carId).filter(Boolean))]
    const userIds = [...new Set(bookings.map(b => b.userId).filter(Boolean))]
    
    // Load tất cả cars và users cần thiết
    const cars = await Car.findAll({
      where: { id: carIds },
      attributes: ['id', 'name'],
    })
    const users = await User.findAll({
      where: { id: userIds },
      attributes: ['id', 'name'],
    })
    
    // Tạo map để tra cứu nhanh
    const carMap = {}
    cars.forEach(car => {
      carMap[car.id] = car.name
    })
    const userMap = {}
    users.forEach(user => {
      userMap[user.id] = user.name
    })
    
    // Map bookings với tên car và user
    const bookingsData = bookings.map(b => {
      const bookingJson = b.toJSON()
      return {
        ...bookingJson,
        carName: carMap[bookingJson.carId] || 'N/A',
        userName: bookingJson.userId ? (userMap[bookingJson.userId] || 'N/A') : 'N/A',
      }
    })
    
    res.json(bookingsData)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

// Admin: Cập nhật trạng thái booking
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body
    
    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Trạng thái không hợp lệ' })
    }
    
    const booking = await Booking.findByPk(id)
    if (!booking) {
      return res.status(404).json({ message: 'Không tìm thấy đặt lịch' })
    }
    
    booking.status = status
    await booking.save()
    
    res.json(booking.toJSON())
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

import bcrypt from 'bcrypt'
import User from '../models/User.js'
import { signToken } from '../middlewares/auth.middleware.js'

export const register = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Thiếu thông tin' })
    }

    const allowedDomains = ['student.ptit.edu.vn', 'ptit.edu.vn']
    const emailParts = email.split('@')
    if (emailParts.length !== 2) {
      return res.status(400).json({ message: 'Email không hợp lệ' })
    }
    const emailDomain = emailParts[1]
    
    if (!allowedDomains.includes(emailDomain)) {
      return res.status(400).json({ 
        message: 'Chỉ cho phép đăng ký bằng email sinh viên PTIT (@student.ptit.edu.vn hoặc @ptit.edu.vn)' 
      })
    }

    const existing = await User.findOne({ where: { email } })
    if (existing) {
      return res.status(409).json({ message: 'Email đã được sử dụng' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ 
      name, 
      email, 
      passwordHash,
      phone: phone || null,
      address: address || null,
    })
    const userJson = user.toJSON()

    const token = signToken({ 
      id: userJson.id, 
      email: userJson.email, 
      name: userJson.name,
      role: userJson.role || 'user'
    })

    return res.status(201).json({
      token,
      user: { 
        id: userJson.id, 
        name: userJson.name, 
        email: userJson.email,
        phone: userJson.phone,
        address: userJson.address,
        role: userJson.role || 'user',
      },
    })
  } catch (err) {
    console.error('Register error:', err)
    console.error('Error details:', {
      message: err.message,
      name: err.name,
      parent: err.parent?.message,
      stack: err.stack,
    })
    
    // Trả về lỗi chi tiết hơn cho development
    const errorMessage = process.env.NODE_ENV === 'development' 
      ? err.message || 'Lỗi server'
      : 'Lỗi server'
    
    res.status(500).json({ 
      message: errorMessage,
      ...(process.env.NODE_ENV === 'development' && { 
        error: err.message,
        details: err.parent?.message 
      })
    })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ where: { email } })
    if (!user) {
      return res.status(401).json({ message: 'Sai email hoặc mật khẩu' })
    }

    const userJson = user.toJSON()
    const ok = await bcrypt.compare(password, userJson.passwordHash)
    if (!ok) {
      return res.status(401).json({ message: 'Sai email hoặc mật khẩu' })
    }

    const token = signToken({ 
      id: userJson.id, 
      email: userJson.email, 
      name: userJson.name,
      role: userJson.role || 'user'
    })

    return res.json({
      token,
      user: { 
        id: userJson.id, 
        name: userJson.name, 
        email: userJson.email,
        phone: userJson.phone,
        address: userJson.address,
        role: userJson.role || 'user',
      },
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

export const me = async (req, res) => {
  if (!req.user) return res.status(401).json({ message: 'Chưa đăng nhập' })
  
  // Lấy thông tin đầy đủ từ database
  try {
    const user = await User.findByPk(req.user.id)
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' })
    }
    
    const userJson = user.toJSON()
    res.json({ 
      user: { 
        id: userJson.id,
        name: userJson.name,
        email: userJson.email,
        phone: userJson.phone,
        address: userJson.address,
        role: userJson.role || 'user',
        role: userJson.role,
      }
    })
  } catch (err) {
    console.error('Error getting user info:', err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

export const updateProfile = async (req, res) => {
  try {
    console.log('=== Update Profile Request ===')
    console.log('Request path:', req.path)
    console.log('Request method:', req.method)
    console.log('Request body:', req.body)
    console.log('User from token:', req.user)
    
    if (!req.user) return res.status(401).json({ message: 'Chưa đăng nhập' })
    
    const { name, phone, address } = req.body
    const userId = req.user.id
    
    // Lấy user hiện tại
    const user = await User.findByPk(userId)
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' })
    }
    
    // Cập nhật các trường được phép (không cho sửa email)
    // Cho phép tạo mới nếu chưa có dữ liệu (null/undefined/empty)
    const updateData = {}
    
    if (name !== undefined && name !== null) {
      updateData.name = name.trim()
    }
    
    // Cho phép set phone ngay cả khi hiện tại là null (tạo mới)
    if (phone !== undefined) {
      updateData.phone = phone && phone.trim() !== '' ? phone.trim() : null
    }
    
    // Cho phép set address ngay cả khi hiện tại là null (tạo mới)
    if (address !== undefined) {
      updateData.address = address && address.trim() !== '' ? address.trim() : null
    }
    
    // Validate name nếu có
    if (updateData.name !== undefined && (!updateData.name || updateData.name.trim() === '')) {
      return res.status(400).json({ message: 'Tên không được để trống' })
    }
    
    // Kiểm tra xem có dữ liệu để cập nhật không
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'Không có dữ liệu để cập nhật' })
    }
    
    console.log('Updating user with data:', updateData)
    
    // Cập nhật vào database
    await user.update(updateData)
    
    // Reload để đảm bảo lấy dữ liệu mới nhất từ DB
    await user.reload()
    
    console.log('User updated successfully. New data:', {
      name: user.name,
      phone: user.phone,
      address: user.address
    })
    
    const userJson = user.toJSON()
    
    res.json({
      message: 'Cập nhật thông tin thành công',
      user: {
        id: userJson.id,
        name: userJson.name,
        email: userJson.email,
        phone: userJson.phone,
        address: userJson.address,
        role: userJson.role,
      }
    })
  } catch (err) {
    console.error('Error updating profile:', err)
    console.error('Error details:', {
      message: err.message,
      name: err.name,
      parent: err.parent?.message,
      stack: err.stack,
    })
    res.status(500).json({ 
      message: 'Lỗi server khi cập nhật thông tin',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    })
  }
}

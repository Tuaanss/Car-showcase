import Car from '../models/Car.js'
import { Op } from 'sequelize'

// Helper function để format giá thành "X.XXX.XXX VNĐ"
const formatPrice = (price) => {
  if (!price || price === '' || price === 'Liên hệ') {
    return 'Liên hệ'
  }
  
  // Loại bỏ tất cả ký tự không phải số
  const cleanPrice = price.toString().replace(/[^\d]/g, '')
  
  // Chuyển sang số
  const numPrice = parseInt(cleanPrice)
  
  // Nếu không phải số hợp lệ, trả về "Liên hệ"
  if (isNaN(numPrice) || numPrice <= 0) {
    return 'Liên hệ'
  }
  
  // Format với dấu chấm phân cách hàng nghìn (thủ công)
  const priceStr = numPrice.toString()
  let formatted = ''
  let count = 0
  
  // Đếm từ phải sang trái, thêm dấu chấm mỗi 3 chữ số
  for (let i = priceStr.length - 1; i >= 0; i--) {
    if (count === 3 && i >= 0) {
      formatted = '.' + formatted
      count = 0
    }
    formatted = priceStr[i] + formatted
    count++
  }
  
  return `${formatted} VNĐ`
}

export const listCars = async (req, res) => {
  try {
    const { search, category } = req.query
    const where = {}
    
    if (search) {
      where.name = { [Op.like]: `%${search}%` }
    }
    if (category) {
      where.category = category
    }

    const cars = await Car.findAll({
      where,
      order: [['createdAt', 'DESC']],
    })
    
    // Convert Sequelize instances to plain objects và parse JSON fields
    const carsData = cars.map(car => {
      const carJson = car.toJSON()
      // Parse images từ JSON string thành array
      if (carJson.images && typeof carJson.images === 'string') {
        try {
          carJson.images = JSON.parse(carJson.images)
        } catch {
          carJson.images = []
        }
      }
      // Parse specifications từ JSON string thành object
      if (carJson.specifications && typeof carJson.specifications === 'string') {
        try {
          carJson.specifications = JSON.parse(carJson.specifications)
        } catch {
          carJson.specifications = {}
        }
      }
      return carJson
    })
    
    return res.json(carsData)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

export const getCar = async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id)
    
    if (!car) return res.status(404).json({ message: 'Không tìm thấy xe' })
    
    // Convert Sequelize instance to plain object
    let carData = car.toJSON()
    
    // Parse images từ JSON string thành array
    if (carData.images && typeof carData.images === 'string') {
      try {
        carData.images = JSON.parse(carData.images)
      } catch {
        carData.images = []
      }
    }
    // Parse specifications từ JSON string thành object
    if (carData.specifications && typeof carData.specifications === 'string') {
      try {
        carData.specifications = JSON.parse(carData.specifications)
      } catch {
        carData.specifications = {}
      }
    }
    
    res.json(carData)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server' })
  }
}

export const createCar = async (req, res) => {
  try {
    // Convert images và specifications thành JSON string nếu cần
    const carData = { ...req.body }
    
    // Format price nếu có
    if (carData.price) {
      carData.price = formatPrice(carData.price)
    }
    
    if (Array.isArray(carData.images)) {
      carData.images = JSON.stringify(carData.images)
    }
    if (typeof carData.specifications === 'object' && carData.specifications !== null) {
      carData.specifications = JSON.stringify(carData.specifications)
    }
    
    const car = await Car.create(carData)
    const carJson = car.toJSON()
    
    // Parse lại để trả về
    if (carJson.images && typeof carJson.images === 'string') {
      try {
        carJson.images = JSON.parse(carJson.images)
      } catch {
        carJson.images = []
      }
    }
    if (carJson.specifications && typeof carJson.specifications === 'string') {
      try {
        carJson.specifications = JSON.parse(carJson.specifications)
      } catch {
        carJson.specifications = {}
      }
    }
    
    res.status(201).json(carJson)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server', error: err.message })
  }
}

// Admin: Cập nhật xe
export const updateCar = async (req, res) => {
  try {
    const { id } = req.params
    const car = await Car.findByPk(id)
    
    if (!car) {
      return res.status(404).json({ message: 'Không tìm thấy xe' })
    }
    
    // Convert images và specifications thành JSON string nếu cần
    const carData = { ...req.body }
    
    // Format price nếu có
    if (carData.price) {
      carData.price = formatPrice(carData.price)
    }
    
    if (Array.isArray(carData.images)) {
      carData.images = JSON.stringify(carData.images)
    }
    if (typeof carData.specifications === 'object' && carData.specifications !== null) {
      carData.specifications = JSON.stringify(carData.specifications)
    }
    
    await car.update(carData)
    const carJson = car.toJSON()
    
    // Parse lại để trả về
    if (carJson.images && typeof carJson.images === 'string') {
      try {
        carJson.images = JSON.parse(carJson.images)
      } catch {
        carJson.images = []
      }
    }
    if (carJson.specifications && typeof carJson.specifications === 'string') {
      try {
        carJson.specifications = JSON.parse(carJson.specifications)
      } catch {
        carJson.specifications = {}
      }
    }
    
    res.json(carJson)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server', error: err.message })
  }
}

// Admin: Xóa xe
export const deleteCar = async (req, res) => {
  try {
    const { id } = req.params
    const car = await Car.findByPk(id)
    
    if (!car) {
      return res.status(404).json({ message: 'Không tìm thấy xe' })
    }
    
    await car.destroy()
    res.json({ message: 'Xóa xe thành công' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Lỗi server', error: err.message })
  }
}

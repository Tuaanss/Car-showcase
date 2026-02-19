// Import associations trước để đảm bảo relationships được setup
import '../models/associations.js'
import Rating from '../models/Rating.js'
import Car from '../models/Car.js'
import User from '../models/User.js'
import { Op } from 'sequelize'

// Submit rating
export const submitRating = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Chưa đăng nhập' })
    }

    const { carId, rating } = req.body
    const userId = req.user.id

    // Validate
    if (!carId || !rating) {
      return res.status(400).json({ message: 'Thiếu thông tin carId hoặc rating' })
    }

    const ratingValue = parseInt(rating)
    if (isNaN(ratingValue) || ratingValue < 1 || ratingValue > 5) {
      return res.status(400).json({ message: 'Rating phải từ 1 đến 5 sao' })
    }

    // Kiểm tra xe có tồn tại không
    const car = await Car.findByPk(carId)
    if (!car) {
      return res.status(404).json({ message: 'Không tìm thấy xe' })
    }

    // Kiểm tra đã đánh giá chưa
    const existingRating = await Rating.findOne({
      where: { userId, carId },
    })

    if (existingRating) {
      // Cập nhật rating cũ
      await existingRating.update({ rating: ratingValue })
      return res.json({
        message: 'Cập nhật đánh giá thành công',
        rating: existingRating.toJSON(),
      })
    } else {
      // Tạo rating mới
      const newRating = await Rating.create({
        userId,
        carId,
        rating: ratingValue,
      })
      return res.status(201).json({
        message: 'Đánh giá thành công',
        rating: newRating.toJSON(),
      })
    }
  } catch (err) {
    console.error('Error submitting rating:', err)
    res.status(500).json({ message: 'Lỗi server', error: err.message })
  }
}

// Lấy danh sách ratings của một xe
export const getCarRatings = async (req, res) => {
  try {
    const { carId } = req.params

    try {
      const ratings = await Rating.findAll({
        where: { carId },
        include: [
          {
            model: User,
            attributes: ['id', 'name', 'email'],
          },
        ],
        order: [['createdAt', 'DESC']],
      })

      res.json(ratings.map(r => r.toJSON()))
    } catch (dbError) {
      // Nếu bảng chưa tồn tại, trả về mảng rỗng
      if (dbError.name === 'SequelizeDatabaseError' || dbError.message.includes('doesn\'t exist')) {
        console.warn('Ratings table may not exist yet:', dbError.message)
        return res.json([])
      }
      throw dbError
    }
  } catch (err) {
    console.error('Error getting ratings:', err)
    res.status(500).json({ message: 'Lỗi server', error: err.message })
  }
}

// Lấy rating trung bình và số lượng đánh giá
export const getCarRatingStats = async (req, res) => {
  try {
    const { carId } = req.params

    // Kiểm tra xe có tồn tại không
    const car = await Car.findByPk(carId)
    if (!car) {
      return res.status(404).json({ message: 'Không tìm thấy xe' })
    }

    try {
      const ratings = await Rating.findAll({
        where: { carId },
        attributes: ['rating'],
      })

      const totalRatings = ratings.length
      const averageRating =
        totalRatings > 0
          ? ratings.reduce((sum, r) => sum + r.rating, 0) / totalRatings
          : 0

      res.json({
        averageRating: Math.round(averageRating * 10) / 10, // Làm tròn 1 chữ số thập phân
        totalRatings,
        ratings: ratings.map(r => r.rating),
      })
    } catch (dbError) {
      // Nếu bảng chưa tồn tại, trả về dữ liệu rỗng
      if (dbError.name === 'SequelizeDatabaseError' || dbError.message.includes('doesn\'t exist')) {
        console.warn('Ratings table may not exist yet:', dbError.message)
        return res.json({
          averageRating: 0,
          totalRatings: 0,
          ratings: [],
        })
      }
      throw dbError
    }
  } catch (err) {
    console.error('Error getting rating stats:', err)
    res.status(500).json({ message: 'Lỗi server', error: err.message })
  }
}

// Lấy rating của user hiện tại cho một xe
export const getMyRating = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Chưa đăng nhập' })
    }

    const { carId } = req.params
    const userId = req.user.id

    try {
      const rating = await Rating.findOne({
        where: { userId, carId },
      })

      if (!rating) {
        return res.json({ rating: null })
      }

      res.json({ rating: rating.toJSON() })
    } catch (dbError) {
      // Nếu bảng chưa tồn tại, trả về null
      if (dbError.name === 'SequelizeDatabaseError' || dbError.message.includes('doesn\'t exist')) {
        console.warn('Ratings table may not exist yet:', dbError.message)
        return res.json({ rating: null })
      }
      throw dbError
    }
  } catch (err) {
    console.error('Error getting my rating:', err)
    res.status(500).json({ message: 'Lỗi server', error: err.message })
  }
}


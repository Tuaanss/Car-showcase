import { Router } from 'express'
import {
  submitRating,
  getCarRatings,
  getCarRatingStats,
  getMyRating,
} from '../controllers/rating.controller.js'
import { authMiddleware } from '../middlewares/auth.middleware.js'

const router = Router()

router.post('/', authMiddleware, submitRating)
router.get('/car/:carId', getCarRatings)
router.get('/car/:carId/stats', getCarRatingStats)
router.get('/car/:carId/my', authMiddleware, getMyRating)

export default router


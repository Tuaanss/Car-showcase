import { Router } from 'express'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { adminMiddleware } from '../middlewares/admin.middleware.js'
import { createBooking, getBookedSlots, getMyBookings, getAllBookings, updateBookingStatus } from '../controllers/booking.controller.js'

const router = Router()

router.post('/', authMiddleware, createBooking)
router.get('/my', authMiddleware, getMyBookings)
router.get('/slots', getBookedSlots)

// Admin routes
router.get('/all', adminMiddleware, getAllBookings)
router.put('/:id/status', adminMiddleware, updateBookingStatus)

export default router

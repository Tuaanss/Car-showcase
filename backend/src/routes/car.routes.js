import { Router } from 'express'
import { getCar, listCars, createCar, updateCar, deleteCar } from '../controllers/car.controller.js'
import { adminMiddleware } from '../middlewares/admin.middleware.js'

const router = Router()

router.get('/', listCars)
router.post('/', adminMiddleware, createCar)
router.get('/:id', getCar)
router.put('/:id', adminMiddleware, updateCar)
router.delete('/:id', adminMiddleware, deleteCar)

export default router

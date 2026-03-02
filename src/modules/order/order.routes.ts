import { Router } from 'express'
import {
  createOrderController,
  updateOrderStatusController,
  getOrdersController,
  getOrderHistoryController
} from './order.controller'
import { authenticate, authorize } from '../../middlewares/auth.middleware'

const router = Router()

router.post(
  '/',
  authenticate,
  authorize('USER', 'ADMIN'),
  createOrderController
)

router.get(
  '/',
  authenticate,
  authorize('USER', 'ADMIN'),
  getOrdersController
)

router.patch(
  '/:id/status',
  authenticate,
  authorize('ADMIN'),
  updateOrderStatusController
)

router.get(
  '/:id/history',
  authenticate,
  authorize('ADMIN'),
  getOrderHistoryController
)

export default router
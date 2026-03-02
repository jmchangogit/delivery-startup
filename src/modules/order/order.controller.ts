import { Response, NextFunction } from 'express'
import { AuthRequest } from '../../middlewares/auth.middleware'
import {
  createOrder,
  updateOrderStatus,
  getOrdersByRole,
  getOrderHistory
} from './order.service'
import {
  createOrderSchema,
  updateOrderStatusSchema
} from './order.schema'

export const createOrderController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const parsed = createOrderSchema.parse(req.body)

    const order = await createOrder({
      userId: req.user!.id,
      items: parsed.items
    })

    res.status(201).json(order)
  } catch (error) {
    next(error)
  }
}

export const updateOrderStatusController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const orderId = Number(req.params.id)
    const parsed = updateOrderStatusSchema.parse(req.body)

    const updated = await updateOrderStatus(orderId, parsed.status)

    res.json(updated)
  } catch (error) {
    next(error)
  }
}

export const getOrdersController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const orders = await getOrdersByRole(
      req.user!.id,
      req.user!.role
    )

    res.json(orders)
  } catch (error) {
    next(error)
  }
}

export const getOrderHistoryController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const orderId = Number(req.params.id)

    const history = await getOrderHistory(orderId)

    res.json(history)
  } catch (error) {
    next(error)
  }
}
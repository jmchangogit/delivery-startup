import { prisma } from '../../config/prisma'
import { AppError } from '../../utils/AppError'
import { OrderStatus } from '@prisma/client'

interface CreateOrderInput {
  userId: number
  items: {
    productName: string
    quantity: number
    price: number
  }[]
}

export const createOrder = async (data: CreateOrderInput) => {

  const userExists = await prisma.user.findUnique({
    where: { id: data.userId }
  })

  if (!userExists) {
    throw new AppError('User not found', 404)
  }

  return prisma.$transaction(async (tx) => {

    const order = await tx.order.create({
      data: {
        userId: data.userId
      }
    })

    let total = 0

    for (const item of data.items) {
      const subtotal = item.price * item.quantity
      total += subtotal

      await tx.orderItem.create({
        data: {
          orderId: order.id,
          productName: item.productName,
          quantity: item.quantity,
          price: item.price,
          subtotal
        }
      })
    }

    return tx.order.update({
      where: { id: order.id },
      data: { total },
      include: { items: true }
    })
  })
}

const validTransitions: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ['ACCEPTED', 'CANCELLED'],
  ACCEPTED: ['PREPARING', 'CANCELLED'],
  PREPARING: ['ON_THE_WAY'],
  ON_THE_WAY: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: []
}

export const updateOrderStatus = async (
  orderId: number,
  newStatus: OrderStatus
) => {

  const order = await prisma.order.findUnique({
    where: { id: orderId }
  })

  if (!order) {
    throw new AppError('Order not found', 404)
  }

  const previousStatus = order.status

  if (!validTransitions[previousStatus].includes(newStatus)) {
    throw new AppError(
      `Cannot change status from ${previousStatus} to ${newStatus}`,
      400
    )
  }

  const updated = await prisma.$transaction([
    prisma.order.update({
      where: { id: orderId },
      data: { status: newStatus }
    }),
    prisma.orderStatusHistory.create({
      data: {
        orderId,
        previousStatus,
        newStatus
      }
    })
  ])

  return updated[0]
}

export const getOrdersByRole = async (
  userId: number,
  role: string
) => {

  if (role === 'ADMIN') {
    return prisma.order.findMany({
      include: { items: true }
    })
  }

  return prisma.order.findMany({
    where: { userId },
    include: { items: true }
  })
}

export const getOrderHistory = async (orderId: number) => {
  return prisma.orderStatusHistory.findMany({
    where: { orderId },
    orderBy: { changedAt: 'asc' }
  })
}
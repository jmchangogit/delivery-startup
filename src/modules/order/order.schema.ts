import { z } from 'zod'
import { OrderStatus } from '@prisma/client'

export const updateOrderStatusSchema = z.object({
  status: z.nativeEnum(OrderStatus)
})

export const createOrderSchema = z.object({
  items: z.array(
    z.object({
      productName: z.string().min(1),
      quantity: z.number().int().positive(),
      price: z.number().positive()
    })
  ).min(1)
})
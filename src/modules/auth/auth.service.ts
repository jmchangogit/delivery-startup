import bcrypt from 'bcrypt'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default prisma

export const registerOwner = async (data: {
  restaurantName: string
  ownerName: string
  email: string
  password: string
}) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email }
  })

  if (existingUser) {
    throw new Error('Email already in use')
  }

  const hashedPassword = await bcrypt.hash(data.password, 10)

  const restaurant = await prisma.restaurant.create({
    data: {
      name: data.restaurantName
    }
  })

  const user = await prisma.user.create({
    data: {
      name: data.ownerName,
      email: data.email,
      password: hashedPassword,
      role: 'OWNER',
      restaurantId: restaurant.id
    }
  })

  return user
}
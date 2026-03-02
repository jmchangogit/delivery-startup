import { prisma } from '../../config/prisma'
import bcrypt from 'bcryptjs'
import { signToken } from '../../utils/jwt'
import { AppError } from '../../utils/AppError'

export const getUsers = async () => {
  return await prisma.user.findMany({
    include: {
      orders: true,
    },
  })
}

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id },
    include: {
      orders: true, // 👈 trae las órdenes relacionadas
    },
  })
}

export const createUser = async (data: {
  name: string
  email: string
  password: string
  role?: 'USER' | 'RIDER' | 'ADMIN'
}) => {

  const hashedPassword = await bcrypt.hash(data.password, 10)

  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role ?? 'USER'
    },
  })
}

export const updateUser = async (
  id: number,
  data: { name?: string; email?: string }
) => {
  return await prisma.user.update({
    where: { id },
    data,
  })
}

export const deleteUser = async (id: number) => {
  return await prisma.user.delete({
    where: { id },
  })
}

export const loginUser = async (email: string, password: string) => {

  const user = await prisma.user.findUnique({
    where: { email }
  })

  if (!user) {
    throw new AppError('Invalid credentials', 401)
  }

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) {
    throw new AppError('Invalid credentials', 401)
  }

  const token = signToken({
    id: user.id,
    role: user.role
  })

  return { token }
}
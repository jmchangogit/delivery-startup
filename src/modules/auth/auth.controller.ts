import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { prisma } from '../../config/prisma'
import { AppError } from '../../utils/AppError'
import { registerOwnerSchema, loginSchema } from './auth.schema'
import { registerOwner } from './auth.service'

// ✅ Registro de restaurante + owner
export const registerOwnerController = async (
  req: Request,
  res: Response
) => {
  const parsed = registerOwnerSchema.parse(req.body)

  const user = await registerOwner(parsed)

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      restaurantId: user.restaurantId
    },
    process.env.JWT_SECRET!,
    { expiresIn: '1d' }
  )

  res.status(201).json({
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
      restaurantId: user.restaurantId
    }
  })
}

// ✅ Login
export const loginController = async (
  req: Request,
  res: Response
) => {
  const parsed = loginSchema.parse(req.body)

  const user = await prisma.user.findUnique({
    where: { email: parsed.email }
  })

  if (!user) {
    throw new AppError('Invalid credentials', 401)
  }

  const isMatch = await bcrypt.compare(parsed.password, user.password)

  if (!isMatch) {
    throw new AppError('Invalid credentials', 401)
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      restaurantId: user.restaurantId
    },
    process.env.JWT_SECRET!,
    { expiresIn: '1d' }
  )

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
      restaurantId: user.restaurantId
    }
  })
}
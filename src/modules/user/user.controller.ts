import { Request, Response, NextFunction } from 'express'
import * as userService from './user.service'
import { createUserSchema, updateUserSchema } from './user.schema'
import { AppError } from '../../utils/AppError'

export const getUsers = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.getUsers()
    res.json(users)
  } catch (error) {
    next(error)
  }
}

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const user = await userService.getUserById(id)

    if (!user) {
      return next(new AppError('User not found', 404))
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
}

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = createUserSchema.parse(req.body)

    const user = await userService.createUser(validatedData)

    res.status(201).json(user)
  } catch (error) {
    next(error)
  }
}

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const validatedData = updateUserSchema.parse(req.body)

    const user = await userService.updateUser(id, validatedData)

    res.json(user)
  } catch (error) {
    next(error)
  }
}

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    await userService.deleteUser(id)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}
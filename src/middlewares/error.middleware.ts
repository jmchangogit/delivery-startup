import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { AppError } from '../utils/AppError'

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const isDev = process.env.NODE_ENV !== 'production'

  if (isDev) {
    console.error('💥 ERROR:', err)
  }

  // ✅ ZOD VALIDATION
 if (err instanceof ZodError) {
  return res.status(400).json({
    status: 'fail',
    message: 'Validation error',
    errors: err.issues.map(issue => ({
      field: issue.path.length ? issue.path.join('.') : 'body',
      message: issue.message
    }))
  })
}

  // ✅ ERRORES CONTROLADOS
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'fail',
      message: err.message
    })
  }

  // ✅ ERROR INESPERADO
  return res.status(500).json({
    status: 'error',
    message: isDev ? err.message : 'Something went wrong'
  })
}
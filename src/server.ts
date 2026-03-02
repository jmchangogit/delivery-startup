import express from 'express'
import productRoutes from "./modules/product/product.routes";
import userRoutes from './modules/user/user.routes'
import orderRoutes from './modules/order/order.routes'
import authRoutes from './modules/auth/auth.routes'
import { AppError } from './utils/AppError'
import { httpLogger } from './middlewares/httpLogger.middleware'
import { logger } from './utils/logger'
import { errorHandler } from './middlewares/error.middleware'

const app = express()

app.use(express.json())

// 🔥 Logger automático de requests
app.use(httpLogger)

// Prefijo API profesional
app.use('/api/users', userRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)

// 🔴 404 handler
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404))
})

// 🔴 Error handler global
app.use(errorHandler)

app.listen(3000, () => {
  logger.info('🚀 Server running on http://localhost:3000')
})
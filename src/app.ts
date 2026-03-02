import express from 'express'
import * as userController from './modules/user/user.controller.js'
import orderRoutes from './modules/order/order.routes.js'
import authRoutes from './modules/auth/auth.routes.js'
import productRoutes from "./modules/product/product.routes.js";

const app = express()

app.use(express.json())

// Users
app.get('/users', userController.getUsers)
app.post('/users', userController.createUser)
//products
app.use('/api/products', productRoutes)
// Orders
app.use('/api/orders', orderRoutes)
//auth
app.use('/api/auth', authRoutes)


export default app
import { Router } from 'express'
import { registerOwnerController, loginController } from './auth.controller'

const router = Router()

router.post('/register-owner', registerOwnerController)
router.post('/login', loginController)

export default router
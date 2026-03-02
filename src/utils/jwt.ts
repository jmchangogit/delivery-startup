import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET!

export const signToken = (payload: {
  id: number
  role: string
}) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '1d',
  })
}

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET)
}
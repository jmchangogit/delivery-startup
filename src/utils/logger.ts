import pino from 'pino'

export const logger = pino({
  level: 'info',
  transport: {
    target: 'pino-pretty', // Solo para desarrollo
    options: {
      colorize: true
    }
  }
})
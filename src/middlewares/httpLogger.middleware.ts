import pinoHttp, { Options } from 'pino-http'
import { logger } from '../utils/logger'
import { Request, Response } from 'express'

export const httpLogger = pinoHttp({
  logger,

  customLogLevel: (
    req: Request,
    res: Response,
    err?: Error
  ) => {

    if (err || res.statusCode >= 500) return 'error'
    if (res.statusCode >= 400) return 'warn'
    return 'info'
  }
} as Options)
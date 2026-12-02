import type { RequestHandler } from 'express'
import { NotAuthorizedError } from '@ticketing-server/common'

/**
 * Middleware que exige que la solicitud corresponda a un usuario autenticado.
 *
 * Si no hay un usuario autenticado, lanza un error de autorización; de lo
 * contrario, continúa con el siguiente middleware.
 */
export const requireAuth: RequestHandler = (req, _res, next) => {
  if (!req.currentUser) {
    throw new NotAuthorizedError()
  }

  next()
}

import { ForbiddenError } from '@ticketing-server/common'
import type { RequestHandler } from 'express'
import type { Env } from '../config/env.js'

/**
 * Crea un middleware que valida el origen de las solicitudes entrantes.
 *
 * @param env - Configuración que contiene el origen permitido de la aplicación.
 * @returns Middleware de Express que rechaza las solicitudes cuyo origen no esté permitido.
 * @throws {ForbiddenError} Cuando el encabezado `Origin` no coincide con `APP_ORIGIN`.
 */
export const validateOrigin =
  (env: Pick<Env, 'APP_ORIGIN'>): RequestHandler =>
  (req, _res, next) => {
    const origin = req.get('Origin')

    if (origin !== env.APP_ORIGIN) {
      throw new ForbiddenError('Petición desde un origen no permitido')
    }

    next()
  }
import type {
  UserPayload,
} from '@ticketing-server/common'

declare global {
  namespace Express {
    interface Request {
      /** Datos del usuario autenticado establecidos por el middleware de autenticación. */
      currentUser?: UserPayload
    }
  }
}

export {}

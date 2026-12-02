import { Router } from 'express'
import type { RequestHandler } from 'express'
import { validateRequest } from '@ticketing-server/common'
import type { TicketController } from '../controllers/ticket.controller.js'
import { TICKET_ROUTES_PATH } from '../constants/ticket-routes-path.const.js'
import { requireAuth } from '../middlewares/require-auth.middleware.js'
import { createTicketSchema, updateTicketSchema } from '../schemas/ticket.schema.js'

/**
 * Crea el router de tickets y registra sus rutas.
 *
 * @param controller Controlador que gestiona las operaciones de tickets.
 * @param currentUser Middleware que obtiene y valida el usuario autenticado.
 * @param validateOrigin Middleware que valida el origen de las solicitudes que modifican datos.
 * @returns Router de Express configurado con las rutas de tickets.
 */
export const createTicketRouter = (
  controller: TicketController,
  currentUser: RequestHandler,
  validateOrigin: RequestHandler,
): Router => {
  const router = Router()

  router.get(TICKET_ROUTES_PATH.ROOT, controller.getTickets)
  router.get(TICKET_ROUTES_PATH.BY_ID, controller.getTicket)

  router.post(
    TICKET_ROUTES_PATH.ROOT,
    validateOrigin,
    currentUser,
    requireAuth,
    validateRequest(createTicketSchema),
    controller.createTicket,
  )

  router.put(
    TICKET_ROUTES_PATH.BY_ID,
    validateOrigin,
    currentUser,
    requireAuth,
    validateRequest(updateTicketSchema),
    controller.updateTicket,
  )

  return router
}

import { TicketController } from './controllers/ticket.controller.js'
import { MongoTicketRepository } from './repositories/ticket.repository.js'
import { TicketService } from './services/ticket.service.js'

/**
 * Crea las dependencias del módulo de tickets.
 * @returns Contenedor con el controlador de tickets.
 */
export const createContainer = () => {
  const ticketRepository = new MongoTicketRepository()
  const ticketService = new TicketService(ticketRepository)
  const ticketController = new TicketController(ticketService)

  return { ticketController }
}

/** Dependencias expuestas por el contenedor de tickets. */
export type Container = ReturnType<typeof createContainer>

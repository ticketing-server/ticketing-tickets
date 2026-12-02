import { JwtService } from '@ticketing-server/common'
import type { Env } from './config/env.js'
import { TicketController } from './controllers/ticket.controller.js'
import { MongoTicketRepository } from './repositories/ticket.repository.js'
import { TicketService } from './services/ticket.service.js'

/**
 * Crea las dependencias del módulo de tickets.
 * @param env Configuración utilizada para verificar los tokens JWT.
 * @returns Contenedor con el controlador de tickets y el servicio JWT.
 */
export const createContainer = (env: Env) => {
  const ticketRepository = new MongoTicketRepository()
  const ticketService = new TicketService(ticketRepository)
  const ticketController = new TicketController(ticketService)
  const jwtService = new JwtService({
    secret: env.JWT_SECRET,
    issuer: env.JWT_ISSUER,
    audience: env.JWT_AUDIENCE,
  })

  return { ticketController, jwtService }
}

/** Dependencias expuestas por el contenedor de tickets. */
export type Container = ReturnType<typeof createContainer>

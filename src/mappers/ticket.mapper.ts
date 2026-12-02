import type { TicketDocument } from '../models/ticket.model.js'
import type { TicketResponse } from '../schemas/ticket.schema.js'

/**
 * Convierte un documento de ticket en la respuesta pública de la API.
 * El precio se expresa en unidades monetarias en lugar de centavos.
 *
 * @param ticket Documento de ticket que se va a convertir.
 * @returns La representación del ticket para la respuesta de la API.
 */
export const toTicketResponse = (ticket: TicketDocument): TicketResponse => {
  return {
    id: ticket._id.toString(),
    title: ticket.title,
    price: ticket.priceInCents / 100,
    userId: ticket.userId,
    version: ticket.version,
    createdAt: ticket.createdAt.toISOString(),
    updatedAt: ticket.updatedAt.toISOString(),
  }
}

import type {
  CreateTicketInput,
  TicketResponse,
  UpdateTicketInput,
} from '../schemas/ticket.schema.js'

/** Representa los datos públicos de un ticket. */
export type TicketDto = TicketResponse

/** Contiene los datos necesarios para crear un ticket. */
export interface CreateTicketDto extends CreateTicketInput {
  /** Identificador del usuario propietario. */
  userId: string
}

/** Contiene los datos que reemplazan el título y el precio de un ticket. */
export type UpdateTicketDto = UpdateTicketInput

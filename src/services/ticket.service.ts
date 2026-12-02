import mongoose from 'mongoose'
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '@ticketing-server/common'
import { Ticket } from '../models/ticket.model.js'
import { toTicketResponse } from '../mappers/ticket.mapper.js'
import {
  ticketIdSchema,
  type CreateTicketInput,
  type UpdateTicketInput,
  type TicketResponse,
} from '../schemas/ticket.schema.js'

/**
 * Gestiona la creación, consulta y actualización de tickets.
 */
export class TicketService {
  /**
   * Crea un ticket asociado al usuario indicado.
   * @param input Datos validados para crear el ticket.
   * @param userId Identificador del usuario propietario del ticket.
   * @returns Los datos públicos del ticket creado.
   */
  async create(input: CreateTicketInput, userId: string): Promise<TicketResponse> {
    const ticket = await Ticket.create({
      title: input.title,
      priceInCents: Math.round(input.price * 100),
      userId,
    })

    return toTicketResponse(ticket)
  }

  /**
   * Obtiene todos los tickets, ordenados desde el más reciente.
   * @returns Los datos públicos de los tickets encontrados.
   */
  async findAll(): Promise<TicketResponse[]> {
    const tickets = await Ticket.find({}).sort({ createdAt: -1 }).exec()

    return tickets.map(toTicketResponse)
  }

  /**
   * Busca un ticket por su identificador.
   * @param id Identificador del ticket.
   * @returns Los datos públicos del ticket encontrado.
   * @throws BadRequestError Si el identificador no tiene un formato válido.
   * @throws NotFoundError Si no existe un ticket con ese identificador.
   */
  async findById(id: string): Promise<TicketResponse> {
    this.validateId(id)

    const ticket = await Ticket.findById(id).exec()

    if (!ticket) {
      throw new NotFoundError('Ticket no encontrado')
    }

    return toTicketResponse(ticket)
  }

  /**
   * Actualiza un ticket si pertenece al usuario indicado.
   * @param id Identificador del ticket que se actualizará.
   * @param input Datos validados que reemplazan el título y el precio actuales.
   * @param userId Identificador del usuario que solicita la actualización.
   * @returns Los datos públicos del ticket actualizado.
   * @throws BadRequestError Si el identificador no tiene un formato válido.
   * @throws NotFoundError Si no existe un ticket con ese identificador.
   * @throws ForbiddenError Si el ticket pertenece a otro usuario.
   * @throws ConflictError Si el ticket fue modificado por otra solicitud.
   */
  async update(id: string, input: UpdateTicketInput, userId: string): Promise<TicketResponse> {
    this.validateId(id)

    const ticket = await Ticket.findById(id).exec()

    if (!ticket) {
      throw new NotFoundError('Ticket no encontrado')
    }

    if (ticket.userId !== userId) {
      throw new ForbiddenError('No eres el propietario de este ticket')
    }

    ticket.set({
      title: input.title,
      priceInCents: Math.round(input.price * 100),
    })

    try {
      await ticket.save()
    } catch (error) {
      if (error instanceof mongoose.Error.VersionError) {
        throw new ConflictError('El ticket fue modificado por otra solicitud')
      }

      throw error
    }

    return toTicketResponse(ticket)
  }

  /**
   * Comprueba que el identificador tenga el formato esperado.
   * @param id Identificador que se validará.
   * @throws BadRequestError Si el identificador no tiene un formato válido.
   */
  private validateId(id: string): void {
    if (!ticketIdSchema.safeParse(id).success) {
      throw new BadRequestError('ID de ticket inválido')
    }
  }
}

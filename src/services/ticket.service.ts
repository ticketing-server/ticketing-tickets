import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '@ticketing-server/common'
import type { TicketDto } from '../dto/ticket.dto.js'
import type { TicketRepository } from '../interfaces/ticket-repository.interface.js'
import {
  ticketIdSchema,
  type CreateTicketInput,
  type UpdateTicketInput,
} from '../schemas/ticket.schema.js'

/**
 * Gestiona la creación, consulta y actualización de tickets.
 */
export class TicketService {
  /**
   * Crea el servicio con su dependencia de persistencia.
   * @param ticketRepository Repositorio para consultar y guardar tickets.
   */
  constructor(private readonly ticketRepository: TicketRepository) {}

  /**
   * Crea un ticket asociado al usuario indicado.
   * @param input Datos validados para crear el ticket.
   * @param userId Identificador del usuario propietario del ticket.
   * @returns Los datos públicos del ticket creado.
   */
  async create(input: CreateTicketInput, userId: string): Promise<TicketDto> {
    return this.ticketRepository.create({
      title: input.title,
      price: input.price,
      userId,
    })
  }

  /**
   * Obtiene todos los tickets, ordenados desde el más reciente.
   * @returns Los datos públicos de los tickets encontrados.
   */
  async findAll(): Promise<TicketDto[]> {
    return this.ticketRepository.findAll()
  }

  /**
   * Busca un ticket por su identificador.
   * @param id Identificador del ticket.
   * @returns Los datos públicos del ticket encontrado.
   * @throws BadRequestError Si el identificador no tiene un formato válido.
   * @throws NotFoundError Si no existe un ticket con ese identificador.
   */
  async findById(id: string): Promise<TicketDto> {
    this.validateId(id)

    const ticket = await this.ticketRepository.findById(id)

    if (!ticket) {
      throw new NotFoundError('Ticket no encontrado')
    }

    return ticket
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
  async update(id: string, input: UpdateTicketInput, userId: string): Promise<TicketDto> {
    this.validateId(id)

    const ticket = await this.ticketRepository.findById(id)

    if (!ticket) {
      throw new NotFoundError('Ticket no encontrado')
    }

    if (ticket.userId !== userId) {
      throw new ForbiddenError('No eres el propietario de este ticket')
    }

    const updatedTicket = await this.ticketRepository.update(id, input, ticket.version)

    if (!updatedTicket) {
      throw new ConflictError('El ticket fue modificado por otra solicitud')
    }

    return updatedTicket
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

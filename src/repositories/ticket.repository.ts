import mongoose from 'mongoose'
import type { CreateTicketDto, TicketDto, UpdateTicketDto } from '../dto/ticket.dto.js'
import type { TicketRepository } from '../interfaces/ticket-repository.interface.js'
import { toTicketResponse } from '../mappers/ticket.mapper.js'
import { Ticket } from '../models/ticket.model.js'

/** Repositorio de tickets almacenados en MongoDB. */
export class MongoTicketRepository implements TicketRepository {
  /**
   * Crea un ticket en MongoDB.
   * @param data Datos del ticket y su propietario.
   * @returns Los datos públicos del ticket creado.
   */
  async create(data: CreateTicketDto): Promise<TicketDto> {
    const ticket = await Ticket.create({
      title: data.title,
      priceInCents: Math.round(data.price * 100),
      userId: data.userId,
    })

    return toTicketResponse(ticket)
  }

  /**
   * Obtiene todos los tickets, ordenados desde el más reciente.
   * @returns Los datos públicos de los tickets.
   */
  async findAll(): Promise<TicketDto[]> {
    const tickets = await Ticket.find({}).sort({ createdAt: -1 }).exec()

    return tickets.map(toTicketResponse)
  }

  /**
   * Busca un ticket por su identificador.
   * @param id Identificador del ticket.
   * @returns El ticket encontrado o `null` si no existe.
   */
  async findById(id: string): Promise<TicketDto | null> {
    const ticket = await Ticket.findById(id).exec()

    return ticket ? toTicketResponse(ticket) : null
  }

  /**
   * Guarda los cambios únicamente si la versión sigue siendo la esperada.
   * @param id Identificador del ticket.
   * @param data Nuevo título y precio.
   * @param expectedVersion Versión observada antes de la actualización.
   * @returns El ticket actualizado o `null` si cambió o dejó de existir.
   */
  async update(id: string, data: UpdateTicketDto, expectedVersion: number): Promise<TicketDto | null> {
    const ticket = await Ticket.findOne({ _id: id, version: expectedVersion }).exec()

    if (!ticket) {
      return null
    }

    ticket.set({
      title: data.title,
      priceInCents: Math.round(data.price * 100),
    })

    try {
      await ticket.save()
    } catch (error) {
      if (error instanceof mongoose.Error.VersionError) {
        return null
      }

      throw error
    }

    return toTicketResponse(ticket)
  }
}

import type { RequestHandler } from 'express'
import { BadRequestError, NotAuthorizedError } from '@ticketing-server/common'
import { TicketService } from '../services/ticket.service.js'
import type {
  CreateTicketInput,
  UpdateTicketInput,
  TicketResponse,
} from '../schemas/ticket.schema.js'
import type { TicketParams } from '../types/ticket-params.type.js'

/**
 * Controlador encargado de gestionar la creación, consulta y actualización de tickets.
 */
export class TicketController {
  /**
   * Crea una instancia del controlador de tickets.
   *
   * @param ticketService Servicio que contiene la lógica de negocio de los tickets.
   */
  constructor(private readonly ticketService: TicketService) {}

  /**
   * Crea un ticket asociado al usuario autenticado.
   *
   * @param req Solicitud HTTP con los datos del ticket en el cuerpo y el usuario autenticado.
   * @param res Respuesta HTTP con el ticket creado.
   * @throws NotAuthorizedError Si la solicitud no tiene un usuario autenticado.
   */
  createTicket: RequestHandler<Record<string, never>, TicketResponse, CreateTicketInput> = async (
    req,
    res,
  ) => {
    if (!req.currentUser) {
      throw new NotAuthorizedError()
    }

    const ticket = await this.ticketService.create(req.body, req.currentUser.id)

    res.status(201).json(ticket)
  }

  /**
   * Obtiene todos los tickets disponibles.
   *
   * @param _req Solicitud HTTP que no requiere parámetros.
   * @param res Respuesta HTTP con la lista de tickets.
   */
  getTickets: RequestHandler = async (_req, res) => {
    const tickets = await this.ticketService.findAll()

    res.status(200).json(tickets)
  }

  /**
   * Busca un ticket por su identificador.
   *
   * @param req Solicitud HTTP con el identificador en los parámetros de ruta.
   * @param res Respuesta HTTP con el ticket encontrado.
   * @throws BadRequestError Si falta el identificador o tiene un formato inválido.
   * @throws NotFoundError Si no existe un ticket con ese identificador.
   */
  getTicket: RequestHandler<TicketParams> = async (req, res) => {
    const { id } = req.params

    if (!id) {
      throw new BadRequestError('El ID del ticket es obligatorio')
    }

    const ticket = await this.ticketService.findById(id)

    res.status(200).json(ticket)
  }

  /**
   * Actualiza un ticket del usuario autenticado.
   *
   * @param req Solicitud HTTP con el identificador en la ruta y los datos en el cuerpo.
   * @param res Respuesta HTTP con el ticket actualizado.
   * @throws NotAuthorizedError Si la solicitud no tiene un usuario autenticado.
   * @throws BadRequestError Si el identificador tiene un formato inválido.
   * @throws NotFoundError Si no existe un ticket con ese identificador.
   * @throws ForbiddenError Si el ticket pertenece a otro usuario.
   * @throws ConflictError Si el ticket fue modificado por otra solicitud.
   */
  updateTicket: RequestHandler<TicketParams, TicketResponse, UpdateTicketInput> = async (
    req,
    res,
  ) => {
    const { id } = req.params

    if (!req.currentUser) {
      throw new NotAuthorizedError()
    }

    const ticket = await this.ticketService.update(id, req.body, req.currentUser.id)

    res.status(200).json(ticket)
  }
}

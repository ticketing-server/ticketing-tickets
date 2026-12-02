import { z } from 'zod'
import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi'

import {
  createTicketSchema,
  updateTicketSchema,
  ticketResponseSchema,
  ticketIdSchema,
} from '../schemas/ticket.schema.js'
import { errorResponses } from './error.openapi.js'

export function registerTicketDocumentation(registry: OpenAPIRegistry): void {
  const Ticket = registry.register('Ticket', ticketResponseSchema)

  const CreateTicket = registry.register('CreateTicket', createTicketSchema)

  const UpdateTicket = registry.register('UpdateTicket', updateTicketSchema)

  const jsonContent = (schema: z.ZodType) => ({
    'application/json': { schema },
  })

  const body = (schema: z.ZodType) => ({
    required: true,
    content: jsonContent(schema),
  })

  const params = z.object({
    id: ticketIdSchema,
  })

  registry.registerPath({
    method: 'post',
    path: '/api/tickets',
    operationId: 'createTicket',
    tags: ['Tickets'],
    summary: 'Crear un ticket',
    description: 'Crea un ticket asociado al usuario autenticado.',
    security: [{ cookieAuth: [] }],
    request: {
      body: body(CreateTicket),
    },
    responses: {
      201: {
        description: 'Ticket creado correctamente.',
        content: jsonContent(Ticket),
      },
      400: errorResponses[400],
      401: errorResponses[401],
      403: errorResponses[403],
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })

  registry.registerPath({
    method: 'get',
    path: '/api/tickets',
    operationId: 'getTickets',
    tags: ['Tickets'],
    summary: 'Consultar todos los tickets',
    description: 'Devuelve la lista de tickets disponibles.',
    security: [],
    responses: {
      200: {
        description: 'Lista de tickets.',
        content: jsonContent(z.array(Ticket)),
      },
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })

  registry.registerPath({
    method: 'get',
    path: '/api/tickets/{id}',
    operationId: 'getTicket',
    tags: ['Tickets'],
    summary: 'Consultar un ticket por ID',
    description: 'Busca un ticket por su identificador único.',
    security: [],
    request: { params },
    responses: {
      200: {
        description: 'Ticket encontrado.',
        content: jsonContent(Ticket),
      },
      400: errorResponses[400],
      404: errorResponses[404],
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })

  registry.registerPath({
    method: 'put',
    path: '/api/tickets/{id}',
    operationId: 'updateTicket',
    tags: ['Tickets'],
    summary: 'Actualizar un ticket',
    description: 'Actualiza un ticket propiedad del usuario autenticado.',
    security: [{ cookieAuth: [] }],
    request: {
      params,
      body: body(UpdateTicket),
    },
    responses: {
      200: {
        description: 'Ticket actualizado correctamente.',
        content: jsonContent(Ticket),
      },
      400: errorResponses[400],
      401: errorResponses[401],
      403: errorResponses[403],
      404: errorResponses[404],
      409: errorResponses[409],
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })
}

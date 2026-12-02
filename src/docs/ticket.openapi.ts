import { z } from 'zod'
import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi'
import { GENERAL_ROUTES_PATH } from '../constants/general-routes-path.const.js'
import { TICKET_ID_PARAM, TICKET_ROUTES_PATH } from '../constants/ticket-routes-path.const.js'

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

  const params = z.object({ [TICKET_ID_PARAM]: ticketIdSchema })
  const collectionPath = `${GENERAL_ROUTES_PATH.TICKETS}${
    TICKET_ROUTES_PATH.ROOT === '/' ? '' : TICKET_ROUTES_PATH.ROOT
  }`
  const ticketPath = `${GENERAL_ROUTES_PATH.TICKETS}${TICKET_ROUTES_PATH.BY_ID.replace(
    /:([a-zA-Z0-9_]+)/g,
    '{$1}',
  )}`

  registry.registerPath({
    method: 'post',
    path: collectionPath,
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
    path: collectionPath,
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
    path: ticketPath,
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
    path: ticketPath,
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

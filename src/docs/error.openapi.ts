import { registry } from './openapi.registry.js'
import { errorResponseSchema as ticketErrorResponseSchema } from '../schemas/ticket.schema.js'

/**
 * Esquema estándar de respuesta de errores del servicio.
 */
export const errorResponseSchema = registry.register('ErrorResponse', ticketErrorResponseSchema)

/**
 * Construye la documentación de una respuesta HTTP de error.
 *
 * @param description Descripción del error HTTP.
 * @returns Configuración de la respuesta OpenAPI.
 */
export const createErrorResponse = (description: string) => ({
  description,
  content: {
    'application/json': {
      schema: errorResponseSchema,
    },
  },
})

/**
 * Respuestas HTTP de error reutilizables.
 */
export const errorResponses = {
  400: createErrorResponse('Solicitud inválida.'),
  401: createErrorResponse('Usuario no autenticado.'),
  403: createErrorResponse('Solicitud no permitida.'),
  404: createErrorResponse('Ticket no encontrado.'),
  409: createErrorResponse('Conflicto al actualizar el ticket.'),
  429: createErrorResponse('Límite de solicitudes excedido.'),
  500: createErrorResponse('Error interno del servidor.'),
  503: createErrorResponse('Servicio temporalmente no disponible.'),
}

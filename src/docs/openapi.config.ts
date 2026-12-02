import { OpenApiGeneratorV31 } from '@asteasolutions/zod-to-openapi'
import { registry } from './openapi.registry.js'
import { registerTicketDocumentation } from './ticket.openapi.js'

/**
 * Genera la especificación OpenAPI 3.1 del microservicio de tickets.
 *
 * @returns Documento OpenAPI generado.
 */
export const generateOpenApiDocument = () => {
  registerTicketDocumentation(registry)

  const generator = new OpenApiGeneratorV31(registry.definitions)

  return generator.generateDocument({
    openapi: '3.1.0',

    info: {
      title: 'Ticketing Tickets API',
      version: '1.0.0',
      description:
        'Microservicio responsable de la creación, consulta y actualización de tickets de Ticketing Platform.',

      license: {
        name: 'ISC',
        identifier: 'ISC',
      },
    },

    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Entorno de desarrollo local',
      },
    ],

    tags: [
      {
        name: 'Tickets',
        description: 'Operaciones de gestión de tickets.',
      },
    ],
  })
}

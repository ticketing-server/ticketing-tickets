import { extendZodWithOpenApi, OpenAPIRegistry } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)

/**
 * Registro central de esquemas y operaciones OpenAPI del microservicio
 * de tickets.
 */
export const registry = new OpenAPIRegistry()

registry.registerComponent('securitySchemes', 'cookieAuth', {
  type: 'apiKey',
  in: 'cookie',
  name: process.env.SESSION_NAME ?? 'session',
})

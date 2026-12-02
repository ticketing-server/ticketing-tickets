import { readFileSync } from 'node:fs'
import type { Express } from 'express'
import swaggerUi from 'swagger-ui-express'

/**
 * Configura la documentación interactiva Swagger UI.
 *
 * @param app Instancia de la aplicación Express.
 */
export const configureSwagger = (app: Express): void => {
  const documentPath = new URL('../../docs/openapi.json', import.meta.url)

  const document: unknown = JSON.parse(readFileSync(documentPath, 'utf8'))

  app.get('/api/tickets/openapi.json', (_req, res) => {
    res.json(document)
  })

  app.use(
    '/api/tickets/docs',
    swaggerUi.serve,
    swaggerUi.setup(undefined, {
      explorer: false,

      customSiteTitle: 'Ticketing Tickets API',

      swaggerOptions: {
        url: '/api/tickets/openapi.json',
        persistAuthorization: false,
      },
    }),
  )
}

import type { Express } from 'express'
import swaggerUi from 'swagger-ui-express'
import { DOCS_ROUTES_PATH } from '../constants/docs-routes-path.const.js'
import { generateOpenApiDocument } from './openapi.config.js'

/**
 * Configura la documentación interactiva Swagger UI.
 *
 * @param app Instancia de la aplicación Express.
 */
export const configureSwagger = (app: Express): void => {
  const document = generateOpenApiDocument()

  app.get(DOCS_ROUTES_PATH.OPENAPI, (_req, res) => {
    res.json(document)
  })

  app.use(
    DOCS_ROUTES_PATH.UI,
    swaggerUi.serve,
    swaggerUi.setup(undefined, {
      explorer: false,

      customSiteTitle: 'Ticketing Tickets API',

      swaggerOptions: {
        url: DOCS_ROUTES_PATH.OPENAPI,
        persistAuthorization: false,
      },
    }),
  )
}

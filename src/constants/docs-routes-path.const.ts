import { GENERAL_ROUTES_PATH } from './general-routes-path.const.js'

/** Rutas de documentación del servicio. */
export const DOCS_ROUTES_PATH = {
  UI: `${GENERAL_ROUTES_PATH.TICKETS}/docs`,
  OPENAPI: `${GENERAL_ROUTES_PATH.TICKETS}/openapi.json`,
} as const

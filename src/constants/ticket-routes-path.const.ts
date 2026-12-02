/** Nombre del parámetro utilizado en las rutas de tickets y su documentación. */
export const TICKET_ID_PARAM = 'id'

/** Rutas relativas del router de tickets. */
export const TICKET_ROUTES_PATH = {
  ROOT: '/',
  BY_ID: `/:${TICKET_ID_PARAM}`,
} as const

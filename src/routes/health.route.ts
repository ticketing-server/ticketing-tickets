import { Router } from 'express'
import { HEALTH_ROUTES_PATH } from '../constants/health-routes-path.const.js'
import { isDatabaseConnected } from '../database/connection.js'

/** Crea las rutas de actividad y disponibilidad del servicio. */
export const createHealthRouter = (): Router => {
  const router = Router()

  router.get(HEALTH_ROUTES_PATH.LIVE, (_req, res) => {
    res.status(200).json({ status: 'ok' })
  })

  router.get(HEALTH_ROUTES_PATH.READY, (_req, res) => {
    const ready = isDatabaseConnected()

    res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'not_ready' })
  })

  return router
}

import { createApp } from './app.js'
import { loadEnv } from './config/env.js'
import { createContainer } from './container.js'
import { connectDatabase, disconnectDatabase } from './database/connection.js'

async function bootstrap(): Promise<void> {
  const env = loadEnv()
  const container = createContainer(env)

  await connectDatabase(env.MONGO_URI)

  const app = createApp(env, container)

  const server = app.listen(env.PORT, () => {
    console.info(`El servicio de tickets está corriendo en el puerto ${env.PORT}`)
  })

  let shuttingDown = false

  const shutdown = (signal: string): void => {
    if (shuttingDown) {
      return
    }

    shuttingDown = true

    console.info(`Recibida señal ${signal}. Cerrando...`)

    const timeout = setTimeout(() => {
      process.exit(1)
    }, 10_000)

    timeout.unref()

    server.close((error) => {
      void disconnectDatabase()
        .then(() => {
          clearTimeout(timeout)
          if (error) {
            console.error('Error al cerrar el servidor HTTP', error)
          }
          process.exit(error ? 1 : 0)
        })
        .catch((disconnectError: unknown) => {
          console.error('Error al desconectar la base de datos', disconnectError)
          process.exit(1)
        })
    })
  }

  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
}

bootstrap().catch((error: unknown) => {
  console.error('Error al iniciar el servicio de tickets', error)
  process.exit(1)
})

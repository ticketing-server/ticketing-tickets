import { z } from 'zod'

/**
 * Esquema para validar identificadores de tickets con formato hexadecimal de 24 caracteres.
 */
export const ticketIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, 'El ID del ticket es inválido')
  .meta({
    description: 'Identificador único del ticket con formato hexadecimal.',
    example: '507f1f77bcf86cd799439011',
  })

/**
 * Esquema para validar títulos de tickets.
 * Elimina los espacios externos y exige entre 1 y 150 caracteres.
 */
export const ticketTitleSchema = z
  .string()
  .trim()
  .min(1, 'El título es obligatorio')
  .max(150, 'El título es demasiado largo')
  .meta({
    description: 'Título del ticket; entre 1 y 150 caracteres.',
    example: 'Concierto de rock',
  })

/**
 * Esquema para validar precios positivos de hasta 100 000,
 * con un máximo de dos decimales.
 */
export const ticketPriceSchema = z
  .number()
  .positive('El precio debe ser mayor que cero')
  .max(100_000, 'El precio no puede superar 100 000')
  .multipleOf(0.01, 'Máximo dos decimales')
  .meta({
    description: 'Precio positivo del ticket, hasta 100 000 y dos decimales.',
    example: 49.99,
    multipleOf: 0.01,
  })

/**
 * Esquema para validar los datos requeridos al crear un ticket.
 * Rechaza propiedades adicionales.
 */
export const createTicketSchema = z.strictObject({
  title: ticketTitleSchema,
  price: ticketPriceSchema,
})

/**
 * Esquema para validar los datos de actualización de un ticket.
 * Utiliza las mismas reglas que el esquema de creación.
 */
export const updateTicketSchema = createTicketSchema

/**
 * Esquema para validar la respuesta de un ticket,
 * incluidos su propietario, versión y fechas de creación y actualización.
 */
export const ticketResponseSchema = z.object({
  id: ticketIdSchema,
  title: ticketTitleSchema,
  price: ticketPriceSchema,
  userId: z.string().meta({
    description: 'Identificador del usuario propietario del ticket.',
    example: 'user_123',
  }),
  version: z.number().int().nonnegative().meta({
    description: 'Versión del ticket utilizada para controlar actualizaciones concurrentes.',
    example: 0,
  }),
  createdAt: z.iso.datetime().meta({
    description: 'Fecha de creación en formato ISO 8601.',
    example: '2026-01-15T10:30:00.000Z',
  }),
  updatedAt: z.iso.datetime().meta({
    description: 'Fecha de última actualización en formato ISO 8601.',
    example: '2026-01-15T10:30:00.000Z',
  }),
})

/**
 * Esquema para validar la estructura de una respuesta de error.
 * Cada error incluye un mensaje y, opcionalmente, el campo relacionado.
 */
export const errorResponseSchema = z.object({
  errors: z
    .array(
      z.object({
        message: z.string().meta({
          description: 'Mensaje descriptivo del error.',
          example: 'El título es obligatorio',
        }),
        field: z.string().optional().meta({
          description: 'Campo relacionado con el error, si corresponde.',
          example: 'title',
        }),
      }),
    )
    .meta({
      description: 'Errores devueltos por la solicitud.',
    }),
})

/**
 * Datos validados requeridos para crear un ticket.
 */
export type CreateTicketInput = z.infer<typeof createTicketSchema>

/**
 * Datos validados para actualizar un ticket.
 */
export type UpdateTicketInput = z.infer<typeof updateTicketSchema>

/**
 * Datos validados que representan un ticket en una respuesta.
 */
export type TicketResponse = z.infer<typeof ticketResponseSchema>

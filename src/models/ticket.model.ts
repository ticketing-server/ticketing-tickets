import { Schema, model } from 'mongoose'
import type { InferSchemaType, HydratedDocument } from 'mongoose'

/**
 * Representa los datos de un ticket almacenado, incluidas su versión y sus marcas de tiempo.
 */
export interface Ticket {
  /** Título descriptivo del ticket. */
  title: string
  /** Precio del ticket expresado en centavos. */
  priceInCents: number
  /** Identificador del usuario propietario del ticket. */
  userId: string
  /** Fecha de creación del registro. */
  createdAt: Date
  /** Fecha de la última actualización del registro. */
  updatedAt: Date
  /** Versión del documento, utilizada para controlar actualizaciones concurrentes. */
  version: number
}

/** Esquema que define la validación y las opciones de los documentos de ticket. */
const ticketSchema = new Schema<Ticket>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    priceInCents: {
      type: Number,
      required: true,
      min: 1,
      max: 10_000_000,
      validate: {
        validator: Number.isSafeInteger,
        message: 'El precio debe ser un número entero',
      },
    },

    userId: {
      type: String,
      required: true,
      immutable: true,
    },
  },
  {
    collection: 'tickets',
    timestamps: true,
    versionKey: 'version',
    optimisticConcurrency: true,
  },
)

/** Tipo inferido a partir del esquema de ticket. */
export type TicketEntity = InferSchemaType<typeof ticketSchema>

/** Tipo de documento de Mongoose hidratado para un ticket. */
export type TicketDocument = HydratedDocument<TicketEntity>

/** Modelo de Mongoose para interactuar con los documentos de ticket. */
export const Ticket = model('Ticket', ticketSchema)

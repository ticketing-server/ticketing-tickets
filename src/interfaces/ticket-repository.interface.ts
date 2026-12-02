import type { CreateTicketDto, TicketDto, UpdateTicketDto } from '../dto/ticket.dto.js'

/** Contrato de acceso a los datos de tickets, independiente de su persistencia. */
export interface TicketRepository {
  /**
   * Crea un ticket.
   * @param data Datos del ticket y su propietario.
   * @returns Los datos públicos del ticket creado.
   */
  create(data: CreateTicketDto): Promise<TicketDto>

  /**
   * Obtiene todos los tickets, ordenados desde el más reciente.
   * @returns Los datos públicos de los tickets.
   */
  findAll(): Promise<TicketDto[]>

  /**
   * Busca un ticket por su identificador.
   * @param id Identificador del ticket.
   * @returns El ticket encontrado o `null` si no existe.
   */
  findById(id: string): Promise<TicketDto | null>

  /**
   * Actualiza un ticket solo si conserva la versión indicada.
   * @param id Identificador del ticket.
   * @param data Nuevo título y precio.
   * @param expectedVersion Versión observada antes de la actualización.
   * @returns El ticket actualizado o `null` si cambió o dejó de existir.
   */
  update(id: string, data: UpdateTicketDto, expectedVersion: number): Promise<TicketDto | null>
}

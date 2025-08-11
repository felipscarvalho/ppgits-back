import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import Patient from './patient.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class PatientReport extends BaseModel {
  static table = 'psi.patient_reports'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare patientId: number

  @column()
  declare patientReport: string | null

  @column()
  declare catReport: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime | null

  @belongsTo(() => Patient)
  declare patient: BelongsTo<typeof Patient>
}

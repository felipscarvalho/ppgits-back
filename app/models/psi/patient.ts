import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasOne } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasOne } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import FollowUp from './follow_up.js'
import PatientReport from './patient_report.js'

export default class Patient extends BaseModel {
  static table = 'psi.patients'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare isActive: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime | null

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasOne(() => FollowUp)
  declare followUp: HasOne<typeof FollowUp>

  @hasOne(() => PatientReport)
  declare patientReport: HasOne<typeof PatientReport>
}

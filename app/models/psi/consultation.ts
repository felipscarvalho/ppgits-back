import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import FollowUp from './follow_up.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Consultation extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column.dateTime()
  declare date: DateTime

  @column()
  declare followUpId: number

  @column()
  declare happened: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime | null

  @belongsTo(() => FollowUp)
  declare follow_up: BelongsTo<typeof FollowUp>
}

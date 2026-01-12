import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import Ambients from './ambients.js'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Pmocs from './pmocs.js'

export default class Equipments extends BaseModel {
  static table = 'base.equipments'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare identifier: string

  @column({ columnName: 'ambient_id' })
  declare ambientId: number

  @belongsTo(() => Ambients)
  declare ambient: BelongsTo<typeof Ambients>

  @hasMany(() => Pmocs)
  declare options: HasMany<typeof Pmocs>

  @column.dateTime({ columnName: 'created_at', autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ columnName: 'updated_at', autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

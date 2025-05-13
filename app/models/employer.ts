import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import Adress from './adress.js'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { belongsTo } from '@adonisjs/lucid/orm'
import User from './user.js'

export default class Employer extends BaseModel {
  static table = 'base.employers'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare adress_id: number

  @column()
  declare company_name: string

  @column()
  declare cnpj: string

  @column()
  declare cnes: string

  @column()
  declare cnae: string

  @belongsTo(()=> Adress)
  declare adress: BelongsTo<typeof Adress>

  @hasMany(()=> User)
  declare user: HasMany<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import Adress from './adress.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { belongsTo } from '@adonisjs/lucid/orm'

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

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Module from '#models/module'

export default class Menu extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare system_id: number

  @column()
  declare path: string

  @column()
  declare nome: string

  @column()
  declare alias: string

  @column()
  declare icon: string

  @column()
  declare is_active: boolean

  @column()
  declare order: number

  @column()
  declare is_hidden: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Module, {
    foreignKey: 'system_id'
  })
  declare module: BelongsTo<typeof Module>
}
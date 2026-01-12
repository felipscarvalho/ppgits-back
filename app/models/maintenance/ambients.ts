import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Equipments from './equipments.js'

export default class Ambients extends BaseModel {
  static table = 'base.ambients'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare climatizedArea: number

  @column()
  declare thermalPower: number

  @hasMany(() => Equipments)
  declare equipments: HasMany<typeof Equipments>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

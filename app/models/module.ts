import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import User from './user.js'
import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class Module extends BaseModel {
  @column({ isPrimary: true })
  declare id: number
  
  @column()
  declare name: string

  @column()
  declare alias: string

  @hasMany(()=> User)
  declare user:  HasMany<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

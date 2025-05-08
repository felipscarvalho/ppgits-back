import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'

import Menu from '#models/menu'
import User from '#models/user'
import Group from './group.js'

export default class Module extends BaseModel {
  static table = 'base.modules'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare alias: string

  @hasMany(() => Menu, {
    foreignKey: 'system_id', // Relacionamento de Module para Menu
  })
  declare menus: HasMany<typeof Menu>

  @hasMany(() => User, {
    foreignKey: 'module_id', // Relacionamento de Module para User (provavelmente é module_id no user)
  })
  declare users: HasMany<typeof User>

  @hasMany(() => Group, {
    foreignKey: 'module_id', // Relacionamento de Module para Group (provavelmente é module_id no user)
  })
  declare group: HasMany<typeof Group>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

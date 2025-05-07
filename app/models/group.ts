import { DateTime } from 'luxon'
import { BaseModel, column, hasMany, belongsTo } from '@adonisjs/lucid/orm'
import type { HasMany, BelongsTo } from '@adonisjs/lucid/types/relations'

import GroupsRole from './groups_role.js'
import Module from './module.js'
import GroupsMenu from './groups_menu.js'

export default class Group extends BaseModel {
  static table = 'base.groups'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare module_id: number

  @column()
  declare name: string

  @hasMany(() => GroupsRole, {
    foreignKey: 'group_id'
  })
  declare group: HasMany<typeof GroupsRole>

  @belongsTo(() => Module, {
    foreignKey: 'module_id'
  })
  declare modules: BelongsTo<typeof Module>

  @hasMany(() => GroupsMenu, {
    foreignKey: 'group_id'
  })
  declare groups_menus: HasMany<typeof GroupsMenu>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
import { DateTime } from 'luxon'
import { BaseModel, belongsTo, hasMany, column } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'

import Module from '#models/module'
import GroupsMenu from './groups_menu.js'

export default class Menu extends BaseModel {
  static table = 'base.menus'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare system_id: number

  @column()
  declare parent_menu_id: number

  @column()
  declare path: string

  @column()
  declare name: string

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

  @belongsTo(() => Module, {
      foreignKey: 'system_id'
  })
  declare module: BelongsTo<typeof Module>

  @hasMany(() => GroupsMenu, {
    foreignKey: 'menu_id'
  })
  declare menu: HasMany<typeof GroupsMenu>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  
}

import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

import Group from './group.js'
import Menu from './menu.js'

export default class GroupsMenu extends BaseModel {
  static table = 'base.groups_menus'
  @column({ isPrimary: true })
  declare group_id: number

  @column({ isPrimary: true })
  declare menu_id: number

  @belongsTo(() => Group, {
      foreignKey: 'group_id'
  })
  declare groups_menus: BelongsTo<typeof Group>

  @belongsTo(() => Menu, {
    foreignKey: 'menu_id'
  })
  declare menus: BelongsTo<typeof Menu>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
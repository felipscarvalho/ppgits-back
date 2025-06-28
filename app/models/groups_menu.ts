import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

import Group from './group.js'
import Menu from './menu.js'

export default class GroupsMenu extends BaseModel {
  static table = 'base.groups_menus'

  @column({ isPrimary: true, columnName: 'group_id' })
  declare groupId: number

  @column({ isPrimary: true, columnName: 'menu_id' })
  declare menuId: number

  @belongsTo(() => Group, {
    foreignKey: 'group_id',
  })
  declare group: BelongsTo<typeof Group>

  @belongsTo(() => Menu, {
    foreignKey: 'menu_id',
  })
  declare menu: BelongsTo<typeof Menu>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}


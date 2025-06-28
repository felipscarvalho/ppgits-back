
import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

import Role from './role.js'
import Group from './group.js'

export default class GroupsRole extends BaseModel {
  static table = 'base.groups_roles'

  @column({ isPrimary: true, columnName: 'group_id' })
  declare groupId: number

  @column({ isPrimary: true, columnName: 'role_id' })
  declare roleId: number

  @belongsTo(() => Role, {
    foreignKey: 'role_id',
  })
  declare role: BelongsTo<typeof Role>

  @belongsTo(() => Group, {
    foreignKey: 'group_id',
  })
  declare group: BelongsTo<typeof Group>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}



import { DateTime } from 'luxon'
import { BaseModel, hasMany, column } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'

import UsersRole from './users_role.js'
import GroupsRole from './groups_role.js'

export default class Role extends BaseModel {
  static table = 'base.roles'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'module_id' })
  declare moduleId: number

  @column()
  declare name: string

  @column()
  declare cbo: string

  @hasMany(() => UsersRole, {
    foreignKey: 'role_id',
  })
  declare usersRoles: HasMany<typeof UsersRole>

  @hasMany(() => GroupsRole, {
    foreignKey: 'role_id',
  })
  declare groupsRoles: HasMany<typeof GroupsRole>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}


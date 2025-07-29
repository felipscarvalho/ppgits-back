import { DateTime } from 'luxon'
import { BaseModel, hasMany, column } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { compose } from '@adonisjs/core/helpers'

import UsersRole from '#models/user_roles'
import Job from '#models/job'
import RoleMenu from '#models/role_menu'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class Role extends compose(BaseModel, SoftDeletes) {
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

  @hasMany(() => RoleMenu)
  declare roleMenus: HasMany<typeof RoleMenu>

  @hasMany(() => Job)
  declare jobs: HasMany<typeof Job>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}

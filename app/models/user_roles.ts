import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { compose } from '@adonisjs/core/helpers'

import User from '#models/user'
import Role from '#models/role'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class UserRoles extends compose(BaseModel, SoftDeletes) {
  static table = 'base.users_roles'

  @column({ isPrimary: true, columnName: 'user_id' })
  declare userId: number

  @column({ isPrimary: true, columnName: 'role_id' })
  declare roleId: number

  @belongsTo(() => User, {
    foreignKey: 'user_id',
  })
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Role)
  declare role: BelongsTo<typeof Role>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime | null
}

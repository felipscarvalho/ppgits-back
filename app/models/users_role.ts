
import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { compose } from '@adonisjs/core/helpers'

import User from './user.js'
import Role from './role.js'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class UsersRole extends compose(BaseModel,SoftDeletes) {
  static table = 'base.users_roles'

  @column({ isPrimary: true, columnName: 'user_id' })
  declare userId: number

  @column({ isPrimary: true, columnName: 'role_id' })
  declare roleId: number

  @belongsTo(() => User, {
    foreignKey: 'user_id',
  })
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Role, {
    foreignKey: 'role_id',
  })
  declare role: BelongsTo<typeof Role>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime | null
}


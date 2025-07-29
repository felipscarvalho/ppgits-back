import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { compose } from '@adonisjs/core/helpers'

import UsersJob from '#models/user_jobs'
import Role from '#models/role'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class Job extends compose(BaseModel, SoftDeletes) {
  static table = 'base.jobs'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare activity: string

  @column()
  declare roleId: number

  @belongsTo(() => Role)
  declare role: BelongsTo<typeof Role>

  @hasMany(() => UsersJob, {
    foreignKey: 'job_id',
  })
  declare usersJobs: HasMany<typeof UsersJob>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}

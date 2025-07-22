
import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'

import UsersJob from './users_job.js'
import Role from './role.js'

export default class Job extends BaseModel {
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


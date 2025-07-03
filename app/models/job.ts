
import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'

import UsersJob from './users_job.js'

export default class Job extends BaseModel {
  static table = 'base.jobs'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare activity: string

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


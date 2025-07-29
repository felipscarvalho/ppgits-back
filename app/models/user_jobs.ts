import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { compose } from '@adonisjs/core/helpers'

import Job from '#models/job'
import User from '#models/user'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class UserJobs extends compose(BaseModel, SoftDeletes) {
  static table = 'base.users_jobs'

  @column({ isPrimary: true, columnName: 'user_id' })
  declare userId: number

  @column({ isPrimary: true, columnName: 'job_id' })
  declare jobId: number

  @belongsTo(() => Job, {
    foreignKey: 'job_id',
  })
  declare job: BelongsTo<typeof Job>

  @belongsTo(() => User, {
    foreignKey: 'user_id',
  })
  declare user: BelongsTo<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime | null
}

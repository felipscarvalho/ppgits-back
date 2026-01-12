import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import User from '#models/user'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Module from '#models/module'
import Question from './question.js'
import UserFormAnswer from './user_form_answer.js'

export default class Form extends BaseModel {
  static table = 'base.form'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column({ columnName: 'user_id' })
  declare userId: number

  @column({ columnName: 'module_id' })
  declare moduleId: number

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Module)
  declare module: BelongsTo<typeof Module>

  @hasMany(() => Question)
  declare questions: HasMany<typeof Question>

  @hasMany(() => UserFormAnswer)
  declare userFormAnswers: HasMany<typeof UserFormAnswer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

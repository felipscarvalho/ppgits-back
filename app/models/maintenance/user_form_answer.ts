import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import Form from './form.js'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import QuestionAnswer from './question_answer.js'

export default class UserFormAnswer extends BaseModel {
  static table = 'base.user_form_answer'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'form_id' })
  declare formId: number

  @column({ columnName: 'user_id' })
  declare userId: number

  @belongsTo(() => Form)
  declare form: BelongsTo<typeof Form>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => QuestionAnswer)
  declare answers: HasMany<typeof QuestionAnswer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

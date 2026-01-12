import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import Question from './question.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import UserFormAnswer from './user_form_answer.js'

export default class QuestionAnswer extends BaseModel {
  static table = 'base.question_answer'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare answer: string

  @column({ columnName: 'question_id' })
  declare questionId: number

  @column({ columnName: 'user_form_answer_id' })
  declare userFormAnswerId: number

  @belongsTo(() => Question)
  declare question: BelongsTo<typeof Question>

  @belongsTo(() => UserFormAnswer)
  declare userFormAnswer: BelongsTo<typeof UserFormAnswer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

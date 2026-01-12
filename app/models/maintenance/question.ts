import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import Form from './form.js'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import QuestionOption from './question_option.js'
import QuestionAnswer from './question_answer.js'

export default class Question extends BaseModel {
  static table = 'base.question'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare isRequired: boolean

  @column()
  declare type: string

  @column({ columnName: 'form_id' })
  declare formId: number

  @belongsTo(() => Form)
  declare form: BelongsTo<typeof Form>

  @hasMany(() => QuestionOption)
  declare options: HasMany<typeof QuestionOption>

  @hasMany(() => QuestionAnswer)
  declare answers: HasMany<typeof QuestionAnswer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

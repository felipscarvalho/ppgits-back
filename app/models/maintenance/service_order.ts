import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import User from '#models/user'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Form from './form.js'
import Pmocs from './pmocs.js'

export default class ServiceOrder extends BaseModel {
  static table = 'base.service_order'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare status: string

  @column({ columnName: 'author_id' })
  declare authorId: number

  @column({ columnName: 'responsible_id' })
  declare responsibleId: number

  @column({ columnName: 'form_id' })
  declare formId: number

  @column({ columnName: 'pmoc_id' })
  declare pmocId?: number

  @belongsTo(() => Pmocs, { foreignKey: 'pmocId' })
  declare pmoc: BelongsTo<typeof Pmocs>

  @belongsTo(() => User, { foreignKey: 'authorId' })
  declare author: BelongsTo<typeof User>

  @belongsTo(() => User, { foreignKey: 'responsibleId' })
  declare responsible: BelongsTo<typeof User>

  @belongsTo(() => Form)
  declare form: BelongsTo<typeof Form>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare dueDate: DateTime

  @column.dateTime()
  declare finishedAt: DateTime
}

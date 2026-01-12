import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import Form from './form.js'
import Equipments from './equipments.js'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import ServiceOrder from './service_order.js'
import User from '#models/user'

export default class Pmocs extends BaseModel {
  static table = 'base.pmocs'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare interval: string

  @column({ columnName: 'form_id' })
  declare formId: number

  @belongsTo(() => Form)
  declare form: BelongsTo<typeof Form>

  @column({ columnName: 'equipment_id' })
  declare equipmentId: number

  @belongsTo(() => Equipments, { foreignKey: 'equipmentId' })
  declare equipment: BelongsTo<typeof Equipments>

  @column({ columnName: 'responsible_id' })
  declare responsibleId: number

  @belongsTo(() => User, { foreignKey: 'responsibleId' })
  declare responsible: BelongsTo<typeof User>

  @hasMany(() => ServiceOrder, { foreignKey: 'pmocId' })
  declare serviceOrders: HasMany<typeof ServiceOrder>

  @column.dateTime({ columnName: 'created_at', autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ columnName: 'updated_at', autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.date({ columnName: 'starts_at' })
  declare startsAt: DateTime

  @column.date({ columnName: 'expires_at' })
  declare expiresAt: DateTime
}

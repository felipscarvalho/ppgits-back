import { DateTime } from 'luxon'
import { BaseModel, column, hasMany, belongsTo } from '@adonisjs/lucid/orm'
import Address from '#models/address'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import { compose } from '@adonisjs/core/helpers'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class Employer extends compose(BaseModel, SoftDeletes) {
  static table = 'base.employers'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'address_id' })
  declare addressId: number

  @column({ columnName: 'company_name' })
  declare companyName: string

  @column()
  declare cnpj: string

  @column()
  declare cnes: string

  @column()
  declare cnae: string

  @belongsTo(() => Address, {
    foreignKey: 'address_id',
  })
  declare address: BelongsTo<typeof Address>

  @hasMany(() => User)
  declare user: HasMany<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}

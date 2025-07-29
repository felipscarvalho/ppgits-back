import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import User from '#models/user'
import { hasOne } from '@adonisjs/lucid/orm'
import type { HasOne } from '@adonisjs/lucid/types/relations'
import Employer from '#models/employer'
import { compose } from '@adonisjs/core/helpers'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class Address extends compose(BaseModel, SoftDeletes) {
  static table = 'base.addresses'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare city: string

  @column()
  declare state: string

  @column()
  declare street: string | null

  @column()
  declare neighborhood: string | null

  @column()
  declare complement: string | null

  @column({ columnName: 'postal_code' })
  declare postalCode: string | null

  @column.dateTime()
  declare deletedAt: DateTime | null

  @column()
  declare number: number | null

  @hasOne(() => User)
  declare user: HasOne<typeof User>

  @hasOne(() => Employer)
  declare employer: HasOne<typeof Employer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

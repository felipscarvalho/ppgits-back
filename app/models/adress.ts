import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import User from './user.js'
import { hasOne } from '@adonisjs/lucid/orm'
import type { HasOne } from '@adonisjs/lucid/types/relations'
import Employer from './employer.js'

export default class Adress extends BaseModel {
  static table = 'base.addresses'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare city: string

  @column()
  declare state: string

  @column()
  declare street: string
  
  @column()
  declare neighborhood: string

  @column()
  declare complement: string

  @column()
  declare postal_code: string

  @column()
  declare number: number

  @hasOne(()=> User)
  declare user: HasOne<typeof User>

  @hasOne(()=> Employer)
  declare employer: HasOne<typeof Employer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

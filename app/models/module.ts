import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'

import Menu from '#models/menu'
import User from '#models/user'
import { compose } from '@adonisjs/core/helpers'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class Module extends compose(BaseModel,SoftDeletes)  {
  static table = 'base.modules'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare alias: string

  @hasMany(() => Menu, {
    foreignKey: 'system_id', // FK em snake_case no banco
  })
  declare menus: HasMany<typeof Menu>

  @hasMany(() => User)
  declare users: HasMany<typeof User>


  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}

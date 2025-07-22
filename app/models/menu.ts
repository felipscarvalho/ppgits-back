
import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany} from '@adonisjs/lucid/types/relations'

import Module from '#models/module'
import RoleMenu from './role_menu.js'
import { compose } from '@adonisjs/core/helpers'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'

export default class Menu extends compose(BaseModel,SoftDeletes) {
  static table = 'base.menus'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'system_id' })
  declare systemId: number

  @column({ columnName: 'parent_menu_id' })
  declare parentMenuId: number

  @column()
  declare path: string

  @column()
  declare name: string

  @column()
  declare alias: string

  @column()
  declare icon: string

  @column({ columnName: 'is_active' })
  declare isActive: boolean

  @column()
  declare order: number

  @column({ columnName: 'is_hidden' })
  declare isHidden: boolean

  @belongsTo(() => Module, {
    foreignKey: 'system_id',
  })
  declare module: BelongsTo<typeof Module>

  @hasMany(()=>RoleMenu)
  declare roleMenus: HasMany<typeof RoleMenu>


  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime
}


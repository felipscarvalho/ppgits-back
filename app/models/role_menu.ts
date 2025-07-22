import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import Role from './role.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Menu from './menu.js'

export default class RoleMenu extends BaseModel {
  @column({ isPrimary: true })
  declare roleId: number

  @column({ isPrimary: true })
  declare menuId: number

  @belongsTo(()=>Role)
  declare role: BelongsTo<typeof Role>

  @belongsTo(()=>Menu)
  declare menu: BelongsTo<typeof Menu>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}

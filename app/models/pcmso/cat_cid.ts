import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import { compose } from '@adonisjs/core/helpers'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'
import Cat from './cat.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Cid from './cid.js'

export default class CatCid extends compose(BaseModel, SoftDeletes) {
  static table = 'pcmso.cat_cids'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare catId: number

  @column()
  declare cidId: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt: DateTime

  @belongsTo(() => Cat)
  declare cats: BelongsTo<typeof Cat>

  @belongsTo(() => Cid)
  declare cids: BelongsTo<typeof Cid>
}

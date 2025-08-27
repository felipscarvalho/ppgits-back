import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Pcmso from './pcmso.js'
import { compose } from '@adonisjs/core/helpers'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'
import CatCid from './cat_cid.js'
import User from '#models/user'

export default class Cat extends compose(BaseModel, SoftDeletes) {
  static table = 'pcmso.cats'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare pcmsoId: number

  @column()
  declare userId: number

  @column()
  declare accidentSite?: string

  @column.dateTime()
  declare accidentTime?: DateTime

  @column()
  declare accidentType?: string[]

  @column()
  declare accidentDescription?: string

  @column()
  declare accidentCauseDescription?: string

  @column()
  declare workArea?: string

  @column()
  declare retired?: boolean

  @column()
  declare status?: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @column.dateTime()
  declare deletedAt?: DateTime

  /** Relação com PCMso */
  @belongsTo(() => Pcmso)
  declare pcmso: BelongsTo<typeof Pcmso>

  @hasMany(() => CatCid)
  declare catCids: HasMany<typeof CatCid>

  @belongsTo(() => User)
  declare userEmitter: BelongsTo<typeof User>
}

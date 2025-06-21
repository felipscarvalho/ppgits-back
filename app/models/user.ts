import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'

import Address from './address.js'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Module from './module.js'

import UsersRole from './users_role.js'
import UsersJob from './users_job.js'
import Employer from './employer.js'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(BaseModel, AuthFinder) {
  static table = 'base.users'
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare fullName: string | null

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare phone: string | null

  @column()
  declare registration: string

  @column()
  declare gender: string | null

  @column()
  declare dob: DateTime

  @column()
  declare status: boolean

  @column()
  declare cpf: string

  @column()
  declare rg: string

  @column()
  declare pis_pasep: string

  @column()
  declare address_id?: number | undefined

  @column()
  declare salary: number | null

  @column()
  declare ctps: string

  @column()
  declare marital_status: string

  @column()
  declare module_id: number

  @column()
  declare employer_id: number

  @belongsTo(()=> Address)
  declare adress: BelongsTo<typeof Address>

  @belongsTo(()=> Module,{
    foreignKey: 'module_id'
  })
  declare module: BelongsTo<typeof Module>

  @belongsTo(()=> Employer)
  declare employer: BelongsTo<typeof Employer>

  @hasMany(() => UsersRole, {
    foreignKey: 'user_id'
  })
  declare users_roles: HasMany<typeof UsersRole>

  @hasMany(() =>UsersJob, {
    foreignKey: 'user_id'
  })
  declare user: HasMany<typeof UsersJob>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  static accessTokens = DbAccessTokensProvider.forModel(User)
}

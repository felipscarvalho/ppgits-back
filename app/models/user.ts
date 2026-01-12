import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { BaseModel, belongsTo, column, hasMany, hasOne } from '@adonisjs/lucid/orm'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'

import type { BelongsTo, HasMany, HasOne } from '@adonisjs/lucid/types/relations'

import Address from '#models/address'
import Module from '#models/module'
import UserRoles from '#models/user_roles'
import UserJobs from '#models/user_jobs'
import Employer from '#models/employer'
import { SoftDeletes } from 'adonis-lucid-soft-deletes'
import Patient from './psi/patient.js'
import FollowUp from './psi/follow_up.js'
import Pcmso from './pcmso/pcmso.js'
import Cat from './pcmso/cat.js'
import Form from './maintenance/form.js'
import UserFormAnswer from './maintenance/user_form_answer.js'
import ServiceOrder from './maintenance/service_order.js'
import Pmocs from './maintenance/pmocs.js'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(BaseModel, AuthFinder, SoftDeletes) {
  static table = 'base.users'

  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'full_name' })
  declare fullName: string | null

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare phone: string | null

  @column()
  declare internalCode: string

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
  declare registrationType: string

  @column()
  declare registrationValue: string

  @column({ columnName: 'pis_pasep' })
  declare pisPasep: string

  @column({ columnName: 'address_id' })
  declare addressId: number | null

  @column()
  declare salary: number | null

  @column()
  declare ctps: string

  @column({ columnName: 'marital_status' })
  declare maritalStatus: string

  @column({ columnName: 'module_id' })
  declare moduleId: number

  @column({ columnName: 'employer_id' })
  declare employerId: number

  @belongsTo(() => Address)
  declare address: BelongsTo<typeof Address>

  @belongsTo(() => Module, {
    foreignKey: 'module_id',
  })
  declare module: BelongsTo<typeof Module>

  @belongsTo(() => Employer, {
    foreignKey: 'employer_id',
  })
  declare employer: BelongsTo<typeof Employer>

  @hasMany(() => Form)
  declare form: HasMany<typeof Form>

  @hasMany(() => UserFormAnswer)
  declare userFormAnswer: HasMany<typeof UserFormAnswer>

  @hasMany(() => UserRoles)
  declare userRoles: HasMany<typeof UserRoles>

  @hasMany(() => UserJobs)
  declare userJobs: HasMany<typeof UserJobs>

  @hasOne(() => Patient)
  declare patient: HasOne<typeof Patient>

  @hasMany(() => FollowUp)
  declare followUp: HasMany<typeof FollowUp>

  @hasOne(() => Pcmso)
  declare pcmso: HasOne<typeof Pcmso>

  @hasMany(() => Cat)
  declare cats: HasMany<typeof Cat>

  //TODO: Verificar isso
  @hasMany(() => ServiceOrder)
  declare serviceOrders: HasMany<typeof ServiceOrder>

  @hasMany(() => Pmocs)
  declare pmocs: HasMany<typeof Pmocs>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @column.dateTime()
  declare deletedAt: DateTime | null

  static accessTokens = DbAccessTokensProvider.forModel(User)
}

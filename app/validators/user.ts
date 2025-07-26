import vine from '@vinejs/vine'

// Validador para criação de usuário
export const CreateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim().nullable(),
    email: vine
      .string()
      .email()
      .normalizeEmail()
      .trim()
      .unique(async (db, value) => {
        const match = await db.query().select('*').from('base.users').where('email', value).first()
        return !match
      }),
    password: vine.string().trim(),
    phone: vine.string().maxLength(13).nullable(),
    internalCode: vine
      .string()
      .trim()
      .unique(async (db, value) => {
        const match = await db
          .query()
          .select('*')
          .from('base.users')
          .where('internal_code', value)
          .first()
        return !match
      })
      .nullable(),
    gender: vine.string().trim().nullable(),
    dob: vine.date(),
    status: vine.boolean(),
    cpf: vine
      .string()
      .trim()
      .unique(async (db, value) => {
        const match = await db.query().select('*').from('base.users').where('cpf', value).first()
        return !match
      }),
    rg: vine
      .string()
      .trim()
      .unique(async (db, value) => {
        const match = await db.query().select('*').from('base.users').where('rg', value).first()
        return !match
      }),
    pisPasep: vine
      .string()
      .trim() // camelCase
      .unique(async (db, value) => {
        const match = await db
          .query()
          .select('*')
          .from('base.users')
          .where('pis_pasep', value)
          .first()
        return !match
      }),
    addressId: vine.number().nullable(), // camelCase
    salary: vine.number().nullable(),
    ctps: vine
      .string()
      .trim()
      .unique(async (db, value) => {
        const match = await db.query().select('*').from('base.users').where('ctps', value).first()
        return !match
      }),
    maritalStatus: vine.string().trim(), // camelCase
    moduleId: vine.number(), // camelCase
    employerId: vine.number(), // camelCase
    registrationType: vine.string().trim().nullable(),
    registrationValue: vine
      .string()
      .trim()
      .unique(async (db, value) => {
        const match = await db
          .query()
          .select('*')
          .from('base.users')
          .where('registration_value', value)
          .first()
        return !match
      }),
  })
)

// Validador para atualização de usuário
export const UpdateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim().nullable(),
    email: vine
      .string()
      .email()
      .normalizeEmail()
      .trim()
      .unique(async (db, value, ctx) => {
        const match = await db
          .query()
          .from('base.users')
          .where('email', value)
          .whereNot('id', ctx.data.id)
          .first()
        return !match
      }),
    password: vine.string().trim().optional(),
    phone: vine.string().maxLength(13).nullable(),
    internalCode: vine
      .string()
      .trim()
      .unique(async (db, value, ctx) => {
        const match = await db
          .query()
          .from('base.users')
          .where('internal_code', value)
          .whereNot('id', ctx.data.id)
          .first()
        return !match
      }),
    gender: vine.string().trim().nullable(),
    dob: vine.date(),
    status: vine.boolean(),
    cpf: vine
      .string()
      .trim()
      .unique(async (db, value, ctx) => {
        const match = await db
          .query()
          .from('base.users')
          .where('cpf', value)
          .whereNot('id', ctx.data.id)
          .first()
        return !match
      }),
    rg: vine
      .string()
      .trim()
      .unique(async (db, value, ctx) => {
        const match = await db
          .query()
          .from('base.users')
          .where('rg', value)
          .whereNot('id', ctx.data.id)
          .first()
        return !match
      }),
    pisPasep: vine
      .string()
      .trim() // camelCase
      .unique(async (db, value, ctx) => {
        const match = await db
          .query()
          .from('base.users')
          .where('pis_pasep', value)
          .whereNot('id', ctx.data.id)
          .first()
        return !match
      }),
    addressId: vine.number().nullable(), // camelCase
    salary: vine.number().nullable(),
    ctps: vine
      .string()
      .trim()
      .unique(async (db, value, ctx) => {
        const match = await db
          .query()
          .from('base.users')
          .where('ctps', value)
          .whereNot('id', ctx.data.id)
          .first()
        return !match
      }),
    maritalStatus: vine.string().trim(), // camelCase
    moduleId: vine.number(), // camelCase
    employerId: vine.number(), // camelCase
    registrationType: vine.string().trim().nullable(),
    registrationValue: vine
      .string()
      .trim()
      .unique(async (db, value, ctx) => {
        const match = await db
          .query()
          .from('base.users')
          .where('registration_value', value)
          .whereNot('id', ctx.data.id)
          .first()
        return !match
      }),

    // Campo obrigatório para exclusão do próprio usuário na verificação de unicidade
    id: vine.number(),
  })
)

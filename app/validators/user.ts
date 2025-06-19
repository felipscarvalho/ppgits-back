
import vine from '@vinejs/vine'

//validator for User
//

export const CreateAddressValidator = vine.compile(
  vine.object({
    city: vine.string().trim(),
    state: vine.string().trim(),
    street: vine.string().trim(),
    neighborhood: vine.string().trim().nullable(),
    complement: vine.string().trim().nullable(),
    postal_code: vine.string().maxLength(8).trim().nullable(),
    number: vine.number().nullable()
  })
)



export const UpdateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim().nullable(),

    email: vine.string()
      .email()
      .normalizeEmail()
      .trim()
      .unique(async (db, value, field) => {
        const match = await db.from('users').whereNot('id', field.meta.id).where('email', value).first()
        return !match
      })
      .nullable(),

    password: vine.string().trim().nullable(),

    phone: vine.string().maxLength(13).nullable(),

    registration: vine.string()
      .trim()
      .unique(async (db, value, field) => {
        const match = await db.from('users').whereNot('id', field.meta.id).where('registration', value).first()
        return !match
      })
      .nullable(),

    gender: vine.string().trim().nullable(),

    dob: vine.date().nullable(),

    status: vine.boolean().nullable(),

    cpf: vine.string()
      .trim()
      .unique(async (db, value, field) => {
        const match = await db.from('users').whereNot('id', field.meta.id).where('cpf', value).first()
        return !match
      })
      .nullable(),

    rg: vine.string()
      .trim()
      .unique(async (db, value, field) => {
        const match = await db.from('users').whereNot('id', field.meta.id).where('rg', value).first()
        return !match
      })
      .nullable(),

    pis_pasep: vine.string()
      .trim()
      .unique(async (db, value, field) => {
        const match = await db.from('users').whereNot('id', field.meta.id).where('pis_pasep', value).first()
        return !match
      })
      .nullable(),

    salary: vine.number().nullable(),

    ctps: vine.string()
      .trim()
      .unique(async (db, value, field) => {
        const match = await db.from('users').whereNot('id', field.meta.id).where('ctps', value).first()
        return !match
      })
      .nullable(),

    marital_status: vine.string().trim().nullable(),

    module_id: vine.number().nullable(),

    employer_id: vine.number().nullable(),
  })
)


export const CreateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string()
    .trim().nullable(),
    email: vine.string()
    .email()
    .normalizeEmail()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('email',value).first()
      return !match
    }),
    password: vine.string().trim(),
    phone: vine.string().maxLength(13).nullable(),
    registration: vine
    .string()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('registration',value).first()
      return !match
    }),
    gender: vine.string().trim().nullable(),
    dob: vine.date(),
    status: vine.boolean(),
    cpf: vine
    .string()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('cpf',value).first()
      return !match
    }),
    rg: vine.string().trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('rg',value).first()
      return !match
    }),
    pis_pasep: vine
    .string()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('pis_pasep',value).first()
      return !match
    }),
    address_id: vine.number().nullable(),
    salary: vine.number(),
    ctps: vine
    .string()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('ctps',value).first()
      return !match
    }),
    marital_status: vine.string().trim(),
    module_id: vine.number(),
    employer_id: vine.number(),
  })
)

export const CreateUserRoleValidator = vine.compile(
  vine.array(
    vine.object({
    user_id: vine.number().exists(async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('id',value).first()
      return match
    }).nullable(),
    role_id:vine.number().exists(async (db,value)=>{
      const match = await db.query().select('*').from('base.roles').where('id',value).first()
      return match
    }),
    })
  )

)

export const CreateUserJobValidator = vine.compile(
  vine.array(
    vine.object({
      user_id: vine.number().exists(async (db,value)=>{
        const match = await db.query().select('*').from('base.users').where('id',value).first()
        return match
      }).nullable(),
      job_id:vine.number().exists(async (db,value)=>{
        const match = await db.query().select('*').from('base.jobs').where('id',value).first()
        return match
      }),
    })
  )
)

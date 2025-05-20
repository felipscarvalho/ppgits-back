import vine from '@vinejs/vine'

//validator for User
//
export const UserValidator = vine.compile(
  vine.object({
    fullName: vine.string()
    .trim(),
    email: vine.string()
    .email()
    .normalizeEmail()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('email',value).first()
      return !match
    }),
    password: vine.string().trim(),
    phone: vine.string(),
    dob: vine.date(),
    registration: vine
    .string()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('registration',value).first()
      return !match
    }),
    status: vine.boolean(),
    address_id: vine.number(),
    module_id: vine.number(),
    gender: vine.string().trim(),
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
    salary: vine.number(),
    ctps: vine
    .string()
    .trim()
    .unique( async (db,value)=>{
      const match = await db.query().select('*').from('base.users').where('ctps',value).first()
      return !match
    }),
    marital_status: vine.string().trim(),
    employer_id: vine.number(),
  })
)

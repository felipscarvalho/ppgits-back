import vine from '@vinejs/vine'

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
    registration: vine.string(),
    status: vine.boolean(),
    address_id: vine.number(),
    module_id: vine.number(),
    gender: vine.string().trim(),
    cpf: vine.string().trim(),
    rg: vine.string().trim(),
    pis_pasep: vine.string().trim(),
    salary: vine.number(),
    ctps: vine.string().trim(),
    marital_status: vine.string().trim(),
    employer_id: vine.number(),
  })
)

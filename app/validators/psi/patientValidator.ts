import vine from '@vinejs/vine'

export const CreatePatientValidator = vine.compile(
  vine.object({
    userId: vine
      .number()
      .positive()
      .unique(async (db, value) => {
        const match = await db.from('psi.patients').select('*').where('user_id', value).first()
        return !match
      }),
  })
)

export const UpdatePatientValidator = vine.compile(
  vine.object({
    userId: vine
      .number()
      .positive()
      .unique(async (db, value, field) => {
        const match = await db
          .from('psi.patients')
          .select('*')
          .whereNot('user_id', field.meta.userId)
          .where('user_id', value)
          .first()
        return !match
      }),
  })
)

import vine from '@vinejs/vine'

export const CreateUserJobValidator = vine.compile(
  vine
    .array(
      vine.number().exists(async (db, value) => {
        const match = await db.query().select('*').from('base.jobs').where('id', value).first()
        return match
      })
    )
    .distinct()
)

export const UpdateUserJobValidator = vine.compile(
  vine
    .array(
      vine.number().exists(async (db, value) => {
        const match = await db.query().select('*').from('base.jobs').where('id', value).first()
        return match
      })
    )
    .distinct()
)

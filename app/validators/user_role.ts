import vine from '@vinejs/vine'

export const CreateUserRoleValidator = vine.compile(
  vine
    .array(
      vine.number().exists(async (db, value) => {
        const match = await db.query().select('*').from('base.roles').where('id', value).first()
        return match
      })
    )
    .distinct()
)

export const UpdateUserRoleValidator = vine.compile(
  vine
    .array(
      vine.number().exists(async (db, value) => {
        const match = await db.query().select('*').from('base.roles').where('id', value).first()
        return match
      })
    )
    .distinct()
)

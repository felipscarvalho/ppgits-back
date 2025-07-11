import vine from '@vinejs/vine'

//validate the login
export const loginValidator = vine.compile(
  vine.object({
    email: vine.string().email().normalizeEmail().trim(),
    password: vine.string().trim(),
  })
)

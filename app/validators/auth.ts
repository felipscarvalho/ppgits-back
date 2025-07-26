import vine from '@vinejs/vine'

//validate the login
export const LoginValidator = vine.compile(
  vine.object({
    email: vine.string().email().normalizeEmail().trim(),
    password: vine.string().trim(),
  })
)

import vine from '@vinejs/vine'

export const CreateAddressValidator = vine.compile(
  vine.object({
    id: vine.number().optional(),
    city: vine.string().trim(),
    state: vine.string().trim(),
    street: vine.string().trim().nullable(),
    neighborhood: vine.string().trim().nullable(),
    complement: vine.string().trim().nullable(),
    postalCode: vine.string().maxLength(8).trim().nullable(),
    number: vine.number().nullable(),
  })
)

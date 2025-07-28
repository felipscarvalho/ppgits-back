import vine from '@vinejs/vine'

export const CreateUserRoleValidator = vine.compile(vine.array(vine.number()).distinct())

export const UpdateUserRoleValidator = vine.compile(vine.array(vine.number()).distinct())

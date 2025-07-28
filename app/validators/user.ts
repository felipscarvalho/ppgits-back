import vine from '@vinejs/vine'
import { DateTime } from 'luxon'

// Validador para criação de usuário
export const CreateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim(),
    email: vine
      .string()
      .email()
      .normalizeEmail()
      .trim()
      .uniqueValue({ table: 'users', column: 'email' }),
    password: vine.string().trim(),
    phone: vine.string().maxLength(13).uniqueValue({ table: 'users', column: 'phone' }).nullable(),
    internalCode: vine.string().trim().uniqueValue({ table: 'users', column: 'internal_code' }),
    gender: vine.string().trim().nullable(),
    dob: vine
      .date({
        formats: ['iso8601'],
      })
      .transform((date) => DateTime.fromJSDate(date)),
    status: vine.boolean(),
    cpf: vine.string().trim().uniqueValue({ table: 'users', column: 'cpf' }),
    rg: vine.string().trim().uniqueValue({ table: 'users', column: 'rg' }),
    pisPasep: vine.string().trim().uniqueValue({ table: 'users', column: 'pis_pasep' }),
    salary: vine.number().nullable(),
    ctps: vine.string().trim().uniqueValue({ table: 'users', column: 'ctps' }),
    maritalStatus: vine.string().trim(),
    employerId: vine.number(),
    registrationType: vine.string().trim(),
    registrationValue: vine
      .string()
      .trim()
      .uniqueValue({ table: 'users', column: 'registration_value' }),
  })
)

// Validador para atualização de usuário
export const UpdateUserValidator = vine.compile(
  vine.object({
    id: vine.number(),
    fullName: vine.string().trim(),
    email: vine
      .string()
      .email()
      .normalizeEmail()
      .trim()
      .uniqueValue({ table: 'users', column: 'email' }),
    password: vine.string().trim(),
    phone: vine.string().maxLength(13).uniqueValue({ table: 'users', column: 'phone' }).nullable(),
    internalCode: vine.string().trim().uniqueValue({ table: 'users', column: 'internal_code' }),
    gender: vine.string().trim().nullable(),
    dob: vine
      .date({
        formats: ['iso8601'],
      })
      .transform((date) => DateTime.fromJSDate(date)),
    status: vine.boolean(),
    cpf: vine.string().trim().uniqueValue({ table: 'users', column: 'cpf' }),
    rg: vine.string().trim().uniqueValue({ table: 'users', column: 'rg' }),
    pisPasep: vine.string().trim().uniqueValue({ table: 'users', column: 'pis_pasep' }),
    salary: vine.number().nullable(),
    ctps: vine.string().trim().uniqueValue({ table: 'users', column: 'ctps' }),
    maritalStatus: vine.string().trim(),
    employerId: vine.number(),
    addressId: vine.number().nullable(),
    registrationType: vine.string().trim(),
    registrationValue: vine
      .string()
      .trim()
      .uniqueValue({ table: 'users', column: 'registration_value' }),
  })
)

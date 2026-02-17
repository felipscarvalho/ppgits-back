import vine from '@vinejs/vine'
import { DateTime } from 'luxon'

const cpfRegex = new RegExp('^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$')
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
    cpf: vine.string().trim().uniqueValue({ table: 'users', column: 'cpf' }).regex(cpfRegex),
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
    address: vine
      .object({
        city: vine.string().trim(),
        state: vine.string().trim(),
        street: vine.string().trim().nullable(),
        neighborhood: vine.string().trim().nullable(),
        complement: vine.string().trim().nullable(),
        postalCode: vine.string().maxLength(8).trim().nullable(),
        number: vine.number().nullable(),
      })
      .optional(),
    userRoles: vine.array(vine.number()),
    userJobs: vine.array(vine.number()),
  })
)

// Validador para atualização de usuário
export const UpdateUserValidator = vine.compile(
  vine.object({
    fullName: vine.string().trim(),
    email: vine
      .string()
      .email()
      .normalizeEmail()
      .trim()
      .isOwner({ table: 'users', column: 'email' }),
    password: vine.string().trim().optional(),
    phone: vine.string().maxLength(13).isOwner({ table: 'users', column: 'phone' }).nullable(),
    internalCode: vine.string().trim().isOwner({ table: 'users', column: 'internal_code' }),
    gender: vine.string().trim().nullable(),
    dob: vine
      .date({
        formats: ['iso8601'],
      })
      .transform((date) => DateTime.fromJSDate(date)),
    status: vine.boolean(),
    cpf: vine.string().trim().isOwner({ table: 'users', column: 'cpf' }).regex(cpfRegex),
    rg: vine.string().trim().isOwner({ table: 'users', column: 'rg' }),
    pisPasep: vine.string().trim().isOwner({ table: 'users', column: 'pis_pasep' }),
    salary: vine.number().nullable(),
    ctps: vine.string().trim().isOwner({ table: 'users', column: 'ctps' }),
    maritalStatus: vine.string().trim(),
    employerId: vine.number(),
    registrationType: vine.string().trim(),
    registrationValue: vine
      .string()
      .trim()
      .isOwner({ table: 'users', column: 'registration_value' }),
    address: vine
      .object({
        city: vine.string().trim(),
        state: vine.string().trim(),
        street: vine.string().trim().nullable(),
        neighborhood: vine.string().trim().nullable(),
        complement: vine.string().trim().nullable(),
        postalCode: vine.string().maxLength(8).trim().nullable(),
        number: vine.number().nullable(),
      })
      .optional(),
    userRoles: vine.array(vine.number()),
    userJobs: vine.array(vine.number()),
  })
)

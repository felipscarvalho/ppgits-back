import { DateTime } from 'luxon'

export interface IndexUsersDto {
  page: number
  perPage: number
}

export interface GetUserByIdDto {
  id: number
}

export interface CreateUserDto {
  fullName: string
  email: string
  password: string
  phone?: string | null
  dob: DateTime
  internalCode: string
  status: boolean
  gender?: string | null
  cpf: string
  rg: string
  pisPasep: string
  salary?: number | null
  ctps: string
  maritalStatus: string
  registrationType: string
  registrationValue: string
  employerId: number
  address?: {
    street: string | null
    number: number | null
    complement?: string | null
    neighborhood: string | null
    city: string
    state: string
    postalCode: string | null
  }
  userRoles: number[]
  userJobs: number[]
}

export interface UpdateUserDto {
  id: number
  fullName?: string
  email?: string
  password?: string
  phone?: string | null
  dob?: DateTime
  internalCode?: string
  status?: boolean
  gender?: string | null
  cpf?: string
  rg?: string
  pisPasep?: string
  salary?: number | null
  ctps?: string
  maritalStatus?: string
  registrationType?: string
  registrationValue?: string
  employerId?: number
  address?: {
    street: string | null
    number: number | null
    complement?: string | null
    neighborhood: string | null
    city: string
    state: string
    postalCode: string | null
  }
  userRoles: number[]
  userJobs: number[]
}

export interface DeleteUserDto {
  id: number
}

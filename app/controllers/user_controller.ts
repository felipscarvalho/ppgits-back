import type { HttpContext } from '@adonisjs/core/http'

import { UserService } from '#services/user_service'
/** literally only lists all users */
export default class UserController {
  async index({ response, request }: HttpContext) {
    const { page, perPage } = request.only(['page', 'perPage'])

    const users = await UserService.index({ page, perPage })

    return response.sendSuccess(users, request)
  }

  async store({ request, response }: HttpContext) {
    try {
      const {
        fullName,
        email,
        password,
        phone,
        dob,
        internalCode,
        status,
        gender,
        cpf,
        rg,
        pisPasep,
        salary,
        ctps,
        maritalStatus,
        registrationType,
        registrationValue,
        employerId,
        address,
        userRoles,
        userJobs,
      } = request.only([
        'fullName',
        'email',
        'password',
        'phone',
        'dob',
        'internalCode',
        'status',
        'gender',
        'cpf',
        'rg',
        'pisPasep',
        'salary',
        'ctps',
        'maritalStatus',
        'registrationType',
        'registrationValue',
        'employerId',
        'address',
        'userRoles',
        'userJobs',
      ])

      const result = await UserService.create({
        fullName,
        email,
        password,
        phone,
        dob,
        internalCode,
        status,
        gender,
        cpf,
        rg,
        pisPasep,
        salary,
        ctps,
        maritalStatus,
        registrationType,
        registrationValue,
        employerId,
        address,
        userRoles,
        userJobs,
      })

      return response.sendSuccess(result, request, 201)
    } catch (error) {
      throw error
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await UserService.getById({ id })

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async getBy({ request, response }: HttpContext) {
    const { page, perPage, searchBy, value } = request.only([
      'page',
      'perPage',
      'searchBy',
      'value',
    ])
    const users = await UserService.searchBy({ page, perPage, searchBy, value })
    return response.sendSuccess(users, request, 200)
  }

  async update({ request, response }: HttpContext) {
    try {
      const {
        id,
        fullName,
        email,
        password,
        phone,
        dob,
        internalCode,
        status,
        gender,
        cpf,
        rg,
        pisPasep,
        salary,
        ctps,
        maritalStatus,
        registrationType,
        registrationValue,
        employerId,
        address,
        userRoles,
        userJobs,
      } = request.only([
        'id',
        'fullName',
        'email',
        'password',
        'phone',
        'dob',
        'internalCode',
        'status',
        'gender',
        'cpf',
        'rg',
        'pisPasep',
        'salary',
        'ctps',
        'maritalStatus',
        'registrationType',
        'registrationValue',
        'employerId',
        'address',
        'user',
        'userRoles',
        'userJobs',
      ])

      const result = await UserService.update({
        id,
        fullName,
        email,
        password,
        phone,
        dob,
        internalCode,
        status,
        gender,
        cpf,
        rg,
        pisPasep,
        salary,
        ctps,
        maritalStatus,
        registrationType,
        registrationValue,
        employerId,
        address,
        userRoles,
        userJobs,
      })

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async delete({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      await UserService.delete({ id })

      response.sendSuccess({ message: 'deleted user successfully' }, request, 200)
    } catch (error) {
      throw error
    }
  }
}

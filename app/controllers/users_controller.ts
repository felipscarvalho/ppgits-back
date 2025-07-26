import Address from '#models/address'
import User from '#models/user'
import UsersJob from '#models/users_job'
import UsersRole from '#models/users_role'
import { UpdateUserValidator } from '#validators/user'
import { CreateUserRoleValidator } from '#validators/user_role'
import { CreateAddressValidator } from '#validators/address'
import { CreateUserJobValidator } from '#validators/user_job'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'
import { UserService } from '#services/user_service'

/** literally only lists all users */
export default class UsersController {
  async index({ response, request }: HttpContext) {
    const users = await User.all()
    return response.sendSuccess(users, request)
  }

  async read({ request, response, params }: HttpContext) {
    try {
      const result = await UserService.readUser(params.id)

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  /** only stores a user */

  async store({ request, response }: HttpContext) {
    try {
      const { address, user, userRoles, userJobs } = request.only([
        'address',
        'user',
        'userRoles',
        'userJobs',
      ])
      const result = await UserService.createUser({ address, user, userRoles, userJobs })

      return response.sendSuccess(result, request, 201)
    } catch (error) {
      throw error
    }
  }

  async update({ request, response }: HttpContext) {
    try {
      const { address, user, userRoles, userJobs } = request.only([
        'address',
        'user',
        'userRoles',
        'userJobs',
      ])

      const result = await UserService.updateUser({ address, user, userRoles, userJobs })

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async delete({ request, response, params }: HttpContext) {
    try {
      await UserService.deleteUser(params.id)
      response.sendSuccess({ message: 'success deleted' }, request, 200)
    } catch (error) {
      throw error
    }
  }
}

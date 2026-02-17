import type { HttpContext } from '@adonisjs/core/http'

import { UserService } from '#services/user_service'
import {
  IndexUsersDto,
  GetUserByIdDto,
  CreateUserDto,
  UpdateUserDto,
  DeleteUserDto,
} from '#dtos/user_dto'
import { CreateUserValidator, UpdateUserValidator } from '#validators/user'

export default class UserController {
  async index({ response, request }: HttpContext) {
    const { page = 1, perPage = 20 } = request.only(['page', 'perPage'])

    const payload: IndexUsersDto = { page, perPage }
    const users = await UserService.index(payload)

    return response.sendSuccess(
      users.serialize({ relations: { address: {}, userRoles: {}, userJobs: {} } }),
      request
    )
  }

  async store({ request, response }: HttpContext) {
    try {
      const payload: CreateUserDto = await request.validateUsing(CreateUserValidator)

      const user = await UserService.create(payload)

      return response.sendSuccess(
        user.serialize({ relations: { address: {}, userRoles: {}, userJobs: {} } }),
        request,
        201
      )
    } catch (error) {
      throw error
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const payload: GetUserByIdDto = { id }
      const user = await UserService.getById(payload)

      response.sendSuccess(
        user.serialize({ relations: { address: {}, userRoles: {}, userJobs: {} } }),
        request,
        200
      )
    } catch (error) {
      throw error
    }
  }

  async update({ request, response, params }: HttpContext) {
    try {
      const { id } = params
      const validatedData = await request.validateUsing(UpdateUserValidator, {
        meta: { id: Number(id) },
      })

      const payload: UpdateUserDto = { ...validatedData, id: Number(id) }
      const user = await UserService.update(payload)

      response.sendSuccess(
        user.serialize({ relations: { address: {}, userRoles: {}, userJobs: {} } }),
        request,
        200
      )
    } catch (error) {
      throw error
    }
  }

  async delete({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const payload: DeleteUserDto = { id }
      await UserService.delete(payload)

      response.sendSuccess({ message: 'deleted user successfully' }, request, 200)
    } catch (error) {
      throw error
    }
  }
}

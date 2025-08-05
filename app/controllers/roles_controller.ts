import { HttpContext } from '@adonisjs/core/http'
import { RoleService } from '#services/roles_service'

export default class RoleController {
  async index({ request, response }: HttpContext) {
    const { page, perPage } = request.only(['page', 'perPage'])
    const roles = await RoleService.index({ page, perPage })

    return response.sendSuccess(roles, request, 200)
  }
}

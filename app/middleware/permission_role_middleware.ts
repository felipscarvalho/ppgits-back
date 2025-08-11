import { UserRoleService } from '#services/user_role_service'
import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class PermissionRoleMiddleware {
  async handle(ctx: HttpContext, next: NextFn, permissionRoleList: string[]) {
    try {
      const user = ctx.auth.getUserOrFail()
      const roles = await UserRoleService.index({ userId: user.id })
      const rolesNames = roles.map((role) => {
        return role.name
      })

      if (permissionRoleList.some((allowedRole) => rolesNames.includes(allowedRole))) {
        const output = await next()
        return output
      } else {
        throw new Exception('User is not in the role that can access it', {
          code: 'Unauthorized',
          status: 401,
        })
      }
    } catch (error) {
      throw error
    }
  }
}

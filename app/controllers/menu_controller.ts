import { HttpContext } from '@adonisjs/core/http'
import { MenuService } from '#services/menu_service'

/*
  A user has many users_roles
  A role has many users_roles and many groups_roles
  A group has many groups_roles and many groups_menus
  A menu has many groups_menus
*/

export default class MenuController {
  // Method to list menus available to the authenticated user based on their group memberships
  async index({ response, auth, request }: HttpContext) {
    const user = auth.getUserOrFail()

    const menus = await MenuService.getUserMenus({ userId: user.id })

    response.sendSuccess(menus, request, 200)
  }
}

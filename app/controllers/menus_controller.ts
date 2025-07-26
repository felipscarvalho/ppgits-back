import { HttpContext } from '@adonisjs/core/http'

import { UserService } from '#services/user_service'
import Menu from '#models/menu'

/*
  A user has many users_roles
  A role has many users_roles and many groups_roles
  A group has many groups_roles and many groups_menus
  A menu has many groups_menus
*/

export default class MenusController {
  // Method to list menus available to the authenticated user based on their group memberships
  async index({ response, auth, request }: HttpContext) {
    // Get the currently authenticated user or throw an error if none
    const user = auth.getUserOrFail()
    // Load all user roles associated with the user
    // const menus = new Set<typeof Menu>()
    const menus: Menu[] = []

    const userRoles = await UserService.getUserRoles(user)
    for (const userRole of userRoles) {
      await userRole.load('roleMenus')
      for (const roleMenu of userRole.roleMenus) {
        await roleMenu.load('menu')
        if (!menus.includes(roleMenu.menu)) {
          menus.push(roleMenu.menu)
        }
      }
    }

    response.sendSuccess(menus, request, 200)
  }
}

import Menu from '#models/menu'
import { UserRoleService } from '#services/user_role_service'

export class MenuService {
  static async getUserMenus({ userId }: { userId: number }) {
    const menus: Menu[] = []

    const userRoles = await UserRoleService.index({ userId: userId })

    for (const userRole of userRoles) {
      await userRole.load('roleMenus')

      for (const roleMenu of userRole.roleMenus) {
        await roleMenu.load('menu')

        if (!menus.includes(roleMenu.menu)) {
          menus.push(roleMenu.menu)
        }
      }
    }

    return menus
  }
}

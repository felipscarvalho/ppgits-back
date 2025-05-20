import { HttpContext } from '@adonisjs/core/http'

import GroupsMenu from '#models/groups_menu'

/*
  Um users tem muitos users_roles
  Um role tem muitos users_roles e muitos groups_roles
  Um groups tem muitos groups_roles e muitos groups_menus
  Um menus tem muitos groups_menus
*/

export default class MenusController {
  async index({ response, auth }: HttpContext) {
    const user = await auth.getUserOrFail()
    await user.load('users_roles')

    const groupsMenu: GroupsMenu[] = []

    for (const userRole of user.users_roles) {
      await userRole.load('role')
      await userRole.role.load('group_roles')

      for (const groupRole of userRole.role.group_roles) {
        await groupRole.load('group')
        await groupRole.group.load('groups_menus')

        for (const groupMenu of groupRole.group.groups_menus) {
          await groupMenu.load('menu')

          const menusExists = groupsMenu.some((m) => m.menu_id === groupMenu.menu_id)
          if (!menusExists) {
            groupsMenu.push(groupMenu)
          }
        }
      }
    }
    response.json(groupsMenu)
  }
}

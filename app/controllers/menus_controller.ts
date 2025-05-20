import { HttpContext } from '@adonisjs/core/http'

import GroupsMenu from '#models/groups_menu'

/*
  A user has many users_roles
  A role has many users_roles and many groups_roles
  A group has many groups_roles and many groups_menus
  A menu has many groups_menus
*/

export default class MenusController {
  // Method to list menus available to the authenticated user based on their group memberships
  async index({ response, auth }: HttpContext) {
    // Get the currently authenticated user or throw an error if none
    const user = await auth.getUserOrFail()
    // Load all user roles associated with the user
    await user.load('users_roles')

    // Array to hold the unique GroupsMenu instances
    const groupsMenu: GroupsMenu[] = []

    // Iterate over each role assigned to the user
    for (const userRole of user.users_roles) {
      // Load the role details for the userRole
      await userRole.load('role')
      // Load the groups_roles associated with this role
      await userRole.role.load('group_roles')

      // Iterate over each groupRole associated with the role
      for (const groupRole of userRole.role.group_roles) {
        // Load the group details for this groupRole
        await groupRole.load('group')
        // Load all groups_menus associated with this group
        await groupRole.group.load('groups_menus')

        // Iterate over each groups_menu of the group
        for (const groupMenu of groupRole.group.groups_menus) {
          // Load the menu related to this groups_menu
          await groupMenu.load('menu')

          // Check if this menu is already in the groupsMenu array (avoid duplicates)
          const menusExists = groupsMenu.some((m) => m.menu_id === groupMenu.menu_id)
          if (!menusExists) {
            // If not yet included, add it to the groupsMenu array
            groupsMenu.push(groupMenu)
          }
        }
      }
    }
    // Return the collected groupsMenu array as JSON response
    response.json(groupsMenu)
  }
}

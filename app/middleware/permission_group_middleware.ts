import GroupsRole from '#models/groups_role'
import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class PermissionGroupMiddleware {
  async handle(ctx: HttpContext, next: NextFn, groupList: Array<String>) {
    /**
     * Middleware logic goes here (before the next call)
     */

    const user = ctx.auth.getUserOrFail()
    await user.load('users_roles')
    const userGorupsName: String[] = []
    const groupsRoles: Array<GroupsRole>[] = []

    for (const userRoles of user.users_roles) {
      await userRoles.load('role')
      await userRoles.role.load('group_roles')
      groupsRoles.push(userRoles.role.group_roles)
    }

    for (const groupRole of groupsRoles) {
      for (const groups of groupRole) {
        await groups.load('group')
        if (!userGorupsName.includes(groups.group.name)) {
          userGorupsName.push(groups.group.name)
        }
      }
    }

    if (groupList.some((element) => userGorupsName.includes(element))) {
      const output = await next()
      return output
    } else {
      throw new Exception('User is not in the group that can access it')
    }
  }
}

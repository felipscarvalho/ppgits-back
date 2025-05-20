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

    for (const user_roles of user.users_roles) {
      await user_roles.load('role')
      await user_roles.role.load('group_roles')
      groupsRoles.push(user_roles.role.group_roles)
    }

<<<<<<< Updated upstream
    for (const group_role of groupsRoles){
      for(const groupRoleItem of group_role){
        await groupRoleItem.load('group')
        if(!userGorupsName.includes(groupRoleItem.group.name)){
          userGorupsName.push(groupRoleItem.group.name)
=======
    for (const group_role of groupsRoles) {
      for (const groups of group_role) {
        await groups.load('group')
        if (!userGorupsName.includes(groups.group.name)) {
          userGorupsName.push(groups.group.name)
>>>>>>> Stashed changes
        }
      }
    }

    if (groupList.some((element) => userGorupsName.includes(element))) {
      const output = await next()
      return output
<<<<<<< Updated upstream
    }else{
      throw new Exception('User is not in the group that can access it',
        {code: 'Unauthorized',
        status: 401})
=======
    } else {
      throw new Exception('User is not in the group that can access it')
>>>>>>> Stashed changes
    }
  }
}

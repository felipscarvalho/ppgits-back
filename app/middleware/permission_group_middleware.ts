import GroupsRole from '#models/groups_role'
import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class PermissionGroupMiddleware {
  async handle(ctx: HttpContext, next: NextFn, premissionGroupList: Array<String>) {
    /**
     * Middleware logic goes here (before the next call)
     */

    //gets the user
    const user = ctx.auth.getUserOrFail()
    //load usersRoles
    await user.load('users_roles')
    //stores the name of the goups that the user is in
    const userGorupsName: String[] = []
    const groupsRoles: Array<GroupsRole>[] = []

    //it iterates into users_roles to load role and then loads group_roles
    for (const userRoles of user.users_roles) {
      await userRoles.load('role')
      await userRoles.role.load('group_roles')
      //store a array of arrrau of group_roles
      groupsRoles.push(userRoles.role.group_roles)
    }

    //iterates into groupsRoles and gets the group in each group_roles
    for (const groupRole of groupsRoles) {
      for (const groupRoleItem of groupRole) {
        await groupRoleItem.load('group')
        //put all the group names into the array make and make sure that there is not duplicated elements
        if (!userGorupsName.includes(groupRoleItem.group.name)) {
          userGorupsName.push(groupRoleItem.group.name)
        }
      }
    }

    /*
     * check if there is a ilement in commum into bouth arays, userGorupsName and permissionGroupList
     * */
    if (premissionGroupList.some((element) => userGorupsName.includes(element))) {
      const output = await next()
      return output
    } else {
      throw new Exception('User is not in the group that can access it', {
        code: 'Unauthorized',
        status: 401,
      })
    }
  }
}

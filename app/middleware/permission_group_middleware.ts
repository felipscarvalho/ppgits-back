import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class PermissionGroupMiddleware {
  async handle(ctx: HttpContext, next: NextFn, groupList:Array<String>) {
    /**
     * Middleware logic goes here (before the next call)
     */
    // console.log(ctx)
    const user = ctx.auth.getUserOrFail()
    await user.load('users_roles')
    await user.users_roles.load('role')
    await user.users_roles.role.load('group_roles')
    const groups_roles = user.users_roles.role.group_roles

    for(let i = 0; i< groups_roles.length;i++){
      await groups_roles[i].load('group')
    }

    const groups = groups_roles.map((x)=>x.group.name)

    const findIfMatch = groups.map((x)=>groupList.includes(x))

    if(findIfMatch.includes(true)){
      const output = await next()
      return output
    }else{
      throw new Exception('User is not in the group that can access it')
    }

  }
}

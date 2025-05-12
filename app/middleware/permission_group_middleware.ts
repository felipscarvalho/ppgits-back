import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class PermissionGroupMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    /**
     * Middleware logic goes here (before the next call)
     */
    // console.log(ctx)
    const user = ctx.auth.getUserOrFail()
    await user.load('module')
    await user.module.load('group')
    const group = user.module.group
    console.log(group[0].name)



    /**
     * Call next method in the pipeline and return its output
     */
    const output = await next()
    return output
  }
}

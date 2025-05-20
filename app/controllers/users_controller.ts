import User from '#models/user'
import { UserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class UsersController {
  async index({ response }: HttpContext) {
    const users = await User.all()
    response.json(users)
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(UserValidator)
    const user = new User()
    user.fill(payload)
    await user.save()
    return response.json(user)
  }
}

import User from '#models/user'
import { LoginValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async login({ request, response }: HttpContext) {
    try {
      const { email, password } = await request.validateUsing(LoginValidator)
      const user = await User.verifyCredentials(email, password)
      if (user) {
        const accessToken = await User.accessTokens.create(user)
        return response.sendSuccess({ accessToken, user }, request)
      } else {
        return response.sendFail({ message: 'login Error' }, request)
      }
    } catch (error) {
      throw error
    }
  }

  async logout({ auth, response, request }: HttpContext) {
    try {
      await auth.use('api').invalidateToken()
      return response.sendSuccess('token invalidated', request)
    } catch (error) {
      throw error
    }
  }

  async me({ auth, response, request }: HttpContext) {
    await auth.check()
    response.sendSuccess(auth.user, request, 201)
  }
}

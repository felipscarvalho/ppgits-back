import { AuthService } from '#services/auth_service'
import { LoginValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'
import { SignInDto } from '#dtos/auth_dto'

export default class AuthController {
  async signIn({ request, response }: HttpContext) {
    try {
      const payload: SignInDto = await request.validateUsing(LoginValidator)

      const result = await AuthService.signIn(payload)

      return response.sendSuccess(result, request)
    } catch (error) {
      throw error
    }
  }

  async me({ auth, response, request }: HttpContext) {
    try {
      await auth.check()

      if (!auth.user) {
        return response.sendFail('User not authenticated', request, 401)
      }

      const user = await AuthService.me({ id: auth.user.id })

      response.sendSuccess(user, request, 201)
    } catch (error) {
      throw error
    }
  }

  async signOut({ auth, response, request }: HttpContext) {
    try {
      await auth.use('api').invalidateToken()

      return response.sendSuccess('token invalidated', request)
    } catch (error) {
      throw error
    }
  }
}

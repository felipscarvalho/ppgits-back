import User from '#models/user'
import { LoginValidator } from '#validators/auth'

export class AuthService {
  static async me({ id }: { id: number }) {
    const user = User.query()
      .preload('address')
      .preload('userRoles')
      .preload('userJobs')
      .where('id', id)
      .firstOrFail()

    return user
  }

  static async signIn(email: string, password: string) {
    try {
      const loginPayload = await LoginValidator.validate({ email, password })
      const user = await User.verifyCredentials(loginPayload.email, loginPayload.password)

      if (!user) {
        throw new Error('Invalid credentials')
      }

      const accessToken = await User.accessTokens.create(user)

      return { accessToken, user }
    } catch (error) {
      throw error
    }
  }
}

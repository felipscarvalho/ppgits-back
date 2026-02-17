import User from '#models/user'
import { SignInDto, MeDto } from '#dtos/auth_dto'

export class AuthService {
  static async me(payload: MeDto) {
    const user = User.query()
      .preload('address')
      .preload('userRoles')
      .preload('userJobs')
      .where('id', payload.id)
      .firstOrFail()

    return user
  }

  static async signIn(payload: SignInDto) {
    try {
      const user = await User.verifyCredentials(payload.email, payload.password)

      if (!user) {
        throw new Error('Invalid credentials')
      }

      const accessToken = await User.accessTokens.create(user)

      const result = await User.query()
        .preload('address')
        .preload('userRoles')
        .preload('userJobs')
        .where('id', user.id)
        .firstOrFail()

      return { accessToken, user: result }
    } catch (error) {
      throw error
    }
  }
}

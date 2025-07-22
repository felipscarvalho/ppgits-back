import User from '#models/user'
import { UserService } from '#services/user_service'
import { test } from '@japa/runner'

test.group('Login', () => {
  test('example test', async ({ assert,client }) => {
    const user = await User.first()
    const roles = await UserService.getUserRoles(user)
    console.log(roles)
  })
})

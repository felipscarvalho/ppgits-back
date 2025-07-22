import User from '#models/user'
import { UserService } from '#services/user_service'
import { test } from '@japa/runner'


test.group('Get user roles', () => {
  test('example test', async ({ assert }) => {
    const user = await User.first()
    let retorno
    if(user){
      retorno = await new UserService().getUserRoles(user)
    }
    console.log(retorno)
    assert.ok(retorno)
  })
})

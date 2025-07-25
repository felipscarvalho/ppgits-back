import Address from '#models/address'
import User from '#models/user'
import UsersRole from '#models/users_role'
import { UserService } from '#services/user_service'
import db from '@adonisjs/lucid/services/db'
import { test } from '@japa/runner'

test.group('Login', () => {
  test('example test', async ({ assert, client }) => {
    const currentUser = await User.findOrFail(4)
    console.log(currentUser.id)
    await currentUser.load('usersRoles')
    const currentUserRoles = currentUser.usersRoles
    console.log(currentUserRoles)
    const currentUserRolesArr = currentUserRoles.map((currentUserRole) => {
      return currentUserRole.roleId
    })
    console.log(currentUserRolesArr)
  })
})

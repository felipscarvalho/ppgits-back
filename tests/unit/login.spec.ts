import Address from '#models/address'
import User from '#models/user'
import UsersRole from '#models/users_role'
import { UserService } from '#services/user_service'
import db from '@adonisjs/lucid/services/db'
import { test } from '@japa/runner'

test.group('Login', () => {
  test('example test', async ({ assert, client }) => {
    const address = await Address.find(55)
    console.log(address)
  })
})

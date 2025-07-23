import User from '#models/user'
import { UserService } from '#services/user_service'
import db from '@adonisjs/lucid/services/db'
import { test } from '@japa/runner'

test.group('Login', () => {
  test('example test', async ({ assert,client }) => {
    const trx = await db.transaction()
    console.log(trx)

      })
})

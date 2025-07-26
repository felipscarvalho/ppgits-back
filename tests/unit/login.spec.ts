import User from '#models/user'
import { UserJobService } from '#services/user_job_service'
import { UserRoleService } from '#services/user_role_service'
import db from '@adonisjs/lucid/services/db'
import { test } from '@japa/runner'

test.group('Login', () => {
  test('example test', async ({ assert }) => {
    const trx = await db.transaction()
    const user = await User.findOrFail(4)
    const resultado = await UserJobService.updateUserJobs([], user, trx)
    trx.commit()
    console.log(resultado)
    assert.ok(resultado)
    return
  })
})

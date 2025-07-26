import Menu from '#models/menu'
import User from '#models/user'
import { UserRoleService } from '#services/user_role_service'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import db from '@adonisjs/lucid/services/db'

export default class extends BaseSeeder {
  async run() {
    // // Write your database queries inside the run method
    // const user = await User.firstOrFail()
    // const trx = await db.transaction()
    // await UserRoleService.CreateUserRole([1, 2, 3, 4, 5], user, trx)
    // trx.commit()
  }
}

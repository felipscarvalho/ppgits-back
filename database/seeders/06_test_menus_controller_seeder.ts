import Menu from '#models/menu'
import RoleMenu from '#models/role_menu'
import User from '#models/user'
import UserRoles from '#models/user_roles'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import db from '@adonisjs/lucid/services/db'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    const user = await User.firstOrFail()
    const trx = await db.transaction()
    await UserRoles.createMany(
      [
        {
          userId: user.id,
          roleId: 1,
        },
        {
          userId: user.id,
          roleId: 2,
        },
        {
          userId: user.id,
          roleId: 3,
        },
        {
          userId: user.id,
          roleId: 4,
        },
        {
          userId: user.id,
          roleId: 5,
        },
      ],
      { client: trx }
    )
    const menus = await Menu.createMany([
      {
        moduleId: 1,
        parentMenuId: 1,
        path: 'sefasefasefsef',
        name: 'sefasef',
        alias: 'sefasefas',
        icon: 'sefasA',
        isActive: true,
        order: 1,
      },
      {
        moduleId: 2,
        parentMenuId: 1,
        path: 'sefasefasefsef',
        name: 'sefasef',
        alias: 'sefasefas',
        icon: 'sefasA',
        isActive: true,
        order: 2,
      },
      {
        moduleId: 1,
        parentMenuId: 1,
        path: 'sifcsesaseosep',
        name: 'sepalefphh',
        alias: 'sehhkjasefas',
        icon: 'sefassefaseA',
        isActive: true,
        order: 2,
      },
    ])

    await RoleMenu.createMany([
      {
        menuId: menus[0].id,
        roleId: menus[1].id,
      },
      {
        menuId: menus[2].id,
        roleId: menus[1].id,
      },
    ])

    trx.commit()
  }
}

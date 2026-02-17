import Menu from '#models/menu'
import Role from '#models/role'
import RoleMenu from '#models/role_menu'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    const rolesNotPsi = await Role.query().whereNot('cbo', '251540')
    const idReqTrataPsi = 1
    for (const roleNPsi of rolesNotPsi) {
      await RoleMenu.create({
        roleId: roleNPsi.id,
        menuId: idReqTrataPsi,
      })
    }

    const psiTrabalho = await Role.findBy('cbo', '251540')

    const idAcompanhamento = 2
    await RoleMenu.create({
      roleId: psiTrabalho?.id,
      menuId: idAcompanhamento,
    })

    const admRole = await Role.findBy('cbo', 'admin')
    const menus = await Menu.all()

    for (const menu of menus) {
      await RoleMenu.create({
        roleId: admRole?.id,
        menuId: menu.id,
      })
    }

    const idAcompanharCat = 5
    const idCriarCat = 3
    const allRoles = await Role.all()
    for (const role of allRoles) {
      await RoleMenu.createMany([
        {
          roleId: role?.id,
          menuId: idCriarCat,
        },
        {
          roleId: role?.id,
          menuId: idAcompanharCat,
        },
      ])
    }
  }
}

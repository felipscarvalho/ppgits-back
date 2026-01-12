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
    await RoleMenu.create({
      roleId: admRole?.id,
      menuId: 6,
    })
    await RoleMenu.create({
      roleId: admRole?.id,
      menuId: 7,
    })
    await RoleMenu.create({
      roleId: admRole?.id,
      menuId: 8,
    })
    await RoleMenu.create({
      roleId: admRole?.id,
      menuId: 9,
    })
    await RoleMenu.create({
      roleId: admRole?.id,
      menuId: 10,
    })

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

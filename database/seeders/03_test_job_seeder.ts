import Job from '#models/job'
import Role from '#models/role'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    const testRole = await Role.create({ cbo: 'xxxxxx', name: 'test_role' })
    await Job.createMany([
      { activity: 'limpar banheiros', roleId: testRole.id },
      { activity: 'varrer o chão', roleId: testRole.id },
      { activity: 'lavar a louça', roleId: testRole.id },
      { activity: 'tirar o lixo', roleId: testRole.id },
      { activity: 'passar pano nas mesas', roleId: testRole.id },
      { activity: 'organizar prateleiras', roleId: testRole.id },
      { activity: 'repor papel higiênico', roleId: testRole.id },
      { activity: 'desinfetar maçanetas', roleId: testRole.id },
      { activity: 'limpar espelhos', roleId: testRole.id },
      { activity: 'varrer área externa', roleId: testRole.id },
      { activity: 'regar plantas', roleId: testRole.id },
      { activity: 'recolher recicláveis', roleId: testRole.id },
      { activity: 'higienizar cadeiras', roleId: testRole.id },
      { activity: 'lavar vidros', roleId: testRole.id },
      { activity: 'organizar materiais de limpeza', roleId: testRole.id },
    ])
  }
}

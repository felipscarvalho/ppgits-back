import Job from '#models/job'
import Role from '#models/role'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    const test_role = await Role.create({cbo:"xxxxxx",name:"test_role"})
    await Job.createMany([
  { activity: "limpar banheiros",roleId:test_role.id },
  { activity: "varrer o chão",roleId:test_role.id },
  { activity: "lavar a louça",roleId:test_role.id },
  { activity: "tirar o lixo" ,roleId:test_role.id},
  { activity: "passar pano nas mesas",roleId:test_role.id },
  { activity: "organizar prateleiras",roleId:test_role.id },
  { activity: "repor papel higiênico",roleId:test_role.id },
  { activity: "desinfetar maçanetas",roleId:test_role.id },
  { activity: "limpar espelhos",roleId:test_role.id },
  { activity: "varrer área externa",roleId:test_role.id },
  { activity: "regar plantas",roleId:test_role.id },
  { activity: "recolher recicláveis",roleId:test_role.id },
  { activity: "higienizar cadeiras",roleId:test_role.id },
  { activity: "lavar vidros",roleId:test_role.id },
  { activity: "organizar materiais de limpeza",roleId:test_role.id }])
  }
}

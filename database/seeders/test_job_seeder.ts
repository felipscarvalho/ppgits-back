import Job from '#models/job'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await Job.createMany([
  { "activity": "limpar banheiros" },
  { "activity": "varrer o chão" },
  { "activity": "lavar a louça" },
  { "activity": "tirar o lixo" },
  { "activity": "passar pano nas mesas" },
  { "activity": "organizar prateleiras" },
  { "activity": "repor papel higiênico" },
  { "activity": "desinfetar maçanetas" },
  { "activity": "limpar espelhos" },
  { "activity": "varrer área externa" },
  { "activity": "regar plantas" },
  { "activity": "recolher recicláveis" },
  { "activity": "higienizar cadeiras" },
  { "activity": "lavar vidros" },
  { "activity": "organizar materiais de limpeza" }])
  }
}

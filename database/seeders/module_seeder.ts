import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Module from '#models/module'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await Module.createMany([
      {
        id: 1,
        name: 'PCMSO',
        alias: 'pcmso',
      },
      {
        id: 2,
        name: 'Psicologia',
        alias: 'psicologia',
      },
      {
        id: 3,
        name: 'Manutenção',
        alias: 'manutencao',
      },
      {
        id: 4,
        name: 'Esportes',
        alias: 'esporte',
      },
    ])
  }
}

import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Module from '#models/module'

export default class extends BaseSeeder {
  async run() {
    await Module.createMany([
      {
        id: 1,
        name: 'Base',
        alias: 'base',
      },
      {
        id: 2,
        name: 'PCMSO',
        alias: 'pcmso',
      },
      {
        id: 3,
        name: 'Psicologia',
        alias: 'psicologia',
      },
      {
        id: 4,
        name: 'Manutenção',
        alias: 'manutencao',
      },
      {
        id: 5,
        name: 'Esportes',
        alias: 'esportes',
      },
    ])
  }
}

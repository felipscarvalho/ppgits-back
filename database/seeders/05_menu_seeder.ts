import Menu from '#models/menu'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  // psi:
  // requirir tratamento (todos - NOT(psi))
  // acompanhamentos (psicologo)
  // PCMSO:
  // cadastrar CAT (Todos)
  // acompanhar CAT (TODOS)
  // alterar CAT (Médico do trabalho)
  // Manutenćao:
  async run() {
    // Write your database queries inside the run method
    const menus = await Menu.createMany([
      {
        id: 1,
        name: 'requerer tratamento',
        alias: 'requerer-tratamento',
        path: 'lugar',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 2,
      },
      {
        id: 2,
        name: 'acompanhamento',
        alias: 'acompanhamento',
        path: 'lugar',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 2,
      },
      {
        id: 3,
        name: 'cadastrar CAT',
        alias: 'cadastrar-cat',
        path: 'lugar',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
      {
        id: 4,
        name: 'alterar CAT',
        alias: 'alterar cat',
        path: 'lugar',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
      {
        id: 5,
        name: 'acompanhar CAT',
        alias: 'acompanhar cat',
        path: 'lugar',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
      {
        id: 6,
        name: 'Formulários',
        alias: 'formularios',
        path: 'forms',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
      {
        id: 7,
        name: 'Ordens de Serviço',
        alias: 'service-orders',
        path: 'service-orders',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
      {
        id: 8,
        name: 'PMOCs',
        alias: 'pmocs',
        path: 'pmocs',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
      {
        id: 9,
        name: 'Ambientes',
        alias: 'ambients',
        path: 'ambients',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
      {
        id: 10,
        name: 'Equipamentos',
        alias: 'equipamentos',
        path: 'equipamentos',
        icon: 'icone',
        isActive: true,
        isHidden: false,
        order: 1,
        moduleId: 1,
      },
    ])
  }
}

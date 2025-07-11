import Address from '#models/address'
import Employer from '#models/employer'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const address = await Address.create({
      city: 'Aracaju',
      state: 'Sergipe',
      street: 'Rua Exmplo',
      neighborhood: 'Bairro Exemplo',
      complement: 'Predio',
      postalCode: '49030355',
      number: 10,
    })

    await Employer.create({
      addressId: address.id,
      companyName: 'Agitte',
      cnpj: '0',
      cnes: '0',
      cnae: '0',
    })

    // Write your database queries inside the run method
  }
}

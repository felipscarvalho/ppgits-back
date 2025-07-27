import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Address from '#models/address'
import Employer from '#models/employer'
import User from '#models/user'
import { DateTime } from 'luxon'

export default class extends BaseSeeder {
  async run() {
    const address = await Address.createMany([
      {
        city: 'Aracaju',
        state: 'Sergipe',
        street: 'Rua Exemplo',
        neighborhood: 'Bairro Exemplo',
        complement: 'Predio',
        postalCode: '49030355',
        number: 10,
      },
      {
        city: 'Aracaju',
        state: 'Sergipe',
        street: 'Rua Exemplo',
        neighborhood: 'Bairro Exemplo',
        complement: 'Predio',
        postalCode: '49030355',
        number: 10,
      },
    ])

    let employerx = await Employer.first()
    if (!employerx) {
      employerx = await Employer.create({
        addressId: address[0].id,
        companyName: 'Agitte',
        cnpj: '00000000000000',
        cnes: '0000000',
        cnae: '0000-0/00',
      })
    }

    // Cria um novo usuário admin
    const user = await User.create({
      fullName: 'joesley da Silva',
      email: 'joesley@example.com',
      password: 'joesley1234', // Senha criptografada
      phone: '1234567a9',
      internalCode: 'aaaxxx',
      gender: 'Masculino',
      dob: DateTime.now(), // Data de nascimento, substitua conforme necessário
      status: true,
      cpf: '12245678901',
      rg: '1224567890',
      pisPasep: '123256789',
      addressId: address[1].id, // Agora usa o ID do endereço criado
      salary: null, // Coloque o salário desejado
      ctps: '1234527890',
      maritalStatus: 'Solteiro',
      moduleId: 1, // Use o ID de um módulo válido no seu banco de dados
      employerId: employerx.id, // Use o ID de um empregador válido no seu banco de dados
      registrationType: 'seila',
      registrationValue: 'x2xx',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      deletedAt: DateTime.now(),
    })

    await User.accessTokens.create(user) // Write your database queries inside the run method

    const user2 = await User.create({
      fullName: 'lucas da Silva',
      email: 'lucas@example.com',
      password: 'lucas123456', // Senha criptografada
      phone: '1254567a9',
      internalCode: 'alaxxx',
      gender: 'Masculino',
      dob: DateTime.now(), // Data de nascimento, substitua conforme necessário
      status: true,
      cpf: '12245578901',
      rg: '1224467890',
      pisPasep: '133256789',
      addressId: address[0].id, // Agora usa o ID do endereço criado
      salary: null, // Coloque o salário desejado
      ctps: '1237527890',
      maritalStatus: 'Solteiro',
      moduleId: 1, // Use o ID de um módulo válido no seu banco de dados
      employerId: employerx.id, // Use o ID de um empregador válido no seu banco de dados
      registrationType: 'seila',
      registrationValue: 'x27x',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      deletedAt: DateTime.now(),
    })
    await User.accessTokens.create(user2) // Write your database queries inside the run method
  }
}

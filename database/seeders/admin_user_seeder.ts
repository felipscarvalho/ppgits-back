import User from '#models/user'
import Address from '#models/address'
import Module from '#models/module'
import Employer from '#models/employer'

import { DateTime } from 'luxon'
import Hash from '@adonisjs/core/services/hash'

export default class AdminUserSeeder {
  // Defina o tipo de retorno explícito para o método run
  async run() {
    await Module.createMany([
      {
        id: 10,
        name: 'teste',
        alias: 'teste',
      },
    ])
    // Cria um endereço e obtém o ID
    const address = await Address.create({
      city: 'Aracaju',
      state: 'Sergipe',
      street: 'Rua Exemplo',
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

    // Cria um novo usuário admin
    await User.create({
      fullName: 'Administrador',
      email: 'admin@example.com',
      password: await Hash.make('adminpassword'), // Senha criptografada
      phone: '123456789',
      registration: '12345',
      gender: 'Masculino',
      dob: DateTime.now(), // Data de nascimento, substitua conforme necessário
      status: true,
      cpf: '12345678901',
      rg: '1234567890',
      pisPasep: '123456789',
      addressId: address.id, // Agora usa o ID do endereço criado
      salary: null, // Coloque o salário desejado
      ctps: '1234567890',
      maritalStatus: 'Solteiro',
      moduleId: 10, // Use o ID de um módulo válido no seu banco de dados
      employerId: 1, // Use o ID de um empregador válido no seu banco de dados
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      deletedAt: DateTime.now(),
    })
  }
}

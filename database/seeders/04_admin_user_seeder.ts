import User from '#models/user'
import Address from '#models/address'
import Employer from '#models/employer'

import { DateTime } from 'luxon'
import Role from '#models/role'
import UserRoles from '#models/user_roles'

export default class AdminUserSeeder {
  // Defina o tipo de retorno explícito para o método run
  async run() {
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

    const employer = await Employer.create({
      addressId: address.id,
      companyName: 'Agitte',
      cnpj: '0',
      cnes: '0',
      cnae: '0',
    })

    // Cria um novo usuário admin
    const user = await User.create({
      fullName: 'Administrador',
      email: 'admin@example.com',
      password: 'adminpassword', // Senha criptografada
      phone: '123456789',
      internalCode: 'xxxxxx',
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
      moduleId: 1, // Use o ID de um módulo válido no seu banco de dados
      employerId: employer.id, // Use o ID de um empregador válido no seu banco de dados
      registrationType: 'seila',
      registrationValue: 'xxxx',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      deletedAt: null,
    })
    const admRole = await Role.findBy('cbo', 'admin')
    await UserRoles.create({
      roleId: admRole?.id,
      userId: user.id,
    })
    await User.accessTokens.create(user)
  }
}

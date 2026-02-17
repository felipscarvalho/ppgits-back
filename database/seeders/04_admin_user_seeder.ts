import User from '#models/user'
import Address from '#models/address'
import Employer from '#models/employer'

import { DateTime } from 'luxon'
import Role from '#models/role'
import UserRoles from '#models/user_roles'

export default class AdminUserSeeder {
  async run() {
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

    const user = await User.create({
      fullName: 'Administrador',
      email: 'admin@example.com',
      password: 'adminpassword',
      phone: '123456789',
      internalCode: 'xxxxxx',
      gender: 'Masculino',
      dob: DateTime.now(),
      status: true,
      cpf: '12345678901',
      rg: '1234567890',
      pisPasep: '123456789',
      addressId: address.id,
      salary: null,
      ctps: '1234567890',
      maritalStatus: 'Solteiro',
      moduleId: 1,
      employerId: employer.id,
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

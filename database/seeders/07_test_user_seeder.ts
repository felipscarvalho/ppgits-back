import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Address from '#models/address'
import Employer from '#models/employer'
import User from '#models/user'
import { DateTime } from 'luxon'
import UserRoles from '#models/user_roles'
import Role from '#models/role'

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
      addressId: null, // Agora usa o ID do endereço criado
      salary: null, // Coloque o salário desejado
      ctps: '1234527890',
      maritalStatus: 'Solteiro',
      moduleId: 1, // Use o ID de um módulo válido no seu banco de dados
      employerId: employerx.id, // Use o ID de um empregador válido no seu banco de dados
      registrationType: 'seila',
      registrationValue: 'x2xx',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
    })

    await User.accessTokens.create(user) // Write your database queries inside the run method

    const new_users = await User.createMany([
      {
        fullName: 'Lucas da Silva',
        email: 'lucas@example.com',
        password: 'lucas123456',
        phone: '1254567a9',
        internalCode: 'alaxxx',
        gender: 'Masculino',
        dob: DateTime.now(),
        status: true,
        cpf: '12245578901',
        rg: '1224467890',
        pisPasep: '133256789',
        addressId: null,
        salary: null,
        ctps: '1237527890',
        maritalStatus: 'Solteiro',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'seila',
        registrationValue: 'x27x',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'Mariana Oliveira',
        email: 'mariana@example.com',
        password: 'mariana123456',
        phone: '1298765a3',
        internalCode: 'marxxx',
        gender: 'Feminino',
        dob: DateTime.now(),
        status: true,
        cpf: '23456789101',
        rg: '2233445566',
        pisPasep: '244356789',
        addressId: null,
        salary: null,
        ctps: '2234567890',
        maritalStatus: 'Casado',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'registro',
        registrationValue: 'y87y',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'Pedro Costa',
        email: 'pedro@example.com',
        password: 'pedro123456',
        phone: '1277889b1',
        internalCode: 'pedxxx',
        gender: 'Masculino',
        dob: DateTime.now(),
        status: true,
        cpf: '34567890123',
        rg: '3344556677',
        pisPasep: '355456789',
        addressId: null,
        salary: null,
        ctps: '3345678901',
        maritalStatus: 'Solteiro',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'temporário',
        registrationValue: 'z14z',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'Ana Beatriz Lima',
        email: 'ana@example.com',
        password: 'ana123456',
        phone: '1288997c2',
        internalCode: 'anaxxx',
        gender: 'Feminino',
        dob: DateTime.now(),
        status: true,
        cpf: '45678901234',
        rg: '4455667788',
        pisPasep: '466556789',
        addressId: null,
        salary: null,
        ctps: '4456789012',
        maritalStatus: 'Divorciado',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'efetivo',
        registrationValue: 'k55k',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'João Mendes',
        email: 'joao@example.com',
        password: 'joao123456',
        phone: '1299776d3',
        internalCode: 'joaxxx',
        gender: 'Masculino',
        dob: DateTime.now(),
        status: true,
        cpf: '56789012345',
        rg: '5566778899',
        pisPasep: '577656789',
        addressId: null,
        salary: null,
        ctps: '5567890123',
        maritalStatus: 'Casado',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'contrato',
        registrationValue: 'm88m',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'Bruna Rocha',
        email: 'bruna@example.com',
        password: 'bruna123456',
        phone: '1212121e4',
        internalCode: 'bruxxx',
        gender: 'Feminino',
        dob: DateTime.now(),
        status: true,
        cpf: '67890123456',
        rg: '6677889900',
        pisPasep: '688756789',
        addressId: null,
        salary: null,
        ctps: '6678901234',
        maritalStatus: 'Solteiro',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'estágio',
        registrationValue: 'p44p',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'Carlos Henrique',
        email: 'carlos@example.com',
        password: 'carlos123456',
        phone: '1233435f5',
        internalCode: 'carxxx',
        gender: 'Masculino',
        dob: DateTime.now(),
        status: true,
        cpf: '78901234567',
        rg: '7788990011',
        pisPasep: '799856789',
        addressId: null,
        salary: null,
        ctps: '7789012345',
        maritalStatus: 'Solteiro',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'clt',
        registrationValue: 'r33r',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'Fernanda Souza',
        email: 'fernanda@example.com',
        password: 'fernanda123456',
        phone: '1243546g6',
        internalCode: 'ferxxx',
        gender: 'Feminino',
        dob: DateTime.now(),
        status: true,
        cpf: '89012345678',
        rg: '8899001122',
        pisPasep: '800956789',
        addressId: null,
        salary: null,
        ctps: '8890123456',
        maritalStatus: 'Solteiro',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'pj',
        registrationValue: 's66s',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
      {
        fullName: 'Renato Farias',
        email: 'renato@example.com',
        password: 'renato123456',
        phone: '1255657h7',
        internalCode: 'renxxx',
        gender: 'Masculino',
        dob: DateTime.now(),
        status: true,
        cpf: '90123456789',
        rg: '9900112233',
        pisPasep: '911056789',
        addressId: null,
        salary: null,
        ctps: '9901234567',
        maritalStatus: 'Viúvo',
        moduleId: 1,
        employerId: employerx.id,
        registrationType: 'temporário',
        registrationValue: 'v99v',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      },
    ])

    for (const user of new_users) {
      await User.accessTokens.create(user)
    }

    /*
     * Médico do trabalho cbo: 225140,
     * psicologo do trablado cbo: 251540,
     * enfermeiro do trabalho 223530,
     * farmacêutico 223405 //Risco químico,
     * biomédico 221205 //risco biológico
     * enfermeiro 223505 //físico
     * faxineiro 514320 //ergonomico
     *
     * */

    const roleMedicoTrabalho = await Role.findBy('cbo', '225140')
    const psiTrabalhoRole = await Role.findBy('cbo', '251540')
    const enfermeiroTrabRole = await Role.findBy('cbo', '223530')
    const farmaceuticoRole = await Role.findBy('cbo', '223405')
    const biomedicoRole = await Role.findBy('cbo', '221205')
    const enfermeiroRole = await Role.findBy('cbo', '223505')
    const faxineiroRole = await Role.findBy('cbo', '514320')

    await UserRoles.createMany([
      {
        roleId: roleMedicoTrabalho?.id,
        userId: new_users[0].id,
      },
      {
        roleId: psiTrabalhoRole?.id,
        userId: new_users[1].id,
      },
      {
        roleId: enfermeiroTrabRole?.id,
        userId: new_users[2].id,
      },
      {
        roleId: farmaceuticoRole?.id,
        userId: new_users[3].id,
      },
      {
        roleId: biomedicoRole?.id,
        userId: new_users[4].id,
      },
      {
        roleId: enfermeiroRole?.id,
        userId: new_users[5].id,
      },
      {
        roleId: faxineiroRole?.id,
        userId: new_users[6].id,
      },
    ])
  }
}

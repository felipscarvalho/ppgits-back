import Address from '#models/address'
import User from '#models/user'
import UsersJob from '#models/users_job'
import UsersRole from '#models/users_role'
import { CreateUserValidator, UpdateUserValidator } from '#validators/user'
import { CreateUserRoleValidator } from '#validators/user_role'
import { CreateAddressValidator } from '#validators/address'
import { CreateUserJobValidator } from '#validators/user_job'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

//Resolver o BO de quando existe UserRoles e UserJobs no update

function findDuplicated(arr: any[]) {
  const counts: { [key: string]: number } = {}
  const duplicates: any[] = []

  for (const elemento of arr) {
    const chave = JSON.stringify(elemento) // Use JSON.stringify para lidar com objetos
    counts[chave] = (counts[chave] || 0) + 1
    if (counts[chave] === 2) {
      duplicates.push(elemento)
    }
  }
  return duplicates.length > 0
}

/** literally only lists all users */
export default class UsersController {
  async index({ response, request }: HttpContext) {
    const users = await User.all()
    return response.sendSuccess(users, request)
  }

  async read({ request, response, params }: HttpContext) {
    const result: {
      address: Address | null
      user: User | null
      userRoles: UsersRole[] | null
      userJobs: UsersJob[] | null
    } = { address: null, user: null, userRoles: [], userJobs: [] }

    try {
      const user = await User.query().where('id', params.id).whereNull('deletedAt').first()

      if (user) {
        result.user = user
        await user?.load('address')
        const address = user?.address
        if (address && !address.deletedAt) {
          result.address = address
        }

        const userRoles = await UsersRole.query().where('user_id', user.id).whereNull('deletedAt')
        const userJobs = await UsersJob.query().where('user_id', user.id).whereNull('deletedAt')

        result.userRoles = userRoles
        result.userJobs = userJobs
      }

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  /** only stores a user */

  async store({ request, response }: HttpContext) {
    const trx = await db.transaction()

    try {
      const result: {
        address: Address | null
        user: User | null
        userRoles: UsersRole[] | null
        userJobs: UsersJob[] | null
      } = { address: null, user: null, userRoles: [], userJobs: [] }
      const { address, user, userRoles, userJobs } = request.only([
        'address',
        'user',
        'userRoles',
        'userJobs',
      ])

      if (address) {
        const addressPayload = await CreateAddressValidator.validate(address)
        const addressR = new Address()
        addressR.fill(addressPayload)
        addressR.useTransaction(trx)
        await addressR.save()
        result.address = addressR
      }

      if (result.address) {
        user.addressId = result.address.id
      } else {
        user.addressId = null
      }
      const rawPayload = await CreateUserValidator.validate(user)
      const userPayload = {
        ...rawPayload,
        dob: DateTime.fromJSDate(rawPayload.dob), // agora é DateTime
      }
      const userR = new User()
      userR.fill(userPayload)
      userR.useTransaction(trx)
      await userR.save()
      result.user = userR

      if (userRoles) {
        if (findDuplicated(userRoles)) {
          throw new Error('Erro duplicated value for role')
        }

        const userRolesPayload = await CreateUserRoleValidator.validate(userRoles)

        for (const userRolePayload of userRolesPayload) {
          const userRolesR = new UsersRole()
          userRolesR.roleId = userRolePayload
          userRolesR.userId = result.user.id
          userRolesR.useTransaction(trx)
          await userRolesR.save()
          result.userRoles?.push(userRolesR)
        }
      }

      if (userJobs) {
        if (findDuplicated(userJobs)) {
          throw new Error('Erro duplicated value for job')
        }

        const userJobsPayload = await CreateUserJobValidator.validate(userJobs)
        for (const userJobPayload of userJobsPayload) {
          const userJobsR = new UsersJob()
          userJobsR.userId = result.user.id
          userJobsR.jobId = userJobPayload
          userJobsR.useTransaction(trx)
          await userJobsR.save()
          result.userJobs?.push(userJobsR)
        }
      }
      trx.commit()

      return response.sendSuccess(result, request, 201)
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }

  async update({ request, response }: HttpContext) {
    const trx = await db.transaction()
    try {
      const result: {
        address: Address | null
        user: User | null
        userRoles: UsersRole[] | null
        userJobs: UsersJob[] | null
      } = { address: null, user: null, userRoles: [], userJobs: [] }
      const { address, user, userRoles, userJobs } = request.only([
        'address',
        'user',
        'userRoles',
        'userJobs',
      ])

      if (address) {
        const addressPayload = await CreateAddressValidator.validate(address)
        if (user.addressId) {
          const addressChange = await Address.findOrFail(user.addressId)
          addressChange.merge(addressPayload)
          addressChange.useTransaction(trx)
          await addressChange.save()
          result.address = addressChange
        } else {
          const addressR = new Address()
          addressR.fill(addressPayload)
          addressR.useTransaction(trx)
          await addressR.save()
          result.address = addressR
        }
      }

      const rawUpdate = await UpdateUserValidator.validate(user)
      if (result.address) {
        user.addressId = result.address.id
      } else {
        user.addressId = null
      }
      const userChagend = await User.findOrFail(user.id)
      const updatePayload = {
        ...rawUpdate,
        dob: DateTime.fromJSDate(rawUpdate.dob),
      }
      userChagend.merge(updatePayload)
      userChagend.useTransaction(trx)
      await userChagend.save()
      result.user = userChagend

      // Atualizando os userRoles com soft delete para relações removidas
      const currentRoles = await UsersRole.query().where('user_id', user.id).whereNull('deletedAt')
      const currentDeletedRoles = await UsersRole.query()
        .where('user_id', user.id)
        .whereNotNull('deletedAt')
      if (userRoles) {
        if (findDuplicated(userRoles)) {
          throw new Error('Erro duplicated value for role')
        }
        const userRolesPayload = await CreateUserRoleValidator.validate(userRoles)
        //Deletando os que estão ativos
        const exist = []
        for (const currentRole of currentRoles) {
          if (!userRolesPayload.includes(currentRole.roleId)) {
            currentRole.deletedAt = DateTime.local()
            currentRole.useTransaction(trx)
            await currentRole.save()
          } else {
            //index UserRolesPayload and currentRole
            exist.push(currentRole.roleId)
          }
        }
        //Incluindo os deletados do BD
        for (const currentDeletedRole of currentDeletedRoles) {
          if (userRolesPayload.includes(currentDeletedRole.roleId)) {
            currentDeletedRole.deletedAt = null
            currentDeletedRole.useTransaction(trx)
            await currentDeletedRole.save()
            //index UserRolesPayload and currentDeletedRoles
            exist.push(currentDeletedRole.roleId)
          }
        }
        //Incluindo novos registros
        for (const newElement of userRolesPayload) {
          if (!exist.includes(newElement)) {
            const userRole = new UsersRole()
            userRole.userId = user.id
            userRole.roleId = newElement
            userRole.useTransaction(trx)
            await userRole.save()
          }
        }
      } else {
        for (const currentRole of currentRoles) {
          currentRole.deletedAt = DateTime.local()
          currentRole.useTransaction(trx)
          await currentRole.save()
        }
      }

      // Atualizando os userJobs com soft delete para relações removidas
      const currentJobs = await UsersJob.query().where('userId', user.id).whereNull('deletedAt') // Busca os jobs atuais
      const currentDeletedJobs = await UsersJob.query()
        .where('user_id', user.id)
        .whereNotNull('deletedAt')
      if (userJobs) {
        if (findDuplicated(userJobs)) {
          throw new Error('Erro duplicated value for jobs')
        }
        const userJobsPayload = await CreateUserJobValidator.validate(userJobs)
        const exist = []
        for (const currentJob of currentJobs) {
          if (!userJobsPayload.includes(currentJob.jobId)) {
            currentJob.deletedAt = DateTime.local()
            currentJob.useTransaction(trx)
            await currentJob.save()
          } else {
            exist.push(currentJob.jobId)
          }
        }

        for (const currentJob of currentDeletedJobs) {
          if (userJobsPayload.includes(currentJob.jobId)) {
            currentJob.deletedAt = null
            currentJob.useTransaction(trx)
            await currentJob.save()
            exist.push(currentJob.jobId)
          }
        }

        for (const newElement of userJobsPayload) {
          if (!exist.includes(newElement)) {
            const userJob = new UsersJob()
            userJob.userId = user.id
            userJob.jobId = newElement
            userJob.useTransaction(trx)
            await userJob.save()
          }
        }
      } else {
        for (const currentJob of currentJobs) {
          currentJob.deletedAt = DateTime.local()
          currentJob.useTransaction(trx)
          await currentJob.save()
        }
      }

      await trx.commit()
      result.userRoles = await UsersRole.query().where('user_id', user.id).whereNull('deleted_at')
      result.userJobs = await UsersJob.query().where('user_id', user.id).whereNull('deletedAt')
      response.sendSuccess(result, request, 200)
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }

  async delete({ request, response, params }: HttpContext) {
    const trx = await db.transaction()
    try {
      const user = await User.findOrFail(params.id)

      user.deletedAt = DateTime.local()
      user.useTransaction(trx)
      user.save()

      await user.load('address')
      const address = user.address
      console.log(address)
      address.deletedAt = DateTime.local()

      await address.useTransaction(trx).save()

      await user.load('usersRoles')
      const userRoles = user.usersRoles
      for (const userRole of userRoles) {
        userRole.deletedAt = DateTime.local()
        userRole.useTransaction(trx)
        await userRole.save()
      }

      await user.load('usersJobs')
      const userJobs = user.usersJobs
      for (const userJob of userJobs) {
        userJob.deletedAt = DateTime.local()
        userJob.useTransaction(trx)
        await userJob.save()
      }
      trx.commit()
      response.sendSuccess({ message: 'success deleted' }, request, 200)
    } catch (error) {
      trx.rollback()
      throw error
    }
  }
}

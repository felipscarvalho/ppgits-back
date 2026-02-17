import User from '#models/user'
import db from '@adonisjs/lucid/services/db'
import { AddressService } from '#services/address_service'
import { UserRoleService } from '#services/user_role_service'
import { UserJobService } from '#services/user_job_service'
import {
  IndexUsersDto,
  GetUserByIdDto,
  CreateUserDto,
  UpdateUserDto,
  DeleteUserDto,
} from '#dtos/user_dto'

export class UserService {
  static async index(payload: IndexUsersDto) {
    const users = await User.query()
      .preload('address')
      .preload('userRoles')
      .preload('userJobs')
      .paginate(payload.page, payload.perPage)

    return users
  }

  static async create(payload: CreateUserDto) {
    const trx = await db.transaction()

    try {
      const formattedUserRoles = payload.userRoles.map((roleId: number) => ({ roleId }))
      const formattedUserJobs = payload.userJobs.map((jobId: number) => ({ jobId }))

      const createdUser = await User.create(
        {
          fullName: payload.fullName,
          email: payload.email,
          password: payload.password,
          phone: payload.phone,
          dob: payload.dob,
          internalCode: payload.internalCode,
          status: payload.status,
          gender: payload.gender,
          cpf: payload.cpf,
          rg: payload.rg,
          pisPasep: payload.pisPasep,
          salary: payload.salary,
          ctps: payload.ctps,
          maritalStatus: payload.maritalStatus,
          registrationType: payload.registrationType,
          registrationValue: payload.registrationValue,
          employerId: payload.employerId,
          moduleId: 1,
        },
        { client: trx }
      )

      let createdAddress = null
      if (payload.address) {
        createdAddress = await AddressService.create(payload.address, trx)
        await createdUser.useTransaction(trx).related('address').associate(createdAddress)
      }

      await createdUser.related('userRoles').createMany(formattedUserRoles, { client: trx })
      await createdUser.related('userJobs').createMany(formattedUserJobs, { client: trx })

      const result = await User.query({ client: trx })
        .where('id', createdUser.id)
        .preload('address')
        .preload('userRoles')
        .preload('userJobs')
        .firstOrFail()

      await trx.commit()

      return result
    } catch (error) {
      await trx.rollback()

      throw error
    }
  }

  static async getById(payload: GetUserByIdDto) {
    try {
      const user = await User.query()
        .preload('address')
        .preload('userRoles')
        .preload('userJobs')
        .where('id', payload.id)
        .firstOrFail()

      return user
    } catch (error) {
      throw error
    }
  }

  static async update(payload: UpdateUserDto) {
    const trx = await db.transaction()

    try {
      const currentUser = await User.findOrFail(payload.id, { client: trx })

      await currentUser
        .useTransaction(trx)
        .merge({
          fullName: payload.fullName,
          email: payload.email,
          password: payload.password,
          phone: payload.phone,
          dob: payload.dob,
          internalCode: payload.internalCode,
          status: payload.status,
          gender: payload.gender,
          cpf: payload.cpf,
          rg: payload.rg,
          pisPasep: payload.pisPasep,
          salary: payload.salary,
          ctps: payload.ctps,
          maritalStatus: payload.maritalStatus,
          registrationType: payload.registrationType,
          registrationValue: payload.registrationValue,
          employerId: payload.employerId,
        })
        .save()

      if (!currentUser.addressId && payload.address) {
        const createdAddress = await AddressService.create(payload.address, trx)
        await currentUser.useTransaction(trx).related('address').associate(createdAddress)
      }

      if (currentUser.addressId && !payload.address) {
        const deletedAddress = await AddressService.delete({ id: currentUser.addressId }, trx)
        await currentUser.useTransaction(trx).related('address').dissociate(deletedAddress)
      }

      if (currentUser.addressId && payload.address) {
        await AddressService.update({ ...payload.address, id: currentUser.addressId }, trx)
      }

      await UserRoleService.update({ userId: currentUser.id, roles: payload.userRoles }, trx)

      await UserJobService.update({ userId: currentUser.id, jobs: payload.userJobs }, trx)

      const result = await User.query({ client: trx })
        .where('id', currentUser.id)
        .preload('address')
        .preload('userRoles')
        .preload('userJobs')
        .firstOrFail()

      await trx.commit()

      return result
    } catch (error) {
      await trx.rollback()

      throw error
    }
  }

  static async delete(payload: DeleteUserDto) {
    const trx = await db.transaction()

    try {
      const user = await User.query({ client: trx })
        .preload('address')
        .preload('userRoles')
        .preload('userJobs')
        .where('id', payload.id)
        .firstOrFail()

      if (user.addressId) {
        await AddressService.delete({ id: user.addressId }, trx)
      }

      if (user.userRoles) {
        await UserRoleService.delete({ roles: user.userRoles }, trx)
      }

      if (user.userJobs) {
        await UserJobService.delete({ jobs: user.userJobs }, trx)
      }

      await user.delete()

      trx.commit()

      return
    } catch (error) {
      trx.rollback()

      throw error
    }
  }
}

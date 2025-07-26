import User from '#models/user'
import Role from '#models/role'
import { AddressService } from './address_service.js'
import db from '@adonisjs/lucid/services/db'
import { CreateUserValidator, UpdateUserValidator } from '#validators/user'
import { DateTime } from 'luxon'
import { UserRoleService } from './user_role_service.js'
import { UserJobService } from './user_job_service.js'
import { IrawUserRelatives, initUserRelatives } from '../types/usefultype_service.js'
import UsersRole from '#models/users_role'

export class UserService {
  // Your code here
  static async createUser(input: IrawUserRelatives) {
    const trx = await db.transaction()
    try {
      const result = initUserRelatives()

      const rawUserPayload = await CreateUserValidator.validate(input.user)
      const userPayload = {
        ...rawUserPayload,
        dob: DateTime.fromJSDate(rawUserPayload.dob),
      }

      if (input.address) {
        result.address = await AddressService.createAddress(input.address, trx)
      }

      if (result.address) {
        userPayload.addressId = result.address.id
      }

      const userR = new User()
      //TODO sove this problem with types
      userR.fill(userPayload)
      userR.useTransaction(trx)
      await userR.save()
      result.user = userR

      if (input.userRoles) {
        result.userRoles = await UserRoleService.CreateUserRole(input.userRoles, userR, trx)
      }

      if (input.userJobs) {
        result.userJobs = await UserJobService.CreateUserJob(input.userJobs, userR, trx)
      }
      await trx.commit()
      return result
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }

  static async readUser(id: number) {
    try {
      const result = initUserRelatives()
      const user = await User.findOrFail(id)
      result.user = user

      await user.load('address')
      const address = user.address
      result.address = address

      await user.load('usersRoles')
      const userRoles = user.usersRoles
      result.userRoles = userRoles

      await user.load('usersJobs')
      const userJobs = user.usersJobs
      result.userJobs = userJobs

      return result
    } catch (error) {
      throw error
    }
  }

  static async deleteUser(id: number) {
    const trx = await db.transaction()
    try {
      const user = await User.findOrFail(id)
      user.useTransaction(trx)

      await user.load('address')
      if (user.addressId) {
        await AddressService.deleteAddress(user.address, trx)
      }

      await user.load('usersRoles')
      if (user.usersRoles) {
        await UserRoleService.deleteUserRoles(user.usersRoles, trx)
      }

      await user.load('usersJobs')
      if (user.usersJobs) {
        await UserJobService.deleteUserJobs(user.usersJobs, trx)
      }

      await user.delete()

      trx.commit()
      return true
    } catch (error) {
      trx.rollback()
      throw error
    }
  }

  static async updateUser(input: IrawUserRelatives) {
    const trx = await db.transaction()

    try {
      const result = initUserRelatives()

      const userPayload = await UpdateUserValidator.validate(input.user)
      const currentUser = await User.findOrFail(userPayload.id)

      if (currentUser.addressId) {
        if (input.address) {
          input.address.id = currentUser.addressId
          result.address = await AddressService.updateAddress(input.address, trx)
          userPayload.addressId = result.address.id
        } else {
          await currentUser.load('address')
          await AddressService.deleteAddress(currentUser.address, trx)
          userPayload.addressId = null
        }
      } else {
        if (input.address) {
          result.address = await AddressService.createAddress(input.address, trx)
          userPayload.addressId = result.address.id
        }
      }

      if (input.userRoles) {
        result.userRoles = await UserRoleService.updateUserRoles(input.userRoles, currentUser, trx)
      } else {
        await currentUser.load('usersRoles')
        const currentUserRoles = currentUser.usersRoles
        await UserRoleService.deleteUserRoles(currentUserRoles, trx)
      }
      if (input.userJobs) {
        result.userJobs = await UserJobService.updateUserJobs(input.userJobs, currentUser, trx)
      } else {
        await currentUser.load('usersJobs')
        const currentUserJobs = currentUser.usersJobs
        await UserJobService.deleteUserJobs(currentUserJobs, trx)
      }

      currentUser.merge(userPayload)
      currentUser.useTransaction(trx)
      currentUser.save()

      await trx.commit()
      return result
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }

  static async getUserRoles(user: User) {
    await user.load('usersRoles')
    const userRoles = user.usersRoles
    const roles: Role[] = []

    for (const userRole of userRoles) {
      await userRole.load('role')
      roles.push(userRole.role)
    }

    return roles
  }
}

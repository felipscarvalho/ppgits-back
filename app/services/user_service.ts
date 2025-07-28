import User from '#models/user'
import Role from '#models/role'
import { AddressService } from './address_service.js'
import db from '@adonisjs/lucid/services/db'
import { CreateUserValidator, UpdateUserValidator } from '#validators/user'
import { UserRoleService } from '#services/user_role_service'
import { UserJobService } from '#services/user_job_service'
import { IUser } from '#types/user_types'

export class UserService {
  static async index({ page = 1, perPage = 20 }: { page: number; perPage: number }) {
    const users = await User.query()
      .preload('address')
      .preload('usersRoles')
      .preload('usersJobs')
      .paginate(page, perPage)

    return users
  }

  static async create({
    fullName,
    email,
    password,
    phone,
    dob,
    internalCode,
    status,
    gender,
    cpf,
    rg,
    pisPasep,
    salary,
    ctps,
    maritalStatus,
    registrationType,
    registrationValue,
    employerId,
    address,
    userRoles,
    userJobs,
  }: IUser & { userRoles: number[]; userJobs: number[] }) {
    const trx = await db.transaction()

    try {
      const userPayload = await CreateUserValidator.validate({
        fullName,
        email,
        password,
        phone,
        dob,
        internalCode,
        status,
        gender,
        cpf,
        rg,
        pisPasep,
        salary,
        ctps,
        maritalStatus,
        registrationType,
        registrationValue,
        employerId,
      })

      const formattedUserRoles = userRoles.map((roleId: number) => ({ roleId }))
      const formattedUserJobs = userJobs.map((jobId: number) => ({ jobId }))

      const createdUser = await User.create({ ...userPayload, moduleId: 1 }, { client: trx })

      let createdAddress = null
      if (address) {
        createdAddress = await AddressService.create({ address }, trx)
        await createdUser.useTransaction(trx).related('address').associate(createdAddress)
      }

      const createdRoles = await createdUser
        .related('usersRoles')
        .createMany(formattedUserRoles, { client: trx })
      const createdJobs = await createdUser
        .related('usersJobs')
        .createMany(formattedUserJobs, { client: trx })

      await trx.commit()

      return {
        ...createdUser.toJSON(),
        address: createdAddress ? createdAddress : {},
        userRoles: createdRoles,
        userJobs: createdJobs,
      }
    } catch (error) {
      await trx.rollback()

      throw error
    }
  }

  static async getById({ id }: { id: number }) {
    try {
      const user = await User.query()
        .preload('address')
        .preload('usersRoles')
        .preload('usersJobs')
        .where('id', id)
        .firstOrFail()

      return user
    } catch (error) {
      throw error
    }
  }

  static async update({
    fullName,
    email,
    password,
    phone,
    dob,
    internalCode,
    status,
    gender,
    cpf,
    rg,
    pisPasep,
    salary,
    ctps,
    maritalStatus,
    registrationType,
    registrationValue,
    employerId,
    address,
    userRoles,
    userJobs,
  }: IUser & { userRoles: number[]; userJobs: number[] }) {
    const trx = await db.transaction()

    try {
      const userPayload = await UpdateUserValidator.validate({
        fullName,
        email,
        password,
        phone,
        dob,
        internalCode,
        status,
        gender,
        cpf,
        rg,
        pisPasep,
        salary,
        ctps,
        maritalStatus,
        registrationType,
        registrationValue,
        employerId,
      })
      const currentUser = await User.findOrFail(userPayload.id, { client: trx })

      // Address handling
      if (!currentUser.addressId && address) {
        const createdAddress = await AddressService.create({ address }, trx)
        await currentUser.useTransaction(trx).related('address').associate(createdAddress)
      }

      if (currentUser.addressId && !address) {
        await AddressService.delete({ id: currentUser.addressId }, trx)
      }
      const updatedAddress = await AddressService.update({ address }, trx)
      const updatedUserRoles = await UserRoleService.update(
        { userId: currentUser.id, roles: userRoles },
        trx
      )

      if (input.userJobs) {
        result.userJobs = await UserJobService.updateUserJobs(input.userJobs, currentUser, trx)
      } else {
        await currentUser.load('usersJobs')
        const currentUserJobs = currentUser.usersJobs
        await UserJobService.deleteUserJobs(currentUserJobs, trx)
      }

      await currentUser.useTransaction(trx).merge(userPayload).save()

      await trx.commit()
      return result
    } catch (error) {
      await trx.rollback()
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

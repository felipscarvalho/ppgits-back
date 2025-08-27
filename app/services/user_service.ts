import User from '#models/user'
import db from '@adonisjs/lucid/services/db'
import { CreateUserValidator, UpdateUserValidator } from '#validators/user'
import { AddressService } from '#services/address_service'
import { UserRoleService } from '#services/user_role_service'
import { UserJobService } from '#services/user_job_service'

export class UserService {
  static async index({ page = 1, perPage = 20 }: { page: number; perPage: number }) {
    const users = await User.query()
      .preload('address')
      .preload('userRoles')
      .preload('userJobs')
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
  }: Partial<User> & { userRoles: number[]; userJobs: number[] }) {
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
        .related('userRoles')
        .createMany(formattedUserRoles, { client: trx })
      const createdJobs = await createdUser
        .related('userJobs')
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
        .preload('userRoles')
        .preload('userJobs')
        .where('id', id)
        .firstOrFail()

      return user
    } catch (error) {
      throw error
    }
  }

  static async searchBy({
    page = 1,
    perPage = 20,
    searchBy,
    value,
  }: {
    page: number
    perPage: number
    searchBy: string
    value: string
  }) {
    if (!value) {
      value = ''
    }
    const users = await User.query()
      .preload('address')
      .preload('userRoles')
      .preload('userJobs')
      .whereLike(searchBy, `${value}%`)
      .paginate(page, perPage)
    return users
  }

  static async update({
    id,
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
  }: Partial<User> & { userRoles: number[]; userJobs: number[] }) {
    const trx = await db.transaction()

    try {
      const userPayload = await UpdateUserValidator.validate({
        id,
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
      await currentUser.useTransaction(trx).merge(userPayload).save()

      // Address handling
      let updatedAddress = null
      if (!currentUser.addressId && address) {
        const createdAddress = await AddressService.create({ address }, trx)
        updatedAddress = createdAddress
        await currentUser.useTransaction(trx).related('address').associate(createdAddress)
      }

      if (currentUser.addressId && !address) {
        const deletedAddress = await AddressService.delete({ id: currentUser.addressId }, trx)
        await currentUser.useTransaction(trx).related('address').dissociate(deletedAddress)
      }

      if (currentUser.addressId && address) {
        const _updatedAddress = await AddressService.update(
          { address: { ...address, id: currentUser.addressId } },
          trx
        )
        updatedAddress = _updatedAddress
      }

      const updatedUserRoles = await UserRoleService.update(
        { userId: currentUser.id, roles: userRoles },
        trx
      )

      const updatedUserJobs = await UserJobService.update(
        { userId: currentUser.id, jobs: userJobs },
        trx
      )

      await trx.commit()

      return {
        ...currentUser.toJSON(),
        address: updatedAddress ? updatedAddress : {},
        userRoles: updatedUserRoles,
        userJobs: updatedUserJobs,
      }
    } catch (error) {
      await trx.rollback()

      throw error
    }
  }

  static async delete({ id }: { id: number }) {
    const trx = await db.transaction()

    try {
      const user = await User.query({ client: trx })
        .preload('address')
        .preload('userRoles')
        .preload('userJobs')
        .where('id', id)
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

import { UsefulFunctionService } from './useful_function_service.js'
import { CreateUserRoleValidator } from '#validators/user_role'
import User from '#models/user'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import UsersRole from '#models/users_role'

export class UserRoleService {
  static async CreateUserRole(userRoles: number[], user: User, trx: TransactionClientContract) {
    const submitedRoles: UsersRole[] = []
    try {
      if (UsefulFunctionService.findDuplicated(userRoles)) {
        throw new Error('Erro duplicated value for role')
      }
      const userRolesPayload = await CreateUserRoleValidator.validate(userRoles)

      for (const userRolePayload of userRolesPayload) {
        const userRolesR = new UsersRole()
        userRolesR.roleId = userRolePayload
        userRolesR.userId = user.id
        userRolesR.useTransaction(trx)
        await userRolesR.save()
        submitedRoles.push(userRolesR)
      }

      return submitedRoles
    } catch (error) {
      throw error
    }
  }

  static async deleteUserRoles(userRoles: UsersRole[], trx: TransactionClientContract) {
    try {
      for (const userRole of userRoles) {
        userRole.useTransaction(trx)
        userRole.delete()
      }
      return true
    } catch (error) {
      throw error
    }
  }

  static async updateUserRoles(
    inputUserRoles: number[],
    user: User,
    trx: TransactionClientContract
  ) {
    try {
      const userRolesPayload = await CreateUserRoleValidator.validate(inputUserRoles)

      const currentUserRolesDeleted = await UsersRole.onlyTrashed().where('userId', user.id)
      const currentUserRoles = await UsersRole.findManyBy('userId', user.id)

      const alreadyInside = []
      const alreadyInsideOBJ: UsersRole[] = []
      //Para os não deletados:
      for (const currentUserRole of currentUserRoles) {
        if (!userRolesPayload.includes(currentUserRole.roleId)) {
          //currentUserRole não está no recebido
          currentUserRole.useTransaction(trx)
          await currentUserRole.delete()
        } else {
          alreadyInside.push(currentUserRole.roleId)
          alreadyInsideOBJ.push(currentUserRole)
        }
      }

      for (const currentUserRoleDeleted of currentUserRolesDeleted) {
        if (userRolesPayload.includes(currentUserRoleDeleted.roleId)) {
          currentUserRoleDeleted.useTransaction(trx)
          await currentUserRoleDeleted.restore()
          alreadyInside.push(currentUserRoleDeleted.roleId)
          alreadyInsideOBJ.push(currentUserRoleDeleted)
        }
      }

      for (const userRolePayload of userRolesPayload) {
        if (!alreadyInside.includes(userRolePayload)) {
          const newUserRole = new UsersRole()
          newUserRole.roleId = userRolePayload
          newUserRole.userId = user.id
          newUserRole.useTransaction(trx)
          await newUserRole.save()
          alreadyInsideOBJ.push(newUserRole)
        }
      }

      return alreadyInsideOBJ
    } catch (error) {
      throw error
    }
  }
}

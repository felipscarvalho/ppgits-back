import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import UserRoles from '#models/user_roles'
import User from '#models/user'
import Role from '#models/role'
import { IndexUserRolesDto, UpdateUserRolesDto, DeleteUserRolesDto } from '#dtos/user_role_dto'

export class UserRoleService {
  static async index(payload: IndexUserRolesDto) {
    const user = await User.query().preload('userRoles').where('id', payload.userId).firstOrFail()
    const roles: Role[] = []

    for (const userRole of user.userRoles) {
      await userRole.load('role')
      roles.push(userRole.role)
    }

    return roles
  }

  static async update(payload: UpdateUserRolesDto, trx: TransactionClientContract) {
    try {
      const currentDeletedUserRoles = await UserRoles.onlyTrashed().where('userId', payload.userId)

      for (const userRole of currentDeletedUserRoles) {
        if (payload.roles.includes(userRole.roleId)) {
          await userRole.useTransaction(trx).restore()
        }
      }

      for (const userRoleId of payload.roles) {
        await UserRoles.firstOrCreate(
          { userId: payload.userId, roleId: userRoleId },
          { userId: payload.userId, roleId: userRoleId },
          { client: trx }
        )
      }

      const currentUserRoles = await UserRoles.findManyBy('userId', payload.userId)

      for (const userRole of currentUserRoles) {
        if (!payload.roles.includes(userRole.roleId)) {
          await userRole.useTransaction(trx).delete()
        }
      }

      const updatedUserRoles = await UserRoles.query({ client: trx }).where(
        'userId',
        payload.userId
      )

      return updatedUserRoles
    } catch (error) {
      throw error
    }
  }

  static async delete(payload: DeleteUserRolesDto, trx: TransactionClientContract) {
    try {
      for (const role of payload.roles) {
        role.useTransaction(trx).delete()
      }

      return
    } catch (error) {
      throw error
    }
  }
}

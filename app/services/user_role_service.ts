import { UpdateUserRoleValidator } from '#validators/user_role'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import UsersRole from '#models/users_role'

export class UserRoleService {
  static async update(
    { userId, roles }: { userId: number; roles: number[] },
    trx: TransactionClientContract
  ) {
    try {
      const userRolesPayload = await UpdateUserRoleValidator.validate(roles)

      const currentDeletedUserRoles = await UsersRole.onlyTrashed().where('userId', userId)

      for (const userRole of currentDeletedUserRoles) {
        await userRole.useTransaction(trx).restore()
      }

      const currentUserRoles = await UsersRole.findManyBy('userId', userId)

      for (const userRole of currentUserRoles) {
        if (!userRolesPayload.includes(userRole.roleId)) {
          await userRole.useTransaction(trx).delete()
        }
      }

      const updatedUserRoles = await UsersRole.findManyBy('userId', userId)

      console.log({ updatedUserRoles, currentUserRoles })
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
}

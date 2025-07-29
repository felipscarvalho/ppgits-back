import { UpdateUserRoleValidator } from '#validators/user_role'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import UserRoles from '#models/user_roles'
import User from '#models/user'
import Role from '#models/role'

export class UserRoleService {
  static async index({ userId }: { userId: number }) {
    const user = await User.query().preload('userRoles').where('id', userId).firstOrFail()
    const roles: Role[] = []

    for (const userRole of user.userRoles) {
      await userRole.load('role')
      roles.push(userRole.role)
    }

    return roles
  }

  static async update(
    { userId, roles }: { userId: number; roles: number[] },
    trx: TransactionClientContract
  ) {
    try {
      const userRolesPayload = await UpdateUserRoleValidator.validate(roles)

      const currentDeletedUserRoles = await UserRoles.onlyTrashed().where('userId', userId)

      for (const userRole of currentDeletedUserRoles) {
        if (userRolesPayload.includes(userRole.roleId)) {
          await userRole.useTransaction(trx).restore()
        }
      }

      for (const userRoleId of userRolesPayload) {
        await UserRoles.firstOrCreate(
          { userId, roleId: userRoleId },
          { userId, roleId: userRoleId },
          { client: trx }
        )
      }

      const currentUserRoles = await UserRoles.findManyBy('userId', userId)

      for (const userRole of currentUserRoles) {
        if (!userRolesPayload.includes(userRole.roleId)) {
          await userRole.useTransaction(trx).delete()
        }
      }

      const updatedUserRoles = await UserRoles.findManyBy('userId', userId, { client: trx })

      return updatedUserRoles
    } catch (error) {
      throw error
    }
  }

  static async delete({ roles }: { roles: UserRoles[] }, trx: TransactionClientContract) {
    try {
      for (const role of roles) {
        role.useTransaction(trx).delete()
      }

      return
    } catch (error) {
      throw error
    }
  }
}

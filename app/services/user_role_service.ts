import { UpdateUserRoleValidator } from '#validators/user_role'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import UsersRole from '#models/users_role'

export class UserRoleService {
  static async update(
    { userId, roles }: { userId: number; roles: UsersRole[] },
    trx: TransactionClientContract
  ) {
    try {
      const userRolesPayload = await UpdateUserRoleValidator.validate(roles)

      const currentDeletedUserRoles = await UsersRole.onlyTrashed().where('userId', userId)
      const currentUserRoles = await UsersRole.findManyBy('userId', userId)

      const alreadyInside = []
      const alreadyInsideOBJ: UsersRole[] = []
      //Para os não deletados:
      for (const currentUserRole of currentUserRoles) {
        if (!userRolesPayload.includes(currentUserRole.roleId)) {
          //currentUserRole não está no recebido
          await currentUserRole.useTransaction(trx).delete()
        }
        // else {
        //   alreadyInside.push(currentUserRole.roleId)
        //   alreadyInsideOBJ.push(currentUserRole)
        // }
      }

      for (const currentUserRoleDeleted of currentDeletedUserRoles) {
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
          newUserRole.userId = userId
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

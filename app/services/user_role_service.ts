import UsersRole from "#models/users_role"
import { UsefulFunctionService } from "./useful_function_service.js"
import { CreateUserRoleValidator } from "#validators/user_role"
import User from "#models/user"
import { TransactionClientContract } from "@adonisjs/lucid/types/database"

export class UserRoleService {
  static async CreateUserRole(userRoles:UsersRole[],user:User,trx:TransactionClientContract){
    const submitedRoles:UsersRole[] = []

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

  static async deleteUserRoles(userRoles:UsersRole[],trx:TransactionClientContract){
    try {
      for(const userRole of userRoles){
        userRole.useTransaction(trx)
        userRole.delete()
      }
      return true
    } catch (error) {
      throw error
    }
  }
}

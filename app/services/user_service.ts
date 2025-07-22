import User from "#models/user";
import Role from "#models/role";
import { userRelatives } from "./usefultype_service.js";

export class UserService {
  // Your code here
  async store(input:userRelatives){

  }

  static async getUserRoles(user:User){

    await user.load('usersRoles')
    const userRoles = user.usersRoles
    const roles:Role[] = []

      for(const userRole of userRoles){
        await userRole.load('role')
        roles.push(userRole.role)
      }

    return roles
  }
}

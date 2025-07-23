import User from "#models/user";
import Role from "#models/role";
import { initUserRelatives, userRelatives } from "./usefultype_service.js";
import { AddressService } from "./address_service.js";
import db from "@adonisjs/lucid/services/db";
import { CreateUserValidator } from "#validators/user";
import { DateTime } from "luxon";
import { UserRoleService } from "./user_role_service.js";
import { UserJobService } from "./user_job_service.js";

export class UserService {
  // Your code here
  static async createUser(input:userRelatives){
    const trx = await db.transaction()
    try {

      const result = initUserRelatives()

      if(input.address){
        result.address = await AddressService.createAddress(input.address,trx)
      }

      if (result.address) {
        input!.user!.addressId = result.address.id
      } else {
        input!.user!.addressId = null
      }

      const rawPayload = await CreateUserValidator.validate(input.user)
      const userPayload = {
        ...rawPayload,
        dob: DateTime.fromJSDate(rawPayload.dob), // agora é DateTime
      }
      const userR = new User()
      userR.fill(userPayload)
      userR.useTransaction(trx)
      await userR.save()
      result.user = userR

      if(input.userRoles){
        result.userRoles = await UserRoleService.CreateUserRole(input.userRoles,userR,trx)
      }

      if(input.userJobs){
        result.userJobs = await UserJobService.CreateUserJob(input.userJobs,userR,trx)
      }
      trx.commit()
      return result
    } catch (error) {
      trx.rollback()
      throw error
    }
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

import Address from '#models/address';
import User from '#models/user'
import UsersJob from '#models/users_job';
import UsersRole from '#models/users_role';
import {  CreateUserValidator } from '#validators/user'
import { CreateUserRoleValidator } from '#validators/user_role';
import { CreateAddressValidator } from '#validators/address';
import { CreateUserJobValidator } from '#validators/user_job';
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db';



function findDuplicated(arr: any[]){
  const counts: { [key: string]: number } = {};
  const duplicates: any[] = [];

  for (const elemento of arr) {
    const chave = JSON.stringify(elemento); // Use JSON.stringify para lidar com objetos
    counts[chave] = (counts[chave] || 0) + 1;
    if (counts[chave] === 2) {
      duplicates.push(elemento);
    }
  }
  if(duplicates.length > 0){
    return true
  }
  return false
}



/** literally only lists all users */
export default class UsersController {
  async index({ response, request }: HttpContext) {
    const users = await User.all();
    response.sendSuccess(users,request);
  }

  /** only stores a user */

  async store({ request, response }: HttpContext) {
    const trx = await db.transaction()

    try{
      const result:{address:Address|null,user:User|null,userRoles:UsersRole[]|null,userJobs:UsersJob[]|null}
        =
        {address:null,
          user:null,
          userRoles:[],
          userJobs:[]}
      const {address,user,userRoles,userJobs} =
        request.only(['address','user','userRoles','userJobs'])

      if(address){
        const addressPayload = await CreateAddressValidator.validate(address)
        const addressR = new Address()
        addressR.fill(addressPayload)
        addressR.useTransaction(trx)
        await addressR.save()
        result.address = addressR
      }

      if(user){

        if(result.address){
          user.addressId = result.address.id
        }else{
          user.addressId = null
        }
        const userPayload = await CreateUserValidator.validate(user)
        const userR = new User()
        userR.fill(userPayload)
        userR.useTransaction(trx)
        await userR.save()
        result.user = userR
        console.log(userR.id)
      }else{
        throw new Error('Not enougth data to create User')
      }

      if(userRoles){
        if(findDuplicated(userRoles)){
          throw new Error('Erro duplicated value for role')
        }

        const user_rolesPayload = await CreateUserRoleValidator.validate(userRoles)
        for(const user_rolePayload of user_rolesPayload){
        const user_rolesR = new UsersRole()
          user_rolesR.roleId = user_rolePayload
          user_rolesR.userId = result.user.id
          user_rolesR.useTransaction(trx)
          await user_rolesR.save()
          result.userRoles?.push(user_rolesR)
        }
      }

    if(userJobs){
        if(findDuplicated(userJobs)){
          throw new Error('Erro duplicated value for job')
        }

        const user_jobsPayload = await CreateUserJobValidator.validate(userJobs)
        for (const user_jobPayload of user_jobsPayload){
        const user_jobsR = new UsersJob()
          user_jobsR.userId = result.user.id
          user_jobsR.jobId = user_jobPayload
          user_jobsR.useTransaction(trx)
          await user_jobsR.save()
          result.userJobs?.push(user_jobsR)
        }
      }
      trx.commit()
      return response.sendSuccess(result,request,201)
    }catch(error){
      await trx.rollback()
      throw error
    }
  }


  async update({ request, response, params }: HttpContext) {

  }

}


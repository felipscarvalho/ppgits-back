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
      const result:{address:Address|null,user:User|null,user_roles:UsersRole[]|null,user_jobs:UsersJob[]|null} = {address:null,user:null,user_roles:[],user_jobs:[]}
      const {address,user,user_roles,user_jobs} =
        request.only(['address','user','user_roles','user_jobs'])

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
          user.address_id = result.address.id
        }else{
          user.address_id = null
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

      if(user_roles){
        if(findDuplicated(user_roles)){
          throw new Error('Erro duplicated value for role')
        }
        for (const user_role of user_roles){
          user_role.user_id = result.user.id
        }
        console.log(user_roles)
        const user_rolesPayload = await CreateUserRoleValidator.validate(user_roles)
        for(const user_rolePayload of user_rolesPayload){
        const user_rolesR = new UsersRole()
          user_rolesR.fill(user_rolePayload)
          user_rolesR.useTransaction(trx)
          await user_rolesR.save()
          result.user_roles?.push(user_rolesR)
        }
      }

    if(user_jobs){
        for(const user_job of user_jobs){
          user_job.user_id = result.user.id
        }
        if(findDuplicated(user_jobs)){
          throw new Error('Erro duplicated value for job')
        }
        const user_jobsPayload = await CreateUserJobValidator.validate(user_jobs)
        for (const user_jobPayload of user_jobsPayload){
        const user_jobsR = new UsersJob()
          user_jobsR.fill(user_jobPayload)
          user_jobsR.useTransaction(trx)
          await user_jobsR.save()
          result.user_jobs?.push(user_jobsR)
        }
      }
      trx.commit()
      return response.sendSuccess(result,request,201)
    }catch(error){
      trx.rollback()
      throw error
    }
  }

}


import Address from '#models/address';
import User from '#models/user'
import UsersJob from '#models/users_job';
import UsersRole from '#models/users_role';
import { CreateAddressValidator, CreateUserJobValidator, CreateUserRoleValidator, CreateUserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

//TODO Fazer também para users_job, users_roles,


/** literally only lists all users */
export default class UsersController {
  async index({ response, request }: HttpContext) {
    const users = await User.all();
    response.sendSuccess(users,request);
  }

  /** only stores a user */


  async store({ request, response }: HttpContext) {
    let user = new User()
    let address = new Address();
    let user_role: Array<UsersRole> = []
    let user_job : Array<UsersJob> = []
    try{

      const data = request.only(['address','user','user_role','user_job'])
      if(data.address){
        let addressPayload = await CreateAddressValidator.validate(data.address)
        address = await Address.create(addressPayload)
        if(!address){
          return response.sendFail({message:'Not able to create User, error trying to create address'},request);
        }
      }

      const userPayload = await CreateUserValidator.validate(data.user);
      userPayload.address_id = address.id;
      user = await User.create(userPayload)
      if(!user){
        if(address){
          await address.delete()
        }
        return response.sendFail({message:'Not able to create User'},request)
      }

      if(data.user_role){
        const userRolesPayload = await CreateUserRoleValidator.validate(data.user_role)
         //TODO arrumar isso aqui
        for (const userRolePayload of userRolesPayload){
          if(!userRolePayload.user_id){
            userRolePayload.user_id = user.id
          }
        }

        user_role = await UsersRole.createMany(userRolesPayload)
        if(!user_role){
          if(address){
            await address.delete()
          }
          if(user){
            await user.delete()
          }
          return response.sendFail({message:'Error trying to create User, errror in set a role for the User'},request)
        }
      }

      if(data.user_job){
        const userJobsPayload = await CreateUserJobValidator.validate(data.user_job)
         //TODO arrumar isso aqui
        for(const userJobPayload of userJobsPayload){
          if(!userJobPayload.user_id){
            userJobPayload.user_id = user.id
          }
        }
        user_job = await UsersJob.createMany(userJobsPayload)
        if(!user_job){
          if(address){
            await address.delete()
          }
          if(user){
            await user.delete()
          }
          if(user_role){
            for(const user_role_obj of user_role){
              await user_role_obj.delete()
            }
          }
          return response.sendFail({message:'Error trying to create User, error in set a job for the User'},request)
        }
      }

      return response.sendSuccess({address,user,user_role,user_job},request,201)

    }catch(error){
      if(address){
        await address.delete()
      }
      if(user){
        await user.delete()
      }
      if(user_role){
        for(const user_role_obj of user_role){
          await user_role_obj.delete()
        }
      }
      if(user_job){
        for(const user_job_obj of user_job){
          await user_job_obj.delete()
        }
      }
      throw error
    }

  }
}

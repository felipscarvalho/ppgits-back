import Address from '#models/address';
import User from '#models/user'
import { CreateAddressValidator, CreateUserValidator } from '#validators/user'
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
    try{
      const data = request.only(['address','user'])
      let address = new Address();
      if(data.address){
        let addressPayload = await CreateAddressValidator.validate(data.address)
        address = await Address.create(addressPayload)
        if(!address){
          response.sendFail({message:'Not able to create User, error trying to create address'},request);
        }
      }

      if(data.user){

        let userPayload = await CreateUserValidator.validate(data.user);
        userPayload.address_id = address.id;
        const user = await User.create(userPayload)

        if (user){
          const accessToken = await User.accessTokens.create(user)
          response.sendSuccess({accessToken,user,address},request)
        }else{
          response.sendFail({message:'not able to create this user',},request);
          }
      }else{
        response.sendFail({message:'no data recived to create a user'},request,400);
      }

    }catch(error){
      throw error
    }

  }
}

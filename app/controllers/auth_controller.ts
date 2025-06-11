import User from '#models/user'
import { loginValidator } from '#validators/auth'
import { UserValidator } from '#validators/user'
import { AccessTokensGuard } from '@adonisjs/auth/access_tokens'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async resister({request, response}:HttpContext){
    try{

    const data = await request.
        validateUsing(UserValidator)
    const user = await User.create(data)
    if (user){
      const accessToken = await User.accessTokens.create(user)
      response.sendSuccess({accessToken,user},request)
      }else{
        response.sendFail({message:'not able to create this user',},request);
      }
    }catch(error){
      throw error
    }
  }

  async login({request,response}:HttpContext){
    try{
      const {email,password} = await request.validateUsing(loginValidator)
      const user = await User.verifyCredentials(email,password)
      const accessToken = await User.accessTokens.create(user)
      if(user){
        return response.sendSuccess({accessToken,user},request);
      }else{
        return response.sendFail({message:'login Error'},request);
      }
    }catch(error){
      throw error
    }

  }

  async logout({auth,response,request}:HttpContext){
     try {
      await auth.use('api').invalidateToken()
      return response.sendSuccess('token invalidated', request);
    } catch (error) {
      throw error;
    }

  }

  async me({auth , response, request}:HttpContext){
    await auth.check()
    response.sendSuccess(auth.user,request,201)

  }
}

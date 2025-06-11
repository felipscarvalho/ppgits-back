import User from '#models/user'
import { loginValidator } from '#validators/auth'
import { UserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import { request } from 'http'

export default class AuthController {
  async resister({request, response}:HttpContext){
    const data = await request.validateUsing(UserValidator)
    const user = await User.create(data)
    const accessToken = User.accessTokens.create(user)
    console.log(accessToken) //Apenas para ver o que é isso
    return accessToken;
  }

  async login({request}:HttpContext){
    const {email,password} = await request.validateUsing(loginValidator)
    const user = await User.verifyCredentials(email,password)

    const accessToken = User.accessTokens.create(user)
    console.log(accessToken) //Apenas para ver o que é isso
    return accessToken;
  }

  async logout({auth}:HttpContext){
    const user = auth.user!
    //testar invalidate
    await User.accessTokens.delete(user, user.currentAccessToken.identifier)
    return { message: 'success'}
  }

  async me({auth , response, request}:HttpContext){
    await auth.check()
    response.sendSuccess(auth.user,request,201)

  }
}

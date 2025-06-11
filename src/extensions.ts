import { Response } from '@adonisjs/core/http'
import { HttpContext } from '@adonisjs/core/http'

//Macro used to add the sendSuccess method into the class response
Response.macro('sendSuccess', function (this:Response, data:any,request:Request,status = 200){
  return this.status(status).send({
      status,
      timeStamp: new Date().toISOString(),
      success: true,
      request_id: request.id(), //Diz que está errado mas tá certo
      result:data
    })
})

Response.macro('sendFail', function (this:Response, data:any,request:Request,status = 500){
  return this.status(status).send({
      status,
      timeStamp: new Date().toISOString(),
      success: false,
      request_id: request.id(), //Diz que está errado mas tá certo
      result:data
    })
})

declare module '@adonisjs/core/http' {
  interface Response {
    sendSuccess(data: any,request:Request, status?: number,
      ): any,
    sendFail(data: any,request:Request, status?: number,
      ): any
  }
}

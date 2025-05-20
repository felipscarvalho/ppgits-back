import { Response } from '@adonisjs/core/http'

//Macro used to add the sendSuccess method into the class response
Response.macro('sendSuccess', function (this:Response, data:any,request_id:string = "",status = 200){

  return this.status(status).send({
      status,
      timeStamp: new Date().toISOString(),
      success: true,
      request_id: request_id,
      result:data
    })
})

declare module '@adonisjs/core/http' {
  interface Response {
    sendSuccess(data: any,request_id?: string, status?: number,
      ): any
  }
}

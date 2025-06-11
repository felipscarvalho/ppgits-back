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

// Response.macro('sendFail', function (this:Response, data:any,request:Request,status = 500){
//   return this.status(status).send({
//       status,
//       timeStamp: new Date().toISOString(),
//       success: false,
//       request_id: request.id(), //Diz que está errado mas tá certo
//       error:{
//
//       }
//     })
// })

Response.macro('sendFail', function (this: Response, data: any, request: Request, status = 500) {
  const timestamp = new Date().toISOString();
  const requestId = request.id();

  // Helper to create the error response body
  const createErrorResponse = (
    status: number, // Status HTTP
    type: string,
    message: string,
    validationErrors: any[] = []
  ) => {
    return {
      status,
      timestamp,
      success: false,
      request_id: requestId,
      error: {
        type,
        code: status.toString(),
        message,
        ...(validationErrors.length > 0 && { validation_errors: validationErrors }),
      },
    };
  };

  // Criação do corpo da resposta de erro
  const errorResponse = createErrorResponse(
    status,
    data.code || 'INTERNAL_SERVER_ERROR',
    data.message || 'Unexpected internal error.',
    data.validationErrors || []
  );

  // Envia a resposta com status e corpo adequado
  return this.status(status).send(errorResponse);
});

declare module '@adonisjs/core/http' {
  interface Response {
    sendSuccess(data: any,request:Request, status?: number,
      ): any,
    sendFail(data: any,request:Request, status?: number,
      ): any
  }
}

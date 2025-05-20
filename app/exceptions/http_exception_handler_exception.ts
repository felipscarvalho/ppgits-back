

import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'

export default class TestException extends ExceptionHandler{
  protected debug = !app.inProduction

  async handle(error: any, ctx: HttpContext) {
    const { response, request } = ctx
    const requestId = request.id()
    const timestamp = new Date().toISOString()

    // Helper para criar o corpo da resposta
    const createErrorResponse = (
      status: number,
      type: string,
      message: string,
      validationErrors: any[] = []
    ) => {
      return {
        status,
        timestampz: timestamp,
        success: false,
        request_id: requestId,
        error: {
          type,
          code: status.toString(),
          message,
          ...(validationErrors.length > 0 && { validation_errors: validationErrors }),
        },
      }
    }

    switch (error.code) {
      case 'E_ROW_NOT_FOUND':
        return response.status(404).send(
          createErrorResponse(404, error.code, 'Registro não encontrado.')
        )

      case 'E_VALIDATION_ERROR': {
        const validationErrors =
          error.messages?.map((err: any) => ({
            field: err.field,
            message: err.message,
            rule: err.rule,
          })) || []

        return response.status(422).send(
          createErrorResponse(422, error.code, 'Erro de validação nos dados enviados.', validationErrors)
        )
      }

      case 'E_UNAUTHORIZED_ACCESS':
        return response.status(401).send(
          createErrorResponse(401, error.code, 'Acesso não autorizado. Verifique suas credenciais.')
        )

      case 'E_AUTHORIZATION_FAILURE':
        return response.status(403).send(
          createErrorResponse(403, error.code, 'Você não tem permissão para acessar este recurso.')
        )

      // Pode adicionar outros casos aqui conforme desejar

      default:
        return response.status(error.status || 500).send(
          createErrorResponse(
            error.status || 500,
            error.code || 'INTERNAL_SERVER_ERROR',
            error.message || 'Erro interno inesperado.'
          )
        )
    }
  }

  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }}



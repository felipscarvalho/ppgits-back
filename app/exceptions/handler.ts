import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * The method is used for handling errors and returning
   * response to the client.
   */
  async handle(error: any, ctx: HttpContext) {
    const { response, request } = ctx
    const requestId = request.id()
    const timestamp = new Date().toISOString()

    // Helper to create the error response body
    const createErrorResponse = (
      status: number, //status http
      type: string, //
      message: string,
      validationErrors: any[] = []
    ) => {
      return {
        status,
        timestamp: timestamp,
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
          createErrorResponse(404, error.code, 'Record not found.')
        )

      case 'E_VALIDATION_ERROR': {
        const validationErrors =
          error.messages?.map((err: any) => ({
            field: err.field,
            message: err.message,
            rule: err.rule,
          })) || []

        return response.status(422).send(
          createErrorResponse(422, error.code, 'Validation error in the submitted data.', validationErrors)
        )
      }

      case 'E_UNAUTHORIZED_ACCESS':
        return response.status(401).send(
          createErrorResponse(401, error.code, 'Unauthorized access. Please check your credentials.')
        )

      case 'E_AUTHORIZATION_FAILURE':
        return response.status(403).send(
          createErrorResponse(403, error.code, 'You do not have permission to access this resource.')
        )

      // You can add other cases here as needed

      default:
        return response.status(error.status || 500).send(
          createErrorResponse(
            error.status || 500,
            error.code || 'INTERNAL_SERVER_ERROR',
            error.message || 'Unexpected internal error.'
          )
        )
    }

  }

  /**
   * The method is used to report errors to the logging service or
   * third party error monitoring services.
   *
   * @note Do not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}

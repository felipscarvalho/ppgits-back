//TODO trocar status por code e vise versa e trocar para sucesso também
import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'


/**
 * Handler global de exceções HTTP da aplicação.
 *
 * Personaliza as respostas de erro com base no tipo da exceção,
 * garantindo feedbacks claros, seguros e rastreáveis.
 */
export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * Mostra detalhes do erro apenas fora de produção.
   */
  protected debug = !app.inProduction

  /**
   * Trata e responde erros HTTP personalizados.
   */
  async handle(error: any, ctx: HttpContext) {
    const { response, request } = ctx
    const requestId = request.id()

    const basePayload = {
      code: error.code || 'INTERNAL_SERVER_ERROR',
      message: 'Ocorreu um erro inesperado.',
      requestId,
      timestamp: new Date().toISOString(),
    }

    // ================================
    // Tratamento por tipo de erro
    // ================================

    switch (error.code) {
      case 'E_ROW_NOT_FOUND':
        return response.status(404).send({
          ...basePayload,
          status: 404,
          message: 'Registro não encontrado.',
        })

      case 'E_VALIDATION_ERROR': {
        console.log(error)
        const errors =
          error.messages?.map((err: any) => ({
            campo: err.field,
            mensagem: err.message,
            regra: err.rule,
          })) || []

        return response.status(422).send({
          ...basePayload,
          status: 422,
          message: 'Erro de validação nos dados enviados.',
          validation_errors: errors,
        })
      }

      case 'E_UNAUTHORIZED_ACCESS':
        return response.status(401).send({
          ...basePayload,
          status: 401,
          message: 'Acesso não autorizado. Verifique suas credenciais.',
        })

      case 'E_AUTHORIZATION_FAILURE':
        return response.status(403).send({
          ...basePayload,
          status: 403,
          message: 'Você não tem permissão para acessar este recurso.',
        })

      case 'E_ROUTE_NOT_FOUND':
        return response.status(404).send({
          ...basePayload,
          status: 404,
          message: 'Rota não encontrada. Verifique a URL.',
        })

      case 'E_INVALID_AUTH_UID':
        return response.status(400).send({
          ...basePayload,
          status: 400,
          message: 'Identificador de usuário inválido.',
        })

      case 'E_INVALID_AUTH_PASSWORD':
        return response.status(400).send({
          ...basePayload,
          status: 400,
          message: 'Senha incorreta.',
        })

      case 'E_MODEL_NOT_LOADED':
        return response.status(500).send({
          ...basePayload,
          status: 500,
          message: 'Relacionamento não foi carregado corretamente. Use .load ou .preload.',
        })

      case 'E_IO_ERROR':
        return response.status(500).send({
          ...basePayload,
          status: 500,
          message: 'Erro de leitura/escrita em arquivos internos.',
        })

      case 'E_BAD_REQUEST':
        return response.status(400).send({
          ...basePayload,
          status: 400,
          message: 'Requisição malformada ou parâmetros inválidos.',
        })

      case 'E_RUNTIME_EXCEPTION':
        return response.status(500).send({
          ...basePayload,
          status: 500,
          message: 'Erro interno de execução.',
        })

      case 'E_HTTP_EXCEPTION':
        return response.status(error.status || 500).send({
          ...basePayload,
          status: error.status || 500,
          message: error.message || 'Erro HTTP',
        })

      case '23505':
        return response.status(409).send({
          ...basePayload,
          status: 409,
          message:
            'Já existe um registro com esse valor. Verifique se está duplicando informações.',
        })

      case '23503': {
        const isDeleteViolation = error.message?.includes('viola restrição de chave estrangeira')

        return response.status(400).send({
          ...basePayload,
          status: 400,
          message: isDeleteViolation
            ? 'Não é possível excluir o registro pois ele está sendo referenciado em outra tabela.'
            : 'Relacionamento inválido: o recurso referenciado não existe no banco de dados.',
        })
      }

      case '22001':
        return response.status(400).send({
          ...basePayload,
          status: 400,
          message:
            'Um ou mais campos ultrapassam o limite de caracteres permitido. Verifique o tamanho dos dados enviados.',
        })

      case '42P01':
        return response.status(500).send({
          ...basePayload,
          status: 500,
          message:
            'Erro interno: tabela ou relação inexistente no banco de dados. Verifique se todas as migrations foram executadas corretamente.',
        })

      case '23502': // Violação de NOT NULL
        return response.status(400).send({
          ...basePayload,
          status: 400,
          message:
            'Campo obrigatório não informado. Verifique os campos que devem ser preenchidos antes de enviar.',
        })

      case 'INTERNAL_SERVER_ERROR':
        if (
          error.message?.includes('Cannot define') &&
          error.message?.includes('since it is not defined as a model property')
        ) {
          return response.status(500).send({
            ...basePayload,
            status: 500,
            message:
              'Erro interno: um campo informado não está definido no modelo. Verifique se todos os campos usados estão anotados com @column().',
          })
        }
        break

      default:
        // Qualquer outro erro não tratado acima
        return response.status(error.status || 500).send({
          ...basePayload,
          status: error.status || 500,
          message: error.message || 'Erro interno inesperado.',
          ...(this.debug && { stack: error.stack }), // mostra o stack só em dev
        })
    }
  }

  /**
   * Reporta exceções para sistemas externos (ex: Sentry).
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}

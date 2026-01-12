import { FormService } from '#services/form_service'
import { MultipartFile } from '@adonisjs/core/bodyparser'
import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import { error } from 'console'

export default class FormsController {
  async index({ request, response }: HttpContext) {
    try {
      const result = await FormService.index()

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await FormService.findById({ id })

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async getImage({ response, params }: HttpContext) {
    try {
      const { name } = params
      const filePath = app.makePath('storage/uploads', name)

      return response.download(filePath)
    } catch (error) {
      throw error
    }
  }

  async store({ response, auth, request }: HttpContext) {
    try {
      const { title, moduleId, questions } = request.only(['title', 'moduleId', 'questions'])

      const form = await FormService.create({ title, moduleId, questions, userId: auth.user?.id! })

      response.sendSuccess(form, request)
    } catch (err) {
      throw error
    }
  }

  async getAnswers({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await FormService.answers({ id })

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async getAnswerById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await FormService.findAnswerById({ id })

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async answer({ response, auth, request }: HttpContext) {
    try {
      const { formId, answers: rawAnswers } = request.only(['formId', 'answers'])
      const files = request.files('files')

      // Treat files - Associate files with questions
      const answers = JSON.parse(rawAnswers)
      let fileObject: { [key: number]: MultipartFile } = {}

      for (const file of files) {
        for (const answer of answers) {
          if (Object.values(fileObject).includes(file)) break
          if (Object.keys(fileObject).includes(answer.questionId.toString())) continue

          if (answer.type === 'file') {
            fileObject[answer.questionId] = file
          }
        }
      }

      const result = await FormService.answer({
        formId,
        answers: answers,
        userId: auth.user?.id!,
        files: fileObject,
      })

      response.sendSuccess(result, request)
    } catch (err) {
      throw error
    }
  }
}

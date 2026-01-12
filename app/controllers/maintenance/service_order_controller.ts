import ServiceOrder from '#models/maintenance/service_order'
import type { HttpContext } from '@adonisjs/core/http'
import { error } from 'console'

export default class ServiceOrdersController {
  async index({ request, response }: HttpContext) {
    try {
      const result = await ServiceOrder.query()
        .preload('form')
        .preload('author')
        .preload('responsible')

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await ServiceOrder.findBy({ id })

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async store({ response, request }: HttpContext) {
    try {
      const { title, formId, authorId, responsibleId, dueDate } = request.only([
        'title',
        'formId',
        'authorId',
        'responsibleId',
        'dueDate',
      ])

      const form = await ServiceOrder.create({
        title,
        formId,
        authorId,
        responsibleId,
        dueDate,
      })

      const resultForm = await ServiceOrder.findBy({ id: form.id })

      response.sendSuccess(resultForm, request)
    } catch (err) {
      throw error
    }
  }

  async update({ response, request, params }: HttpContext) {
    try {
      const { id } = params
      const { title, formId, authorId, responsibleId, dueDate, status } = request.only([
        'title',
        'formId',
        'authorId',
        'responsibleId',
        'dueDate',
        'status',
      ])

      const serviceOrder = await ServiceOrder.findOrFail(id)

      serviceOrder.merge({
        title,
        formId,
        authorId,
        responsibleId,
        dueDate,
        status,
      })

      await serviceOrder.save()

      response.sendSuccess(serviceOrder, request)
    } catch (err) {
      throw err
    }
  }
}

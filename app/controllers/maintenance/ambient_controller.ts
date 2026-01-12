import Ambients from '#models/maintenance/ambients'
import type { HttpContext } from '@adonisjs/core/http'

export default class AmbientsController {
  async index({ request, response }: HttpContext) {
    try {
      const result = await Ambients.query().orderBy('id')

      response.sendSuccess(result, request, 200)
    } catch (err) {
      throw err
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await Ambients.findOrFail(id)

      response.sendSuccess(result, request, 200)
    } catch (err) {
      throw err
    }
  }

  async store({ response, request }: HttpContext) {
    try {
      const { name, climatizedArea, thermalPower } = request.only([
        'name',
        'climatizedArea',
        'thermalPower',
      ])

      const ambient = await Ambients.create({
        name,
        climatizedArea,
        thermalPower,
      })

      const result = await Ambients.findOrFail(ambient.id)

      response.sendSuccess(result, request, 201)
    } catch (err) {
      throw err
    }
  }

  async update({ response, request, params }: HttpContext) {
    try {
      const { id } = params
      const { name, climatizedArea, thermalPower } = request.only([
        'name',
        'climatizedArea',
        'thermalPower',
      ])

      const ambient = await Ambients.findOrFail(id)

      ambient.merge({
        name,
        climatizedArea,
        thermalPower,
      })

      await ambient.save()

      response.sendSuccess(ambient, request)
    } catch (err) {
      throw err
    }
  }
}

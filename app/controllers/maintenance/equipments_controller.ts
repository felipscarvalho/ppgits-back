import Equipments from '#models/maintenance/equipments'
import type { HttpContext } from '@adonisjs/core/http'

export default class EquipmentsController {
  async index({ request, response }: HttpContext) {
    try {
      const result = await Equipments.query().orderBy('id')

      response.sendSuccess(result, request, 200)
    } catch (err) {
      throw err
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await Equipments.findOrFail(id)

      response.sendSuccess(result, request, 200)
    } catch (err) {
      throw err
    }
  }

  async store({ response, request }: HttpContext) {
    try {
      const { name, identifier, ambientId } = request.only(['name', 'identifier', 'ambientId'])

      const equipment = await Equipments.create({
        name,
        identifier,
        ambientId,
      })

      const result = await Equipments.findOrFail(equipment.id)

      response.sendSuccess(result, request, 201)
    } catch (err) {
      throw err
    }
  }

  async update({ response, request, params }: HttpContext) {
    try {
      const { id } = params
      const { name, identifier, ambientId } = request.only(['name', 'identifier', 'ambientId'])

      const equipment = await Equipments.findOrFail(id)

      equipment.merge({
        name,
        identifier,
        ambientId,
      })

      await equipment.save()

      response.sendSuccess(equipment, request)
    } catch (err) {
      throw err
    }
  }
}

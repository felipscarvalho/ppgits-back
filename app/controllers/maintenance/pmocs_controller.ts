import Pmocs from '#models/maintenance/pmocs'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class PmocsController {
  async index({ request, response }: HttpContext) {
    try {
      const result = await Pmocs.query()
        .preload('form')
        .preload('equipment')
        .preload('responsible')
        .preload('serviceOrders')

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const { id } = params

      const result = await Pmocs.query()
        .where('id', id)
        .preload('form')
        .preload('equipment')
        .preload('responsible')
        .preload('serviceOrders')
        .firstOrFail()

      response.sendSuccess(result, request, 200)
    } catch (error) {
      throw error
    }
  }

  async store({ response, request, auth }: HttpContext) {
    try {
      const { name, interval, formId, equipmentId, responsibleId, startsAt, expiresAt } =
        request.only([
          'name',
          'interval',
          'formId',
          'equipmentId',
          'responsibleId',
          'startsAt',
          'expiresAt',
        ])

      const user = auth.user!

      const pmoc = await Pmocs.create({
        name,
        interval,
        formId,
        equipmentId,
        responsibleId,
        startsAt,
        expiresAt,
      })

      // create service orders from startsAt to expiresAt using interval (days)
      if (startsAt && expiresAt && interval) {
        const step = Number(interval)
        const startDate = new Date(startsAt)
        const endDate = new Date(expiresAt)

        const dates: Date[] = []
        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + step)) {
          dates.push(new Date(d))
        }

        if (dates.length) {
          // createMany will create one serviceOrder per date. Adjust the field name
          // below if your serviceOrders model uses a different attribute for the scheduled date.
          await pmoc.related('serviceOrders').createMany(
            dates.map((date) => ({
              authorId: user.id,
              formId: formId,
              pmocId: pmoc.id,
              responsibleId: responsibleId,
              title: pmoc.name,
              dueDate: DateTime.fromJSDate(date),
            }))
          )
        }
      }

      const result = await Pmocs.query()
        .where('id', pmoc.id)
        .preload('form')
        .preload('equipment')
        .preload('responsible')
        .preload('serviceOrders')
        .firstOrFail()

      response.sendSuccess(result, request)
    } catch (err) {
      throw err
    }
  }

  async update({ response, request, params }: HttpContext) {
    try {
      const { id } = params
      const { name, interval, formId, equipmentId, responsibleId, startsAt, expiresAt } =
        request.only([
          'name',
          'interval',
          'formId',
          'equipmentId',
          'responsibleId',
          'startsAt',
          'expiresAt',
        ])

      const pmoc = await Pmocs.findOrFail(id)

      pmoc.merge({
        name,
        interval,
        formId,
        equipmentId,
        responsibleId,
        startsAt,
        expiresAt,
      })

      await pmoc.save()

      const result = await Pmocs.query()
        .where('id', pmoc.id)
        .preload('form')
        .preload('equipment')
        .preload('responsible')
        .preload('serviceOrders')
        .firstOrFail()

      response.sendSuccess(result, request)
    } catch (err) {
      throw err
    }
  }
}

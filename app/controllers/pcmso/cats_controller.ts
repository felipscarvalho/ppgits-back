import Pcmso from '#models/pcmso/pcmso'
import { CatService } from '#services/pcmso/cat_service'
import { UserService } from '#services/user_service'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class CatsController {
  async store({ request, response }: HttpContext) {
    const {
      pcmsoId,
      cidsId,
      accidentTime,
      accidentType,
      accidentDescription,
      accidentCauseDescription,
      accidentSite,
      workArea,
      retired,
      status,
      userId,
      userEmitter,
    }: {
      pcmsoId: number | undefined
      cidsId: number[]
      accidentTime: DateTime | undefined
      accidentType: string[] | undefined
      accidentDescription: string | undefined
      accidentCauseDescription: string | undefined
      accidentSite: string | undefined
      workArea: string | undefined
      retired: boolean | undefined
      status: boolean | undefined
      userId: number
      userEmitter: number
    } = request.only([
      'pcmsoId',
      'cidsId',
      'accidentTime',
      'accidentType',
      'accidentDescription',
      'accidentCauseDescription',
      'accidentSite',
      'workArea',
      'retired',
      'status',
      'userId',
      'userEmitter',
    ])

    const cat = await CatService.create({
      pcmsoId,
      cidsId,
      accidentTime,
      accidentType,
      accidentDescription,
      accidentCauseDescription,
      accidentSite,
      workArea,
      retired,
      status,
      userId,
      userEmitter,
    })
    return response.sendSuccess(cat, request, 201)
  }

  async index({ request, response }: HttpContext) {
    try {
      const { page, perPage } = request.only(['page', 'perPage'])

      const cats = await CatService.index({ page, perPage })

      return response.sendSuccess(cats, request, 200)
    } catch (error) {
      throw error
    }
  }
}

import { CatService } from '#services/pcmso/cat_service'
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
}

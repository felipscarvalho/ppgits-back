import Pcmso from '#models/pcmso/pcmso'
import User from '#models/user'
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

  async getById({ request, response, params }: HttpContext) {
    try {
      const id = await params.id

      const user = await User.findOrFail(id)

      await user.load('pcmso')

      await user.pcmso.load('cats')

      const cats = user.pcmso.cats

      for (const cat of cats) {
        await cat.load('userEmitter')
      }

      return response.sendSuccess(user, request, 200)
    } catch (error) {
      throw error
    }
  }
}

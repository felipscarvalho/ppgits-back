import Cid from '#models/pcmso/cid'
import type { HttpContext } from '@adonisjs/core/http'

export default class CidsController {
  async index({ request, response }: HttpContext) {
    try {
      const cids = await Cid.all()
      return response.sendSuccess(cids, request, 200)
    } catch (error) {
      throw error
    }
  }
}

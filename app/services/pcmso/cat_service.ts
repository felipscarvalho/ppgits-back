import Cat from '#models/pcmso/cat'
import db from '@adonisjs/lucid/services/db'
import { PcmsoService } from './pcmso_service.js'
import { createCatValidator } from '#validators/pcmso/cat'
import CatCid from '#models/pcmso/cat_cid'
import { CatCidService } from './cat_cid_service.js'

export class CatService {
  // Your code here
  static async create({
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
  }: Partial<Cat> & { cidsId: number[]; userId: number; userEmitter: number }) {
    const trx = await db.transaction()
    try {
      const payload = await createCatValidator.validate({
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

      if (!payload.pcmsoId) {
        const newPcmso = await PcmsoService.create(userId, trx)
        payload.pcmsoId = newPcmso.id
      }

      const cat = await Cat.create(
        {
          pcmsoId: payload.pcmsoId,
          status: payload.status,
          retired: payload.retired,
          workArea: payload.workArea,
          accidentSite: payload.accidentSite,
          accidentTime: payload.accidentTime,
          accidentType: payload.accidentType,
          accidentDescription: payload.accidentDescription,
          accidentCauseDescription: payload.accidentCauseDescription,
          userId: payload.userEmitter,
        },
        { client: trx }
      )

      console.log(cat.id)

      const catCids: CatCid[] = []
      for (const cidId of cidsId) {
        const catCid = await CatCidService.create(cidId, cat.id, trx)
        catCids.push(catCid)
      }

      await trx.commit()
      return cat
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }

  static async index({ page = 1, perPage = 20 }) {
    const cats = await Cat.query().preload('pcmso').preload('userEmitter').paginate(page, perPage)
    for (const cat of cats) {
      await cat.pcmso.load('user')
    }
    return cats
  }

  static async
}

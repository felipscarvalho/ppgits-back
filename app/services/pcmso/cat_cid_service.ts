import CatCid from '#models/pcmso/cat_cid'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'

export class CatCidService {
  // Your code here
  static async create(cidId: number, catId: number, trx: TransactionClientContract) {
    const catCid = await CatCid.create({ cidId: cidId, catId: catId }, { client: trx })
    return catCid
  }
}

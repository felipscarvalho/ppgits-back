import Pcmso from '#models/pcmso/pcmso'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
export class PcmsoService {
  // Your code here
  static async create(userId: number, trx: TransactionClientContract) {
    try {
      const pcmso = await Pcmso.create({ userId: userId }, { client: trx })
      return pcmso
    } catch (error) {
      throw error
    }
  }
}

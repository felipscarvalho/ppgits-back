import Address from '#models/address'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import { CreateAddressDto, UpdateAddressDto, DeleteAddressDto } from '#dtos/address_dto'

export class AddressService {
  static async create(payload: CreateAddressDto, trx?: TransactionClientContract) {
    try {
      const createdAddress = await Address.create(payload, { client: trx })

      return createdAddress
    } catch (error) {
      throw error
    }
  }

  static async update(payload: UpdateAddressDto, trx: TransactionClientContract) {
    try {
      const updatedAddress = await Address.findOrFail(payload.id, { client: trx })
      await updatedAddress.useTransaction(trx).merge(payload).save()

      return updatedAddress
    } catch (error) {
      throw error
    }
  }

  static async delete(payload: DeleteAddressDto, trx: TransactionClientContract) {
    try {
      const address = await Address.findOrFail(payload.id, { client: trx })
      await address.useTransaction(trx).delete()

      return address
    } catch (error) {
      throw error
    }
  }
}

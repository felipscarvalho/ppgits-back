import Address from '#models/address'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import { CreateAddressValidator, UpdateAddressValidator } from '#validators/address'

export class AddressService {
  static async create(
    { address }: { address: Omit<Address, 'id'> },
    trx?: TransactionClientContract
  ) {
    try {
      const addressPayload = await CreateAddressValidator.validate(address)
      const createdAddress = await Address.create(addressPayload, { client: trx })

      return createdAddress
    } catch (error) {
      throw error
    }
  }

  static async update({ address }: { address: Address }, trx: TransactionClientContract) {
    try {
      const addressPayload = await UpdateAddressValidator.validate(address)

      const updatedAddress = await Address.findOrFail(addressPayload.id, { client: trx })
      await updatedAddress.useTransaction(trx).merge(addressPayload).save()

      return updatedAddress
    } catch (error) {
      throw error
    }
  }

  static async delete({ id }: { id: number }, trx: TransactionClientContract) {
    try {
      const address = await Address.findOrFail(id, { client: trx })
      await address.useTransaction(trx).delete()

      return address
    } catch (error) {
      throw error
    }
  }
}

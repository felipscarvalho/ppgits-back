import Address from '#models/address'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import { CreateAddressValidator } from '#validators/address'

export class AddressService {
  static async createAddress(address: Address, trx: TransactionClientContract) {
    try {
      const addressPayload = await CreateAddressValidator.validate(address)
      const addressR = new Address()
      addressR.fill(addressPayload)
      addressR.useTransaction(trx)
      await addressR.save()
      return addressR
    } catch (error) {
      throw error
    }
  }

  static async deleteAddress(id: number, trx: TransactionClientContract) {
    try {
      const address = await Address.find(id)
      address?.useTransaction(trx)
      address?.delete()
      return true
    } catch (error) {
      throw error
    }
  }

  static async updateAddress(address: Address, trx: TransactionClientContract) {
    try {
      const addressPayload = await CreateAddressValidator.validate(address)
      const currentAddress = await Address.findOrFail(address.id)
      currentAddress.merge(addressPayload)
      currentAddress.useTransaction(trx)
      await currentAddress.save()
      return currentAddress
    } catch (error) {
      throw error
    }
  }
}

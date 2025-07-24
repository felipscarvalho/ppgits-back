import Address from "#models/address";
import { TransactionClientContract} from "@adonisjs/lucid/types/database";
import { CreateAddressValidator } from "#validators/address";

export class AddressService {
  static async createAddress(address:Address,trx:TransactionClientContract){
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

  static async deleteAddress(address:Address,trx:TransactionClientContract){
    try {
      address.useTransaction(trx)
      address.delete()
      return true
    } catch (error) {
      throw error
    }
  }

  static async updateAddress(address:Address,trx:TransactionClientContract){
    try {
      const addressPayload = await CreateAddressValidator.validate(address)

      if(address.id){
        const addressToChange = await Address.findOrFail(address.id)
        addressToChange.merge(addressPayload)
        await addressToChange.useTransaction(trx).save()

        return addressToChange
      }else{
        const newAddress = new Address()
        newAddress.fill(addressPayload)
        await newAddress.useTransaction(trx).save()
        return newAddress
      }



    } catch (error) {
      throw error
    }
  }

}

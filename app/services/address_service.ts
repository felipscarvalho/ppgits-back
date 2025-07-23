import Address from "#models/address";
import { TransactionClientContract} from "@adonisjs/lucid/types/database";
import { CreateAddressValidator } from "#validators/address";

export class AddressService {
  static async createAddress(address:Address,trx:TransactionClientContract){

        const addressPayload = await CreateAddressValidator.validate(address)
        const addressR = new Address()
        addressR.fill(addressPayload)
        addressR.useTransaction(trx)
        await addressR.save()
        return addressR
  }
}

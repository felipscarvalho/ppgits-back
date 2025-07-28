import { VineNumber, VineString } from '@vinejs/vine'
import { uniqueValue, Options } from '#validators/custom/unique_value'
import { isOwner, Options as isOwnerOptions } from '#validators/custom/is_owner'

declare module '@vinejs/vine' {
  interface VineString {
    uniqueValue(options: Options): this
    isOwner(options: isOwnerOptions): this
  }
  interface VineNumber {
    uniqueValue(options: Options): this
    isOwner(options: isOwnerOptions): this
  }
}

VineString.macro('uniqueValue', function (this: VineString, options: Options) {
  return this.use(uniqueValue(options))
})

VineNumber.macro('uniqueValue', function (this: VineNumber, options: Options) {
  return this.use(uniqueValue(options))
})

VineString.macro('isOwner', function (this: VineString, options: isOwnerOptions) {
  return this.use(isOwner(options))
})

VineNumber.macro('isOwner', function (this: VineNumber, options: isOwnerOptions) {
  return this.use(isOwner(options))
})

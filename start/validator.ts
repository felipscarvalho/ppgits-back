import { VineNumber, VineString } from '@vinejs/vine'
import { uniqueValue, Options } from '#validators/custom/unique_value'

declare module '@vinejs/vine' {
  interface VineString {
    uniqueValue(options: Options): this
  }
  interface VineNumber {
    uniqueValue(options: Options): this
  }
}

VineString.macro('uniqueValue', function (this: VineString, options: Options) {
  return this.use(uniqueValue(options))
})

VineNumber.macro('uniqueValue', function (this: VineNumber, options: Options) {
  return this.use(uniqueValue(options))
})

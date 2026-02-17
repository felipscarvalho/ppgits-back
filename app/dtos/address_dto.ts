export interface CreateAddressDto {
  city: string
  state: string
  street: string | null
  neighborhood: string | null
  complement?: string | null
  postalCode: string | null
  number: number | null
}

export interface UpdateAddressDto {
  id: number
  city: string
  state: string
  street: string | null
  neighborhood: string | null
  complement?: string | null
  postalCode: string | null
  number: number | null
}

export interface DeleteAddressDto {
  id: number
}

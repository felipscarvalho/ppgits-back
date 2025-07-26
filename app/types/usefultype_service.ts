import Address from '#models/address'
import User from '#models/user'
import UsersRole from '#models/users_role'
import UsersJob from '#models/users_job'

export type IuserRelatives = {
  address: Address | null
  user: User | null
  userRoles: UsersRole[] | null
  userJobs: UsersJob[] | null
}

/*
 *  Userd to pass the request body to the service layer
 * */
export interface IrawUserRelatives {
  address: any | null
  user: any | null
  userRoles: any[] | null
  userJobs: any[] | null
}

export function initUserRelatives(): IuserRelatives {
  return {
    address: null,
    user: null,
    userRoles: [],
    userJobs: [],
  }
}

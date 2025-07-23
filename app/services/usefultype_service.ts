import Address from "#models/address"
import User from "#models/user"
import UsersRole from "#models/users_role"
import UsersJob from "#models/users_job"

export type userRelatives = {
    address: Address | null
    user: User | null
    userRoles: UsersRole[] | null
    userJobs: UsersJob[] | null
}

export function initUserRelatives():userRelatives {
  return {
    address: null,
    user: null,
    userRoles: [],
    userJobs: [] }
}

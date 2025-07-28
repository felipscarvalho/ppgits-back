import User from '#models/user'
import UsersRole from '#models/users_role'
import UsersJob from '#models/users_job'

export interface IUser extends Partial<User> {
  userRoles: UsersRole[]
  userJobs: UsersJob[]
}

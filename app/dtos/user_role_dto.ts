import UserRoles from '#models/user_roles'

export interface IndexUserRolesDto {
  userId: number
}

export interface UpdateUserRolesDto {
  userId: number
  roles: number[]
}

export interface DeleteUserRolesDto {
  roles: UserRoles[]
}

import Role from '#models/role'

export class RoleService {
  static async index({ page = 1, perPage = 20 }: { page: number; perPage: number }) {
    const roles = await Role.query().paginate(page, perPage)
    return roles
  }
}

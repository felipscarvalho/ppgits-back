import router from '@adonisjs/core/services/router'

const RoleController = () => import('#controllers/roles_controller')

export default function RoleRoutes() {
  router
    .group(() => {
      router.get('/', [RoleController, 'index'])
    })
    .prefix('roles')
}

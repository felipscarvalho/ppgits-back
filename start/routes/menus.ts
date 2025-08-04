import router from '@adonisjs/core/services/router'

const MenuController = () => import('#controllers/menu_controller')

export default function MenusRoutes() {
  router
    .group(() => {
      router.get('/users', [MenuController, 'index'])
    })
    .prefix('/menus')
}

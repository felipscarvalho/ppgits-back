import router from '@adonisjs/core/services/router'

const UserController = () => import('#controllers/user_controller')
const MenuController = () => import('#controllers/menu_controller')

export default function UserRoutes() {
  router
    .group(() => {
      router.get('/', [UserController, 'index'])
      router.post('/', [UserController, 'store'])
      router.get('/:id', [UserController, 'getById'])
      router.put('/', [UserController, 'update'])
      router.delete('/:id', [UserController, 'delete'])
      router.get('/menus', [MenuController, 'index'])
    })
    .prefix('/users')
}

import router from '@adonisjs/core/services/router'

const UserController = () => import('#controllers/user_controller')

export default function UserRoutes() {
  router
    .group(() => {
      router.get('/search', [UserController, 'getBy'])
      router.get('/', [UserController, 'index'])
      router.post('/', [UserController, 'store'])
      router.get('/:id', [UserController, 'getById'])
      router.put('/', [UserController, 'update'])
      router.delete('/:id', [UserController, 'delete'])
    })
    .prefix('/users')
}

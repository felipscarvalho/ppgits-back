import router from '@adonisjs/core/services/router'

const UserController = () => import('#controllers/user_controller')

export default function UserRoutes() {
  router
    .group(() => {
      router.get('/', [UserController, 'index'])
      router.post('/', [UserController, 'store'])
      router.get('/:id', [UserController, 'getById'])

      router.delete('/delete/:id', [UserController, 'delete'])

      router.put('/update', [UserController, 'update'])
    })
    .prefix('/users')
}

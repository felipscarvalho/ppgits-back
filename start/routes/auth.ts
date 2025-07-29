import router from '@adonisjs/core/services/router'

const AuthController = () => import('#controllers/auth_controller')

export default function AuthRoutes() {
  router
    .group(() => {
      router.delete('/sign-out', [AuthController, 'signOut'])
      router.get('/me', [AuthController, 'me'])
    })
    .prefix('/auth')
}

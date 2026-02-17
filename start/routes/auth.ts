import router from '@adonisjs/core/services/router'

const AuthController = () => import('#controllers/auth_controller')

export function PublicAuthRoutes() {
  router.post('/sign-in', [AuthController, 'signIn']).prefix('/auth')
}

export function ProtectedAuthRoutes() {
  router
    .group(() => {
      router.get('/me', [AuthController, 'me'])
      router.delete('/sign-out', [AuthController, 'signOut'])
    })
    .prefix('/auth')
}

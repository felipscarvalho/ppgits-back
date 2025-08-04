/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
import UserRoutes from '#start/routes/users'
import AuthRoutes from '#start/routes/auth'
import MenusRoutes from './routes/menus.js'

const AuthController = () => import('#controllers/auth_controller')

router.post('/auth/sign-in', [AuthController, 'signIn']).prefix('/api/v1')

router
  .group(() => {
    UserRoutes()
    AuthRoutes()
    MenusRoutes()
  })
  .prefix('/api/v1')
  .use([middleware.auth()])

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

const AuthController = () => import('#controllers/auth_controller')
const MenusController = () => import('#controllers/menus_controller')

router
  .group(() => {
    UserRoutes()
  })
  .prefix('/api/v1')
//   .use([middleware.auth()])

//route to logout
router.post('/login', [AuthController, 'login']).as('auth.login')
//rout to login
router.delete('/logout', [AuthController, 'logout']).as('auth.logout').use([middleware.auth()])
// route that only returns the logged in user, this route was use to test the permissionGroup
router.get('/me', [AuthController, 'me']).as('auth.me').use([middleware.auth()])

//router that only returns menus for the especifics users
router.get('/menus', [MenusController, 'index']).use(middleware.auth())

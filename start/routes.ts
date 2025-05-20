/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import AuthController from '#controllers/auth_controller'
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'


//rout to register a user
router.post('/register',[AuthController,'resister']).as('auth.register')
//route to logout
router.post('/login',[AuthController,'login']).as('auth.login')
//rout to login
router.delete('/logout',[AuthController,'logout']).as('auth.logout').use([
  middleware.auth(),
  ])
// route that only returns the logged in user, this route was use to test the permissionGroup
router.get('/me',[AuthController,'me']).as('auth.me').use([
  middleware.auth(),
  middleware.permissionGroup(['hr-department'])
])

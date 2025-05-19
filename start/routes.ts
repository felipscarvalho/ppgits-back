/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import AuthController from '#controllers/auth_controller'
// import UsersController from '#controllers/users_controller'
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

// router.post('/',[UsersController,'store'])

// router.get('/',(ctx)=>{
//   console.log(ctx.inspect())
//   return ctx
// })

router.post('/register',[AuthController,'resister']).as('auth.register')
router.post('/login',[AuthController,'login']).as('auth.login')
router.delete('/logout',[AuthController,'logout']).as('auth.logout').use([
  middleware.auth(),
  ])
router.get('/me',[AuthController,'me']).as('auth.me').use([
  middleware.auth(),
  middleware.permissionGroup(['hr-department'])
])

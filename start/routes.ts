/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const AuthController = () => import('#controllers/auth_controller')
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const MenusController = () => import('#controllers/menus_controller')
const UsersController = () => import('#controllers/users_controller')

// router.get('/', (ctx) => {
//   console.log(ctx.inspect())
//   return ctx
// })
router.get('/users', [UsersController, 'index']).use([middleware.auth()])
router.delete('/delete/:id', [UsersController, 'delete'])
router.get('/read/:id', [UsersController, 'read'])

router.put('/update', [UsersController, 'update'])
//rout to register a user
router.post('/register', [UsersController, 'store']).as('create_user')
//route to logout
router.post('/login', [AuthController, 'login']).as('auth.login')
//rout to login
router.delete('/logout', [AuthController, 'logout']).as('auth.logout').use([middleware.auth()])
// route that only returns the logged in user, this route was use to test the permissionGroup
router.get('/me', [AuthController, 'me']).as('auth.me').use([middleware.auth()])

//router that only returns menus for the especifics users
router.get('/menus', [MenusController, 'index']).use(middleware.auth())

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
import RoleRoutes from './routes/roles.js'
import PatientRoutes from './routes/psi/patient.js'
import CidRoutes from './routes/pcmso/cid.js'
import CatRoutes from './routes/pcmso/cat.js'
import FormRoutes from './routes/maintenance/form.js'
import FormsController from '#controllers/form_controller'
import ServiceOrdersRoutes from './routes/maintenance/service_order.js'
import AmbientsRoutes from './routes/maintenance/ambients.js'
import EquipmentsRoutes from './routes/maintenance/equipments.js'
import PmocsRoutes from './routes/maintenance/pmocs.js'

const AuthController = () => import('#controllers/auth_controller')

router.get('/image/:name', [FormsController, 'getImage']).prefix('/api/v1')
router.post('/auth/sign-in', [AuthController, 'signIn']).prefix('/api/v1')

router
  .group(() => {
    UserRoutes()
    AuthRoutes()
    MenusRoutes()
    RoleRoutes()
    PatientRoutes()
    CidRoutes()
    CatRoutes()
    FormRoutes()
    ServiceOrdersRoutes()
    AmbientsRoutes()
    EquipmentsRoutes()
    PmocsRoutes()
  })
  .prefix('/api/v1')
  .use([middleware.auth()])

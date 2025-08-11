import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

const PatientController = () => import('#controllers/psi/patients_controller')

export default function PatientRoutes() {
  router
    .group(() => {
      router
        .get('/', [PatientController, 'index'])
        .use([middleware.permissionRole(['Psicólogo do trabalho'])])
      router.post('/', [PatientController, 'store'])
      router
        .get('/:id', [PatientController, 'getById'])
        .use([middleware.permissionRole(['Psicólogo do trabalho'])])
    })
    .prefix('/psi')
}

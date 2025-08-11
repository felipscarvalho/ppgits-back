import PatientReportsController from '#controllers/psi/patient_reports_controller'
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
        .get('/:id', [PatientReportsController, 'getById'])
        .use([middleware.permissionRole(['Psicólogo do trabalho'])])
      router
        .put('/', [PatientReportsController, 'update'])
        .use([middleware.permissionRole(['Psicólogo do trabalho'])])
      router.delete('/:id', [PatientController, 'stopFollowUp'])
    })
    .prefix('/psi')
}

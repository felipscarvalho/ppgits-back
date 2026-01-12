import EquipmentsController from '#controllers/maintenance/equipments_controller'
import router from '@adonisjs/core/services/router'

export default function EquipmentsRoutes() {
  router
    .group(() => {
      router.get('/', [EquipmentsController, 'index'])
      router.get('/:id', [EquipmentsController, 'getById'])
      router.post('/', [EquipmentsController, 'store'])
      router.put('/:id', [EquipmentsController, 'update'])
      // router.get('/answer/:id', [ServiceOrdersController, 'getAnswerById'])
      // router.post('/answer', [ServiceOrdersController, 'answer'])
    })
    .prefix('/equipments')
}

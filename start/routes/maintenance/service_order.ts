import ServiceOrdersController from '#controllers/maintenance/service_order_controller'
import router from '@adonisjs/core/services/router'

export default function ServiceOrdersRoutes() {
  router
    .group(() => {
      router.get('/', [ServiceOrdersController, 'index'])
      router.get('/:id', [ServiceOrdersController, 'getById'])
      router.post('/', [ServiceOrdersController, 'store'])
      router.put('/:id', [ServiceOrdersController, 'update'])
      // router.get('/answer/:id', [ServiceOrdersController, 'getAnswerById'])
      // router.post('/answer', [ServiceOrdersController, 'answer'])
    })
    .prefix('/service-orders')
}

import PmocsController from '#controllers/maintenance/pmocs_controller'
import router from '@adonisjs/core/services/router'

export default function PmocsRoutes() {
  router
    .group(() => {
      router.get('/', [PmocsController, 'index'])
      router.get('/:id', [PmocsController, 'getById'])
      router.post('/', [PmocsController, 'store'])
      router.put('/:id', [PmocsController, 'update'])
      // router.get('/answer/:id', [ServiceOrdersController, 'getAnswerById'])
      // router.post('/answer', [ServiceOrdersController, 'answer'])
    })
    .prefix('/pmocs')
}

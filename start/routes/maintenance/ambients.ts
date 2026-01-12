import AmbientsController from '#controllers/maintenance/ambient_controller'
import router from '@adonisjs/core/services/router'

export default function AmbientsRoutes() {
  router
    .group(() => {
      router.get('/', [AmbientsController, 'index'])
      router.get('/:id', [AmbientsController, 'getById'])
      router.post('/', [AmbientsController, 'store'])
      router.put('/:id', [AmbientsController, 'update'])
      // router.get('/answer/:id', [ServiceOrdersController, 'getAnswerById'])
      // router.post('/answer', [ServiceOrdersController, 'answer'])
    })
    .prefix('/ambients')
}

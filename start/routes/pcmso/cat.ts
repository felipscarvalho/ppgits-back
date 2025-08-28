import CatsController from '#controllers/pcmso/cats_controller'
import router from '@adonisjs/core/services/router'

export default function CatRoutes() {
  router
    .group(() => {
      router.post('/cat', [CatsController, 'store'])
      router.get('/cat', [CatsController, 'index'])
      router.get('/cat/:id', [CatsController, 'getById'])
    })
    .prefix('/pcmso')
}

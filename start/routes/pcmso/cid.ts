import CidsController from '#controllers/pcmso/cids_controller'
import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

export default function CidRoutes() {
  router
    .group(() => {
      router.get('/cid', [CidsController, 'index']).use([middleware.auth()])
    })
    .prefix('/pcmso')
}

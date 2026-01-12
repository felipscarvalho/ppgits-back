import FormsController from '#controllers/form_controller'
import router from '@adonisjs/core/services/router'

export default function FormRoutes() {
  router
    .group(() => {
      router.get('/', [FormsController, 'index'])
      router.get('/:id', [FormsController, 'getById'])
      router.post('/', [FormsController, 'store'])
      router.get('/answers/:id', [FormsController, 'getAnswers'])
      router.get('/answer/:id', [FormsController, 'getAnswerById'])
      router.post('/answer', [FormsController, 'answer'])
    })
    .prefix('/forms')
}

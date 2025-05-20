import { HttpContext } from '@adonisjs/core/http'
import Menu from '#models/menu'

export default class MenusController {
  async index({ response, auth }: HttpContext) {
    console.log(auth.user)
    const menus = await Menu.all()
    response.json(menus)
  }
}

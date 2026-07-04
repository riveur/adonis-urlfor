import type { HttpContext } from '@adonisjs/core/http'

export default class PostsController {
  async show({ response, params }: HttpContext) {
    return response.ok({ message: `Post ID: ${params.id}` })
  }
}

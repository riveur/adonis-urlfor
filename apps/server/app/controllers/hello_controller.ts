import type { HttpContext } from '@adonisjs/core/http'
import { urlFor } from '@adonisjs/core/services/url_builder'

export default class HelloController {
  async index({ response }: HttpContext) {
    const postUrl = urlFor('posts.show', { id: 123 })

    return response.ok({ message: 'Hello World!', postUrl })
  }
}

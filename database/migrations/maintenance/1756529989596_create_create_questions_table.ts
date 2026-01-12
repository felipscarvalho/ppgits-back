import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'question'

  async up() {
    this.schema.withSchema('base').createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('title')
      table.boolean('is_required')
      table.string('type')
      table.integer('form_id').unsigned().references('id').inTable('base.form').onDelete('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.withSchema('base').dropTable(this.tableName)
  }
}

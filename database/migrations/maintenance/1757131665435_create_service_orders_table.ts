import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'service_order'

  async up() {
    this.schema.withSchema('base').createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('title')
      table.integer('form_id').unsigned().references('id').inTable('base.form').onDelete('CASCADE')
      table
        .integer('author_id')
        .unsigned()
        .references('id')
        .inTable('base.users')
        .onDelete('CASCADE')
      table
        .integer('responsible_id')
        .unsigned()
        .references('id')
        .inTable('base.users')
        .onDelete('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('finished_at')
    })
  }

  async down() {
    this.schema.withSchema('base').dropTable(this.tableName)
  }
}

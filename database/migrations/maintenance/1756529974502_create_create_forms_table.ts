import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'form'

  async up() {
    this.schema.withSchema('base').createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('title')
      table.integer('user_id').unsigned().references('id').inTable('base.users').onDelete('CASCADE')
      table
        .integer('module_id')
        .unsigned()
        .references('id')
        .inTable('base.modules')
        .onDelete('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.withSchema('base').dropTable(this.tableName)
  }
}

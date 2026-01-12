import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'question_option'

  async up() {
    this.schema.withSchema('base').createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('title')
      table
        .integer('question_id')
        .unsigned()
        .references('id')
        .inTable('base.question')
        .onDelete('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.withSchema('base').dropTable(this.tableName)
  }
}

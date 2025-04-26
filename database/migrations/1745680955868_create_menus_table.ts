import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'menus'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table.integer('system_id').unsigned().references('id').inTable('modules').onDelete('CASCADE').onUpdate('CASCADE')
      table.string('path')
      table.string('nome')
      table.string('alias')
      table.string('icon')
      table.boolean('is_active')
      table.integer('order')
      table.boolean('is_hidden')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
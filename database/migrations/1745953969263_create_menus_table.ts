import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'menus'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table
        .integer('module_id')
        .unsigned()
        .references('id')
        .inTable('base.modules')
        .onDelete('CASCADE')
        .onUpdate('CASCADE')

      table.integer('parent_menu_id')
      table.string('path')
      table.string('name')
      table.string('alias')
      table.string('icon')
      table.boolean('is_active')
      table.integer('order')
      table.boolean('is_hidden')

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}

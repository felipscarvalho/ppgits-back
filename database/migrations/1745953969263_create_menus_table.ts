import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'menus'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table.integer('module_id').nullable().references('id').inTable('base.modules')

      table.integer('parent_menu_id').nullable()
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

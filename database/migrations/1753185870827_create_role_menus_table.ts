import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'role_menus'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.primary(['role_id','menu_id'])
      table.integer('role_id')
        .references('id')
        .inTable('base.roles')
      table.integer('menu_id')
        .references('id')
        .inTable('base.menus')


      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}

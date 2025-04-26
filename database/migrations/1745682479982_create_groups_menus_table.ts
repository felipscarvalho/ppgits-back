import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'groups_menus'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table.integer('group_id').unsigned().notNullable().references('id').inTable('groups').onDelete('CASCADE').onUpdate('CASCADE')
      table.integer('menu_id').unsigned().notNullable().references('id').inTable('menus').onDelete('CASCADE').onUpdate('CASCADE')

      table.primary(['group_id', 'menu_id'])

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
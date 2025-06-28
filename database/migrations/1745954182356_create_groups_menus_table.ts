
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'groups_menus'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.primary(['group_id', 'menu_id'])

      table.integer('group_id').unsigned().notNullable().references('id').inTable('base.groups').onDelete('CASCADE').onUpdate('CASCADE')
      table.integer('menu_id').unsigned().notNullable().references('id').inTable('base.menus').onDelete('CASCADE').onUpdate('CASCADE')


      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}


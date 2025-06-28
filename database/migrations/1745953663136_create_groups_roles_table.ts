import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'groups_roles'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.primary(['group_id', 'role_id'])
      table.integer('group_id').unsigned().references('id').inTable('base.groups').onDelete('CASCADE').onUpdate('CASCADE')
      table.integer('role_id').unsigned().references('id').inTable('base.roles').onDelete('CASCADE').onUpdate('CASCADE')


      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}

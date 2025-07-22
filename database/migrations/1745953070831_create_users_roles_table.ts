
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users_roles'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.primary(['user_id', 'role_id'])
      table.integer('user_id')
        .unsigned()
        .references('id')
        .inTable('base.users')
        .onDelete('CASCADE')
        .onUpdate('CASCADE')
      table.integer('role_id')
        .unsigned()
        .references('id')
        .inTable('base.roles')
        .onDelete('CASCADE')
        .onUpdate('CASCADE')
      table.boolean('is_supervisor')
        .defaultTo(false)
        .notNullable()


      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}


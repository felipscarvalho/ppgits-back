import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'employers'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.increments('id')

      table
        .integer('address_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('base.addresses')
        .onDelete('CASCADE')
        .onUpdate('CASCADE')

      table.string('company_name', 255).notNullable()
      table.string('cnpj', 30).notNullable()
      table.string('cnes', 100).notNullable()
      table.string('cnae', 100).notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}

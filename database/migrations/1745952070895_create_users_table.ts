import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('full_name').nullable()
      table.string('email', 254).notNullable().unique()
      table.string('password').notNullable()
      table.string('phone', 13).nullable().unique()
      table.string('internal_code', 254).nullable().unique() // numero de matricula
      table.string('gender', 100).nullable()
      table.timestamp('dob').nullable()
      table.boolean('status').nullable()
      table.string('cpf', 100).nullable()
      table.string('rg', 100).nullable()
      table.string('pis_pasep', 100).nullable()
      table.double('salary').nullable()
      table.string('ctps', 100).notNullable()
      table.string('marital_status', 100).nullable()
      table.string('registration_type').nullable()
      table.string('registration_value').nullable().unique()

      table.timestamp('created_at').nullable()
      table.timestamp('updated_at').nullable()
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}

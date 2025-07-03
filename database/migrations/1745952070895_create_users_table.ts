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
      table.string('registration', 254).notNullable().unique() // numero de matricula
      table.string('gender', 100).nullable()
      table.timestamp('dob').notNullable()
      table.boolean('status').notNullable()
      table.string('cpf', 100).notNullable()
      table.string('rg', 100).notNullable()
      table.string('pis_pasep', 100).notNullable()
      table.double('salary').nullable()
      table.string('ctps', 100).notNullable()
      table.string('marital_status', 100).notNullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}

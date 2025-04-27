import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'employers'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('adress_id').references('id').inTable('adresses').onDelete('CASCADE') 
      table.string('company_name').notNullable()
      table.string('cnpj').notNullable().unique()
      table.string('cnes').notNullable()
      table.string('cnae').notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}

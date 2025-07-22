import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).alterTable(this.tableName,(table)=>{
      table.integer('address_id')
        .nullable()
        .unique()
        .references('id')
        .inTable('base.addresses')
        .onDelete('CASCADE') //lembrar de referenciar a endereço
      table.integer('module_id')
        .notNullable()
        .references('id')
        .inTable('base.modules') //lembrar de referenciar a modulos

      table.integer('employer_id')
        .notNullable()
        .references('id')
        .inTable('base.employers')
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).alterTable(this.tableName,(table)=>{
      table.dropColumn('address_id')
      table.dropColumn('module_id')
      table.dropColumn('employer_id')
    })
  }
}

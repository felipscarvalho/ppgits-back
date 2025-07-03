import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'roles'
  protected schmeaName = 'base'

  async up() {
    this.schema.withSchema(this.schmeaName).createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('module_id').nullable().references('id').inTable('base.modules')
      table.string('name').notNullable()
      table.string('cbo').notNullable().unique()


      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schmeaName).dropTable(this.tableName)
  }
}


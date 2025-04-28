import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'addresses'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('city').notNullable()
      table.string('street').notNullable()
      table.string('state').notNullable()
      table.string('neighborhood').notNullable()
      table.string('complement').notNullable()
      table.string('postal_code',8).notNullable()
      table.integer('number').notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}

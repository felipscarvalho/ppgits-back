import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'service_order'

  async up() {
    this.schema.withSchema('base').alterTable(this.tableName, (table) => {
      table.string('status').defaultTo('pending')
    })
  }

  async down() {
    this.schema.withSchema('base').alterTable(this.tableName, (table) => {
      table.dropColumn('status')
    })
  }
}

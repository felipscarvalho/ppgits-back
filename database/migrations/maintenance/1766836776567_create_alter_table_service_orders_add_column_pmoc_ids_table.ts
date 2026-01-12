import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'service_order'

  async up() {
    this.schema.withSchema('base').alterTable(this.tableName, (table) => {
      table.integer('pmoc_id').unsigned().references('id').inTable('base.pmocs').onDelete('CASCADE')
    })
  }

  async down() {
    this.schema.withSchema('base').alterTable(this.tableName, (table) => {
      table.dropColumn('pmoc_id')
    })
  }
}

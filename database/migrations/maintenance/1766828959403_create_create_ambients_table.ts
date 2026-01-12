import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'ambients'

  async up() {
    this.schema.withSchema('base').createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('name')
      table.integer('climatized_area')
      table.integer('thermal_power')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.withSchema('base').dropTable(this.tableName)
  }
}

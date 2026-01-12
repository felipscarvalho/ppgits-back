import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'pmocs'

  async up() {
    this.schema.withSchema('base').createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('name')
      table.string('interval')
      table.integer('form_id').unsigned().references('id').inTable('base.form').onDelete('CASCADE')
      table
        .integer('responsible_id')
        .unsigned()
        .references('id')
        .inTable('base.users')
        .onDelete('CASCADE')
      table
        .integer('equipment_id')
        .unsigned()
        .references('id')
        .inTable('base.equipments')
        .onDelete('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.date('starts_at')
      table.date('expires_at')
    })
  }

  async down() {
    this.schema.withSchema('base').dropTable(this.tableName)
  }
}

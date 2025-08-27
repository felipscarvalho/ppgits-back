import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'cats'
  protected schemaName = 'pcmso'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('pcmso_id').references('id').inTable('pcmso.pcmsos')
      table.string('accident_site').nullable()
      table.timestamp('accident_time').nullable()
      table.specificType('accident_type', 'text[]')
      table.string('accident_description').nullable()
      table.string('accident_cause_description').nullable()
      table.string('work_area').nullable()
      table.boolean('retired').nullable()
      table.boolean('status').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at')
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}

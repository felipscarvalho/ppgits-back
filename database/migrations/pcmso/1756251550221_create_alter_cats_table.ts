import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'cats'
  protected schemaName = 'pcmso'

  async up() {
    this.schema.withSchema(this.schemaName).alterTable(this.tableName, (table) => {
      table.integer('user_emitter').references('id').inTable('base.users').notNullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).alterTable(this.tableName, (table) => {
      table.dropColumn('user_emitter')
    })
  }
}

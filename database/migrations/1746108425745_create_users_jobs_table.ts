import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users_jobs'
  protected schemaName = 'base'

  async up() {
    this.schema.withSchema(this.schemaName).createTable(this.tableName, (table) => {
      table.primary(['user_id', 'job_id'])

      table
        .integer('user_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('base.users')
        .onDelete('CASCADE')
        .onUpdate('CASCADE')
      table
        .integer('job_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('base.jobs')
        .onDelete('CASCADE')
        .onUpdate('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.timestamp('deleted_at').nullable()
    })
  }

  async down() {
    this.schema.withSchema(this.schemaName).dropTable(this.tableName)
  }
}

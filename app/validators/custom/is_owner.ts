import db from '@adonisjs/lucid/services/db'
import vine from '@vinejs/vine'
import { FieldContext } from '@vinejs/vine/types'

export type Options = {
  table: string
  column: string
}

async function owner(value: unknown, options: Options, field: FieldContext) {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return
  }

  const query = db
    .query()
    .from(`base.${options.table}`)
    .select(options.column)
    .where(options.column, value)

  // @ts-ignore
  const id = field.data.id || field.meta?.id

  if (id) {
    query.whereNot('id', id)
  }

  const row = await query.first()

  if (row) {
    field.report('The {{ field }} field does not belongs to this user', 'ownership', field)
  }
}

export const isOwner = vine.createRule(owner)

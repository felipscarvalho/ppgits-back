import vine from '@vinejs/vine'
import { DateTime } from 'luxon'

export const createCatValidator = vine.compile(
  vine.object({
    pcmsoId: vine.number().exists({ table: 'pcmso.pcmsos', column: 'id' }).optional(),

    cidsId: vine.array(vine.number().exists({ table: 'pcmso.cids', column: 'id' })),

    accidentTime: vine
      .date({
        formats: ['iso8601'],
      })
      .transform((date) => DateTime.fromJSDate(date)),
    accidentType: vine.array(
      vine.string().in(['RISCO FISICO', 'RISCO BIOLOGICO', 'RISCO QUIMICO'])
    ),

    accidentDescription: vine.string().trim().optional(),

    accidentCauseDescription: vine.string().trim().optional(),

    accidentSite: vine.string().optional(),

    workArea: vine.string().trim().optional(),

    retired: vine.boolean(),

    status: vine.boolean(),

    userId: vine.number().exists({ table: 'base.users', column: 'id' }),

    userEmitter: vine.number().exists({ table: 'base.users', column: 'id' }),
  })
)

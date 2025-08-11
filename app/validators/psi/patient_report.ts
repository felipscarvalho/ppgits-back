import vine from '@vinejs/vine'

export const UpdatePatientReportValidator = vine.compile(
  vine.object({
    id: vine.number().exists(async (db, value) => {
      const match = await db.from('psi.patient_reports').select('*').where('id', value).first()
      return match
    }),
    patientId: vine
      .number()
      .positive()
      .exists(async (db, value) => {
        const match = await db.from('psi.patients').select('*').where('id', value).first()
        return match
      }),
    patientReport: vine.string().trim().nullable(),
    catReport: vine.string().trim().nullable(),
  })
)

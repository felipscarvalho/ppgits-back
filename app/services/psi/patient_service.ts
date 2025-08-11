import Patient from '#models/psi/patient'
import PatientReport from '#models/psi/patient_report'
import { CreatePatientValidator } from '#validators/psi/patientValidator'
import db from '@adonisjs/lucid/services/db'

export class PatientService {
  static async create(userId: number) {
    const trx = await db.transaction()
    try {
      const payload = await CreatePatientValidator.validate({ userId })
      const patient = await Patient.create({ userId: payload.userId }, { client: trx })

      const report = await PatientReport.create(
        {
          patientId: patient.id,
          patientReport: null,
          catReport: null,
        },
        { client: trx }
      )
      await trx.commit()
      return { patient, report }
    } catch (error) {
      trx.rollback()
      throw error
    }
  }

  static async list({ page = 1, perPage = 20 }: { page: number; perPage: number }) {
    const patients = await Patient.query().preload('user').paginate(page, perPage)
    return patients
  }

  static async getById(patientId: number) {
    try {
      const patient = await Patient.findOrFail(patientId)
      await patient.load('patientReport')
      const report = patient.patientReport
      return { patient, report }
    } catch (error) {
      throw error
    }
  }
}

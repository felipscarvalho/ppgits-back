import FollowUp from '#models/psi/follow_up'
import Patient from '#models/psi/patient'
import PatientReport from '#models/psi/patient_report'
import Role from '#models/role'
import { CreatePatientValidator } from '#validators/psi/patientValidator'
import db from '@adonisjs/lucid/services/db'

export class PatientService {
  static async create(userId: number) {
    const trx = await db.transaction()
    try {
      const payload = await CreatePatientValidator.validate({ userId })

      const psi = await Role.findByOrFail('name', 'Psicólogo do trabalho')
      await psi.load('usersRoles')
      const psiId = psi.usersRoles[0].userId

      const patient = await Patient.create({ userId: payload.userId }, { client: trx })

      const follow_up = await FollowUp.create(
        { patientId: patient.id, isActive: true, psichologistId: psiId },
        { client: trx }
      )

      const report = await PatientReport.create(
        {
          patientId: patient.id,
          patientReport: null,
          catReport: null,
        },
        { client: trx }
      )
      await trx.commit()
      return { patient, report, follow_up }
    } catch (error) {
      trx.rollback()
      throw error
    }
  }

  static async index({ page = 1, perPage = 20 }: { page: number; perPage: number }) {
    const patients = await Patient.query().preload('user').paginate(page, perPage)
    return patients
  }

  static async stopFollowUp(patientId: number) {
    try {
      const followUp = await FollowUp.query()
        .where('patient_id', patientId)
        .whereNot('isActive', false)
        .first()

      if (followUp) {
        followUp.isActive = false
        await followUp.save()
      }
      return
    } catch (error) {
      throw error
    }
  }
}

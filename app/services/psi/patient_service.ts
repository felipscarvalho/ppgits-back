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

    // const patients = await FollowUp.query().preload('patient').paginate(page, perPage)

    // for (const patient of patients) {
    //   await patient.patient.load('user')
    // }
    return patients
  }

  static async deletePatient(patientId: number) {
    const trx = await db.transaction()
    try {
      const patient = await Patient.findOrFail(patientId)
      await patient.load('followUp')
      await patient.load('patientReport')
      const patientReport = patient.patientReport
      const followUp = patient.followUp

      patient.useTransaction(trx)
      followUp.useTransaction(trx)
      patientReport.useTransaction(trx)

      await followUp.delete()
      await patientReport.delete()
      await patient.delete()

      await trx.commit()
      return
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }
}

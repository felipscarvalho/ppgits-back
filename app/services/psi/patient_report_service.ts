import PatientReport from '#models/psi/patient_report'
import { UpdatePatientReportValidator } from '#validators/psi/patient_report'

export class PatientReportService {
  // Your code here
  static async update({ id, patientReport, catReport }: Partial<PatientReport>) {
    try {
      const payload = await UpdatePatientReportValidator.validate({
        id,
        patientReport,
        catReport,
      })

      const report = await PatientReport.findOrFail(id)
      report.merge(payload)
      await report.save()
      return report
    } catch (error) {
      throw error
    }
  }

  static async getById(patientId: number) {
    try {
      const report = await PatientReport.findByOrFail('patient_id', patientId)
      return report
    } catch (error) {
      throw error
    }
  }
}

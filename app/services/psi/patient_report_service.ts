import PatientReport from '#models/psi/patient_report'
import { UpdatePatientReportValidator } from '#validators/psi/patient_report'

export class PatientReportService {
  // Your code here
  static async update({ id, patientId, patientReport, catReport }: Partial<PatientReport>) {
    try {
      const payload = await UpdatePatientReportValidator.validate({
        id,
        patientId,
        patientReport,
        catReport,
      })

      const report = await PatientReport.findByOrFail('patientId', payload.patientId)
      report.merge(payload)
      await report.save()
      return report
    } catch (error) {
      throw error
    }
  }
}

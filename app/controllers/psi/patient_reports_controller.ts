import { PatientReportService } from '#services/psi/patient_report_service'
import type { HttpContext } from '@adonisjs/core/http'

export default class PatientReportsController {
  async update({ request, response }: HttpContext) {
    try {
      const { id, patientId, catReport, patientReport } = request.only([
        'id',
        'patientId',
        'catReport',
        'patientReport',
      ])

      const report = await PatientReportService.update({
        id,
        patientId,
        catReport,
        patientReport,
      })

      return response.sendSuccess(report, request, 200)
    } catch (error) {
      throw error
    }
  }
}

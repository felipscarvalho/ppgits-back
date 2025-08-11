import { PatientReportService } from '#services/psi/patient_report_service'
import type { HttpContext } from '@adonisjs/core/http'

export default class PatientReportsController {
  async update({ request, response }: HttpContext) {
    try {
      const { id, catReport, patientReport } = request.only(['id', 'catReport', 'patientReport'])

      const report = await PatientReportService.update({
        id,
        catReport,
        patientReport,
      })

      return response.sendSuccess(report, request, 200)
    } catch (error) {
      throw error
    }
  }
  async getById({ request, response, params }: HttpContext) {
    try {
      const patientId = params.id
      const report = await PatientReportService.getById(patientId)
      return response.sendSuccess(report, request, 200)
    } catch (error) {
      throw error
    }
  }
}

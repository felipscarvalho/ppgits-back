import { PatientService } from '#services/psi/patient_service'
import type { HttpContext } from '@adonisjs/core/http'

export default class PatientsController {
  async store({ request, response, auth }: HttpContext) {
    try {
      const user = auth.getUserOrFail()
      const { patient, report, follow_up } = await PatientService.create(user.id)
      return response.sendSuccess({ patient, report, follow_up }, request, 201)
    } catch (error) {
      throw error
    }
  }

  async index({ request, response }: HttpContext) {
    try {
      const { page, perPage } = request.only(['page', 'perPage'])
      const patients = await PatientService.index({ page, perPage })
      return response.sendSuccess(patients, request, 200)
    } catch (error) {
      throw error
    }
  }

  async stopFollowUp({ request, response, params }: HttpContext) {
    try {
      const patientId = params.id
      await PatientService.deletePatient(patientId)
      return response.sendSuccess('follow up finished', request, 200)
    } catch (error) {
      throw error
    }
  }
}

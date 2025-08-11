import { PatientService } from '#services/psi/patient_service'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class PatientsController {
  async store({ request, response, auth }: HttpContext) {
    try {
      const user = auth.getUserOrFail()
      const { patient, report } = await PatientService.create(user.id)
      return response.sendSuccess({ patient, report }, request, 201)
    } catch (error) {
      throw error
    }
  }

  async index({ request, response }: HttpContext) {
    try {
      const { page, perPage } = request.only(['page', 'perPage'])
      const patients = await PatientService.list({ page, perPage })
      return response.sendSuccess(patients, request, 200)
    } catch (error) {
      throw error
    }
  }

  async getById({ request, response, params }: HttpContext) {
    try {
      const patientId = params.id
      const { patient } = await PatientService.getById(patientId)
      return response.sendSuccess({ patient }, request, 200)
    } catch (error) {
      throw error
    }
  }
}

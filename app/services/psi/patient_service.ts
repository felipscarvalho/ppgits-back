import Patient from '#models/psi/patient'

export class PatientService {
  static async create(userId: number) {
    const patient = await Patient.create({ userId: userId })
    return patient
  }

  static async list({ page = 1, perPage = 20 }: { page: number; perPage: number }) {
    return await Patient.query().preload('patientReport').preload('user').paginate(page, perPage)
  }
}

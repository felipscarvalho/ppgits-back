import User from '#models/user'
import UsersJob from '#models/users_job'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import { UsefulFunctionService } from './useful_function_service.js'
import { CreateUserJobValidator } from '#validators/user_job'

export class UserJobService {
  static async CreateUserJob(userJobs: number[], user: User, trx: TransactionClientContract) {
    const submitedJobs: UsersJob[] = []
    try {
      if (userJobs) {
        if (UsefulFunctionService.findDuplicated(userJobs)) {
          throw new Error('Erro duplicated value for job')
        }

        const userJobsPayload = await CreateUserJobValidator.validate(userJobs)
        for (const userJobPayload of userJobsPayload) {
          const userJobsR = new UsersJob()
          userJobsR.userId = user.id
          userJobsR.jobId = userJobPayload
          userJobsR.useTransaction(trx)
          await userJobsR.save()
          submitedJobs.push(userJobsR)
        }
      }

      return submitedJobs
    } catch (error) {
      throw error
    }
  }

  static async deleteUserJobs(userJobs: UsersJob[], trx: TransactionClientContract) {
    try {
      for (const userJob of userJobs) {
        userJob.useTransaction(trx)
        userJob.delete()
      }

      return true
    } catch (error) {
      throw error
    }
  }
}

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

  static async updateUserJobs(inputUserJobs: number[], user: User, trx: TransactionClientContract) {
    try {
      const userJobsPayload = await CreateUserJobValidator.validate(inputUserJobs)

      const currentUserJobsDeleted = await UsersJob.onlyTrashed().where('userId', user.id)
      const currentUserJobs = await UsersJob.findManyBy('userId', user.id)

      const alreadyInside = []
      const alreadyInsideOBJ: UsersJob[] = []
      //Para os não deletados:
      for (const currentUserJob of currentUserJobs) {
        if (!userJobsPayload.includes(currentUserJob.jobId)) {
          //currentUserJob não está no recebido
          currentUserJob.useTransaction(trx)
          await currentUserJob.delete()
        } else {
          alreadyInside.push(currentUserJob.jobId)
          alreadyInsideOBJ.push(currentUserJob)
        }
      }

      for (const currentUserJobDeleted of currentUserJobsDeleted) {
        if (userJobsPayload.includes(currentUserJobDeleted.jobId)) {
          currentUserJobDeleted.useTransaction(trx)
          await currentUserJobDeleted.restore()
          alreadyInside.push(currentUserJobDeleted.jobId)
          alreadyInsideOBJ.push(currentUserJobDeleted)
        }
      }

      for (const userJobPayload of userJobsPayload) {
        if (!alreadyInside.includes(userJobPayload)) {
          const newUserJob = new UsersJob()
          newUserJob.jobId = userJobPayload
          newUserJob.userId = user.id
          newUserJob.useTransaction(trx)
          await newUserJob.save()
          alreadyInsideOBJ.push(newUserJob)
        }
      }

      return alreadyInsideOBJ
    } catch (error) {
      throw error
    }
  }
}

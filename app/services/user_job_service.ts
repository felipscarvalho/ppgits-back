import UsersJob from '#models/users_job'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import { CreateUserJobValidator } from '#validators/user_job'

export class UserJobService {
  static async update(
    { userId, jobs }: { userId: number; jobs: number[] },
    trx: TransactionClientContract
  ) {
    try {
      const userJobsPayload = await CreateUserJobValidator.validate(jobs)

      const currentUserJobsDeleted = await UsersJob.onlyTrashed().where('userId', userId)
      const currentUserJobs = await UsersJob.findManyBy('userId', userId)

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
          newUserJob.userId = userId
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

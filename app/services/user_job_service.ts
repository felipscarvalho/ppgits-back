import UsersJob from '#models/user_jobs'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import { UpdateUserJobValidator } from '#validators/user_job'
import UserJobs from '#models/user_jobs'

export class UserJobService {
  static async update(
    { userId, jobs }: { userId: number; jobs: number[] },
    trx: TransactionClientContract
  ) {
    try {
      const userJobsPayload = await UpdateUserJobValidator.validate(jobs)

      const currentDeletedUserJobs = await UserJobs.onlyTrashed().where('userId', userId)

      for (const userJob of currentDeletedUserJobs) {
        if (userJobsPayload.includes(userJob.jobId)) {
          await userJob.useTransaction(trx).restore()
        }
      }

      for (const userJobId of userJobsPayload) {
        await UserJobs.firstOrCreate(
          { userId, jobId: userJobId },
          { userId, jobId: userJobId },
          { client: trx }
        )
      }

      const currentUserJobs = await UserJobs.findManyBy('userId', userId)

      for (const userJob of currentUserJobs) {
        if (!userJobsPayload.includes(userJob.jobId)) {
          await userJob.useTransaction(trx).delete()
        }
      }

      const updatedUserJobs = await UserJobs.findManyBy('userId', userId, { client: trx })

      return updatedUserJobs
    } catch (error) {
      throw error
    }
  }

  static async delete({ jobs }: { jobs: UsersJob[] }, trx: TransactionClientContract) {
    try {
      for (const job of jobs) {
        job.useTransaction(trx).delete()
      }

      return
    } catch (error) {
      throw error
    }
  }
}

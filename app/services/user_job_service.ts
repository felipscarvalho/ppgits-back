import UserJobs from '#models/user_jobs'
import { TransactionClientContract } from '@adonisjs/lucid/types/database'
import { UpdateUserJobsDto, DeleteUserJobsDto } from '#dtos/user_job_dto'

export class UserJobService {
  static async update(payload: UpdateUserJobsDto, trx: TransactionClientContract) {
    try {
      const currentDeletedUserJobs = await UserJobs.onlyTrashed().where('userId', payload.userId)

      for (const userJob of currentDeletedUserJobs) {
        if (payload.jobs.includes(userJob.jobId)) {
          await userJob.useTransaction(trx).restore()
        }
      }

      for (const userJobId of payload.jobs) {
        await UserJobs.firstOrCreate(
          { userId: payload.userId, jobId: userJobId },
          { userId: payload.userId, jobId: userJobId },
          { client: trx }
        )
      }

      const currentUserJobs = await UserJobs.findManyBy('userId', payload.userId)

      for (const userJob of currentUserJobs) {
        if (!payload.jobs.includes(userJob.jobId)) {
          await userJob.useTransaction(trx).delete()
        }
      }

      const updatedUserJobs = await UserJobs.query({ client: trx }).where('userId', payload.userId)

      return updatedUserJobs
    } catch (error) {
      throw error
    }
  }

  static async delete(payload: DeleteUserJobsDto, trx: TransactionClientContract) {
    try {
      for (const job of payload.jobs) {
        job.useTransaction(trx).delete()
      }

      return
    } catch (error) {
      throw error
    }
  }
}

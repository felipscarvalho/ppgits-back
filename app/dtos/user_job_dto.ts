import UserJobs from '#models/user_jobs'

export interface UpdateUserJobsDto {
  userId: number
  jobs: number[]
}

export interface DeleteUserJobsDto {
  jobs: UserJobs[]
}

import vine from '@vinejs/vine'
export const CreateUserJobValidator = vine.compile(
  vine.array(
    vine.object({
      user_id: vine.number()
      // .exists(async (db,value)=>{
      //   const match = await db.query().select('*').from('base.users').where('id',value).first()
      //   return match
      // })
      ,
      job_id:vine.number().exists(async (db,value)=>{
        const match = await db.query().select('*').from('base.jobs').where('id',value).first()
        return match
      }),
    })
  )
)

import Form from '#models/maintenance/form'
import UserFormAnswer from '#models/maintenance/user_form_answer'
import { MultipartFile } from '@adonisjs/core/bodyparser'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import { error } from 'console'
import { randomUUID } from 'crypto'

export class FormService {
  static async index() {
    try {
      const forms = await Form.all()

      return {
        forms,
      }
    } catch (error) {
      throw error
    }
  }

  static async findById({ id }: { id: number }) {
    try {
      const finalForm = await Form.query()
        .where('id', id)
        .preload('questions', (qb) => {
          qb.preload('options')
        })
        .firstOrFail()

      return {
        form: finalForm.serialize({ relations: { questions: { relations: { options: {} } } } }),
      }
    } catch (error) {
      throw error
    }
  }

  static async create({
    title,
    userId,
    moduleId,
    questions,
  }: {
    title: string
    userId: number
    moduleId: number
    questions: { title: string; isRequired: boolean; type: string; options: string[] }[]
  }) {
    const trx = await db.transaction()

    try {
      const createdForm = await Form.create({ title, userId, moduleId }, { client: trx })

      for (const question of questions) {
        const createdQuestion = await createdForm.related('questions').create(
          {
            title: question.title,
            isRequired: question.isRequired,
            type: question.type,
          },
          { client: trx }
        )

        for (const option of question.options) {
          await createdQuestion.related('options').create(
            {
              title: option,
            },
            { client: trx }
          )
        }
      }

      const finalForm = await Form.query({ client: trx })
        .where('id', createdForm.id)
        .preload('questions', (qb) => {
          qb.preload('options')
        })
        .firstOrFail()

      trx.commit()

      return {
        form: finalForm.serialize({ relations: { questions: { relations: { options: {} } } } }),
      }
    } catch (err) {
      trx.rollback()

      throw error
    }
  }

  static async findAnswerById({ id }: { id: number }) {
    try {
      const finalForm = await UserFormAnswer.query()
        .where('id', id)
        .preload('answers', (qb) => {
          qb.preload('question', (qb) => {
            qb.preload('options')
          })
        })
        .preload('user')
        .preload('form')
        .firstOrFail()

      return {
        answer: finalForm.serialize({
          relations: {
            answers: { relations: { questions: { relations: { options: {} } } } },
          },
        }),
      }
    } catch (error) {
      throw error
    }
  }

  static async answers({ id }: { id: number }) {
    try {
      const answers = await UserFormAnswer.query()
        .where('form_id', id)
        .preload('form')
        .preload('user')

      return {
        answers,
      }
    } catch (err) {
      console.error(err)

      throw error
    }
  }

  static async answer({
    formId,
    userId,
    answers,
    files,
  }: {
    formId: number
    userId: number
    answers: { questionId: number; type: string; answer: string }[]
    files: { [key: number]: MultipartFile }
  }) {
    const trx = await db.transaction()

    try {
      const createdUserFormAnswer = await UserFormAnswer.create(
        { userId: userId, formId: formId },
        { client: trx }
      )

      const keys = Object.keys(files).map((key) => Number(key))

      for (const key of keys) {
        const filename = `${randomUUID()}.${files[key].extname}`

        await files[key].move(app.makePath('storage/uploads'), { name: filename })

        answers.find((answer) => answer.questionId === key)!.answer = filename
      }

      for (const answer of answers) {
        await createdUserFormAnswer.related('answers').create(
          {
            questionId: answer.questionId,
            answer: answer.answer,
          },
          { client: trx }
        )
      }

      const finalForm = await UserFormAnswer.query({ client: trx })
        .where('id', createdUserFormAnswer.id)
        .where('user_id', userId)
        .preload('answers', (qb) => {
          qb.preload('question', (qb) => {
            qb.preload('options')
          })
        })
        .firstOrFail()

      trx.commit()

      return {
        answer: finalForm.serialize({
          relations: {
            answers: { relations: { questions: { relations: { options: {} } } } },
          },
        }),
      }
    } catch (err) {
      console.error(err)
      trx.rollback()
      throw error
    }
  }
}

import { query } from '$app/server'
import * as v from 'valibot'
import { db } from '../../../prisma/db'

export const playQuiz = query(v.string(), 
async (id)=>{
    return await db.orm.public.Quiz
    .where({ id })
    .select("name")
    .include("questions", (question) => question
        .select("text")
        .include("alternatives", (alternative) => alternative
            .select("text", "correct")))
    .first()
})
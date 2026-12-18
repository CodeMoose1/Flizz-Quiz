import { form, query } from '$app/server'
import { EventEmitter, on } from 'node:events'
import * as v from 'valibot'
import { db } from '../../prisma/db'
import { createAlternative } from '../remote'

const question_emitter = new EventEmitter()
let game_id = 0
let games = {}
let quiz_cache: Record<string, {
    id: string;
    name: string;
    userid: string;
    questions: {
        id: number;
        quizid: string;
        text: string;
        alternatives: {
            id: number;
            correct: boolean;
            questionid: number;
            text: string;
        }[];
    }[];
}> = {}

export const Answer = form(v.object({
    id: v.string()
}), async ({ id })=>{
    return { key: "Submitted" }
})

export const getQuestion = query(v.object({ 
    quizid: v.string(), 
    question_n: v.number() 
}), async ({ quizid, question_n })=>{
    if (quiz_cache[quizid]){
        const question = quiz_cache[quizid].questions[question_n]
        if (question){
            return {}
        }
    } 
    const quiz = await db.orm.public.Quiz.where({ id: quizid })
    .include("questions", (question) => question.include("alternatives"))
    .first()
})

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
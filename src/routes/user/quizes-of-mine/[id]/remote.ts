import { form, query } from '$app/server';

import { error, redirect } from '@sveltejs/kit'
import { getUser } from '#lib/server/auth.ts'
import * as v from 'valibot';
import { db } from '../../../../prisma/db';


export const getQuiz = query(v.string(), async (id)=>{
    const quiz = await db.orm.public.Quiz.where({id})
    .include("questions", (question) => question.include("alternatives"))
    .first()

    if (!quiz) error(404);

    return quiz
})

export const removeQuestion = form(v.object({
    id: v.number()
}), async ({ id })=>{
    await db.orm.public.Question.where({ id }).delete()
})

export const removeAlternative = form(v.object({
    id: v.number()
}), async ({ id })=>{
    await db.orm.public.Alternative.where({ id }).delete()
})

export const updateQuestion = form(v.object({
    text: v.pipe(v.string(), v.nonEmpty()),
    id: v.number()
}), async ({ text, id })=>{
    await db.orm.public.Question.where({id}).update({ text })
    
})

export const updateAlternative = form(v.object({
    text: v.pipe(v.string(), v.nonEmpty()),
    id: v.number(),
}), async ({ id, text })=>{
    await db.orm.public.Alternative.where({id}).update({ text })
    
})

export const toggleCorrectAlternative = form(v.object({
    id: v.number(),
    value: v.optional(v.boolean())
}), async ({ id, value })=>{
    if (value === undefined) return
    await db.orm.public.Alternative.where({ id }).update({ correct: value })
})

export const createQuestion = form(v.object({
    quizid: v.pipe(v.string(), v.nonEmpty()),
    text: v.pipe(v.string(), v.nonEmpty())
}), async ({ quizid, text })=>{
    await db.orm.public.Question.create({ quizid, text })
})

export const createAlternative = form(v.object({
    questionid: v.number(),
    text: v.pipe(v.string(), v.nonEmpty())
}), async ({ questionid, text })=>{
    await db.orm.public.Alternative.create({ questionid, text })
})
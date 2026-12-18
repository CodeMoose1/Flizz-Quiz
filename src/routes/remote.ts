import { form, query } from '$app/server'
import * as v from 'valibot'
import { db } from '../prisma/db'
import { error, redirect } from '@sveltejs/kit'
import { getUser } from '#lib/server/auth.ts'
import { EventEmitter, on } from "node:events";
const emitter = new EventEmitter();
emitter.setMaxListeners(0);

async function checkLogin(){
    const user = await getUser()
    if (!user) error(401, "Not logged in")
    return user
}

export const getQuizes = query.live(async function*(){
    yield await db.orm.public.Quiz.where({ published: true }).include("user", (user)=>user.select("username", "avatarUrl")).select("id", "name").all() ?? []
    
    for await (const _ of on(emitter, "new_quiz")) {
        
        const quizes = await db.orm.public.Quiz.where({ published: true }).include("user", (user)=>user.select("username", "avatarUrl")).select("id", "name").all() ?? []
        yield quizes

    }

})

export const getMyQuizes = query(async ()=>{
    const user = await checkLogin() 
    return await db.orm.public.Quiz.where({ userid : user.id }).all() ?? []
})

export const createQuiz = form(v.object({
    name: v.pipe(v.string(), v.nonEmpty())
}), async ({ name })=>{
    const user = await checkLogin()
    let quiz = await db.orm.public.Quiz.create({name, userid: user.id })
    redirect(303, "/user/quizes-of-mine/"+quiz.id)
})

export const changePublished = form(v.object({
    id: v.string(),
    publish: v.optional(v.boolean())
}), async ({ id, publish })=>{
    await checkLogin()
    if (publish === undefined) return
    await db.orm.public.Quiz.where({ id }).update({ published: publish })
    
    emitter.emit("new_quiz")
    
})
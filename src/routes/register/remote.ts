import { form } from "$app/server";
import * as v from 'valibot'
import { db } from "../../prisma/db";
import { invalid, redirect } from "@sveltejs/kit";
import { hashPassword } from "#lib/server/password.ts";

export const register = form(v.object({
    username: v.pipe(v.string(), v.nonEmpty()),
    _password: v.pipe(v.string(), v.minLength(8, "Password needs to be at least 8 characters"))
}), async ({ username, _password}, issue)=>{
    try{
        db.orm.public.User.create({ username, passwordHash: hashPassword(_password)})
    } catch(error){
        invalid(issue.username("Username is taken"))
    }
    redirect(303, "/login")
})
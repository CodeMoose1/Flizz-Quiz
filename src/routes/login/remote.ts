import { form, getRequestEvent } from "$app/server";
import * as v from 'valibot'
import { db } from "../../prisma/db";
import { verifyPassword } from "#lib/server/password.ts";
import { redirect } from "@sveltejs/kit";
import { randomBytes } from "node:crypto";
import { hashToken } from "#lib/server/session.ts";

export const login = form(v.object({
    username: v.string(),
    _password: v.string()
}), async ({ username, _password })=>{
    const user = await db.orm.public.User.where({ username }).first();

    if (!user || !verifyPassword(_password, user.passwordHash)) {
    return { error: "fel användarnamn eller lösenord" };
    }

    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    db.orm.public.Session.create({ tokenHash: hashToken(token), expiresAt: expiresAt, userid: user.id })
    
    const { cookies } = getRequestEvent()
    cookies.set("session", token, { path: "/", httpOnly: true });

    redirect(303, "/")
})
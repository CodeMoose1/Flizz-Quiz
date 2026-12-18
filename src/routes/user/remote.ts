import { query, form } from "$app/server";
import { redirect } from "@sveltejs/kit";
import * as v from 'valibot'
import { db } from "../../prisma/db";
import { getUser } from "#lib/server/auth.ts";
import { resize, upload } from "#lib/server/images.js";


export const getSessions = query(async ()=>{
    const user = await getUser()
    if (!user) return
    const sessions = await db.orm.public.Session
    .where({ userid: user.id })
    .select("expiresAt", "id")
    .all()
    return sessions
})

export const removeSession = form(v.object({
    id: v.string()
}), async ({ id })=>{
    await db.orm.public.Session.where({ id }).delete()
})

export const uploadAvatar = form(
  v.object({
    file: v.pipe(
        v.file(),
        v.mimeType(["image/jpeg", "image/png", "image/webp"], "bara bilder, tack"),
        v.maxSize(5 * 1024 * 1024, "max 5 MB"),
        ),
  }),
  async ({ file }) => {
    const user = await getUser();
    if (!user) redirect(303, "/login");

    // TODO: krymp filen med await resize(file)
    const resized = await resize(file)
    // TODO: ladda upp resultatet med await upload(...), du får tillbaka en url
    const url = await upload(resized)
    // TODO: spara url:en på användaren:
    db.orm.public.User.where({ id: user.id }).update({ avatarUrl: url })
  },
);

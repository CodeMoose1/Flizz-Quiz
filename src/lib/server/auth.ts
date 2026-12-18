import { getRequestEvent } from "$app/server";
import { db } from "../../prisma/db";
import { hashToken } from "./session";

export async function getUser() {
  const { cookies } = getRequestEvent();
  const token = cookies.get("session");
  if (!token) return null;

  const tokenHash = hashToken(token);
  const session = await db.orm.public.Session.where({ tokenHash }).include("user").first()
  if (!session) return null
  
  if (session.expiresAt.getTime() < Date.now()) return null

  return session.user
}

import { getRequestEvent } from "$app/server";
import { db } from "../../prisma/db";
import { hashToken } from "./session";

let cached_sessions: Record<string, {
    id: string;
    userid: string;
    expiresAt: Date;
    tokenHash: string;
    user: {
        id: string;
        passwordHash: string;
        username: string;
  }}> = {}

export async function getUser() {
  const { cookies } = getRequestEvent();
  const token = cookies.get("session");
  if (!token) return null;

  const tokenHash = hashToken(token);
  let s = cached_sessions[tokenHash]
  if (!s){
    const session = await db.orm.public.Session.where({ tokenHash }).include("user").first()
    if (!session) return null
    s = session
  }
  if (s.expiresAt.getTime() < Date.now()) return null

  cached_sessions[tokenHash] = s;
  return s.user
}

export async function removeSession(){
  
}
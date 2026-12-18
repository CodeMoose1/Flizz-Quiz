import { getUser } from "#lib/server/auth.js";
import { redirect } from "@sveltejs/kit";

export const load = (async () => {

  const user = await getUser()
  if (!user){
    return null
  }
  return {user: {username: user.username, avatarUrl: user.avatarUrl}}
});
import { redirect } from "@sveltejs/kit";
import { getUser } from "#lib/server/auth.ts";

export const load = (async () => {

  const user = await getUser()
  if (!user){
    redirect(303, "/login")
  }
  
});
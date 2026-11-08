import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** Call at the top of every admin page/action. Sends non-admins back to the login page. */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) redirect("/admin/login?error=notadmin");
  return supabase;
}

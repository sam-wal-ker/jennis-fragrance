import SetupNotice from "@/components/SetupNotice";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { login } from "../actions";

const messages: Record<string, string> = {
  invalid: "Wrong email or password.",
  notadmin: "This account is not allowed to manage the shop.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  const { error } = await searchParams;

  return (
    <form action={login} className="mx-auto mt-10 flex max-w-sm flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-900/10">
      <h1 className="font-serif text-2xl">Shop admin</h1>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{messages[error] ?? "Something went wrong."}</p>}
      <label className="text-sm">
        Email
        <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-brand-900/20 px-3 py-2" />
      </label>
      <label className="text-sm">
        Password
        <input name="password" type="password" required className="mt-1 w-full rounded-lg border border-brand-900/20 px-3 py-2" />
      </label>
      <button className="rounded-full bg-brand-700 px-5 py-2.5 text-sm font-medium text-cream hover:bg-brand-900">Log in</button>
    </form>
  );
}

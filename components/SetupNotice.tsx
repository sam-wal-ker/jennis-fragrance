export default function SetupNotice() {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-900/10">
      <h1 className="font-serif text-2xl">Admin is not connected yet</h1>
      <p className="mt-2 text-sm">
        Copy <code>.env.local.example</code> to <code>.env.local</code>, fill in the Supabase values, then restart{" "}
        <code>npm run dev</code>. The steps are in the README.
      </p>
    </div>
  );
}

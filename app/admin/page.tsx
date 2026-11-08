import Image from "next/image";
import Link from "next/link";
import SetupNotice from "@/components/SetupNotice";
import { requireAdmin } from "@/lib/admin";
import { formatPrice } from "@/lib/products";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { deleteProduct, logout, toggleVisible } from "./actions";

type Row = { id: string; name: string; category: string; price: number; image_url: string | null; visible: boolean };

export default async function AdminHome() {
  if (!isSupabaseConfigured) return <SetupNotice />;
  const supabase = await requireAdmin();
  const { data } = await supabase.from("products").select("id,name,category,price,image_url,visible").order("sort_order").order("created_at");
  const products = (data ?? []) as Row[];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl">Products ({products.length})</h1>
        <div className="flex gap-3">
          <Link href="/admin/products/new" className="rounded-full bg-brand-700 px-5 py-2 text-sm font-medium text-cream hover:bg-brand-900">
            Add product
          </Link>
          <Link href="/" className="rounded-full px-4 py-2 text-sm ring-1 ring-brand-700/30">View site</Link>
          <form action={logout}><button className="rounded-full px-4 py-2 text-sm ring-1 ring-brand-700/30">Log out</button></form>
        </div>
      </div>

      <ul className="mt-6 divide-y divide-brand-900/10 overflow-hidden rounded-2xl bg-white ring-1 ring-brand-900/10">
        {products.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-3 p-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-rose/30">
              {p.image_url && <Image src={p.image_url} alt="" fill sizes="56px" className="object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{p.name}</p>
              <p className="text-xs text-brand-500">{p.category} · {formatPrice(p.price)}{!p.visible && " · hidden"}</p>
            </div>
            <form action={toggleVisible}>
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="visible" value={String(p.visible)} />
              <button className="rounded-full px-3 py-1.5 text-xs ring-1 ring-brand-700/30">{p.visible ? "Hide" : "Show"}</button>
            </form>
            <Link href={`/admin/products/${p.id}`} className="rounded-full px-3 py-1.5 text-xs ring-1 ring-brand-700/30">Edit</Link>
            <form action={deleteProduct}>
              <input type="hidden" name="id" value={p.id} />
              <button className="rounded-full px-3 py-1.5 text-xs text-red-700 ring-1 ring-red-200">Delete</button>
            </form>
          </li>
        ))}
        {products.length === 0 && <li className="p-6 text-sm">No products yet. Add the first one.</li>}
      </ul>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SetupNotice from "@/components/SetupNotice";
import { requireAdmin } from "@/lib/admin";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { saveProduct } from "../../actions";

type Row = { id: string; name: string; category: string; price: number; image_url: string | null; visible: boolean };

export default async function ProductForm({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  const [{ id }, { error }] = await Promise.all([params, searchParams]);
  const supabase = await requireAdmin();

  const { data: all } = await supabase.from("products").select("category");
  const categories = Array.from(new Set((all ?? []).map((r: { category: string }) => r.category)));

  let product: Row | null = null;
  if (id !== "new") {
    const { data } = await supabase.from("products").select("id,name,category,price,image_url,visible").eq("id", id).maybeSingle();
    if (!data) notFound();
    product = data as Row;
  }

  const input = "mt-1 w-full rounded-lg border border-brand-900/20 px-3 py-2";
  return (
    <>
      <Link href="/admin" className="text-sm text-brand-500">&larr; Back to products</Link>
      <form action={saveProduct} className="mt-4 flex max-w-lg flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-900/10">
        <h1 className="font-serif text-2xl">{product ? "Edit product" : "Add product"}</h1>
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <input type="hidden" name="id" value={product?.id ?? ""} />
        <label className="text-sm">Name<input name="name" required defaultValue={product?.name} className={input} /></label>
        <label className="text-sm">
          Category
          <input name="category" required list="categories" defaultValue={product?.category} className={input} />
          <datalist id="categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        </label>
        <label className="text-sm">Price (₦)<input name="price" type="number" min={0} step={1} required defaultValue={product?.price} className={input} /></label>
        <div className="text-sm">
          Photo (max 4MB)
          {product?.image_url && (
            <div className="relative mt-2 size-28 overflow-hidden rounded-lg">
              <Image src={product.image_url} alt="" fill sizes="112px" className="object-cover" />
            </div>
          )}
          <input name="image" type="file" accept="image/*" className="mt-2 block w-full text-sm" />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input name="visible" type="checkbox" defaultChecked={product?.visible ?? true} /> Show on the website
        </label>
        <button className="rounded-full bg-brand-700 px-5 py-2.5 text-sm font-medium text-cream hover:bg-brand-900">Save</button>
      </form>
    </>
  );
}

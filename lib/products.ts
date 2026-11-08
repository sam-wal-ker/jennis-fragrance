import { createClient } from "@supabase/supabase-js";
import fallback from "@/data/products.json";
import { BUSINESS } from "./config";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string | null;
};

type Row = { id: string; name: string; category: string; price: number; image_url: string | null };

/** Reads products from Supabase. If Supabase isn't set up yet, falls back to data/products.json. */
export async function getProducts(): Promise<Product[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key) {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await supabase
      .from("products")
      .select("id,name,category,price,image_url")
      .eq("visible", true)
      .order("sort_order")
      .order("created_at");
    if (!error && data) {
      return (data as Row[]).map((r) => ({
        id: r.id, name: r.name, category: r.category, price: r.price, image: r.image_url,
      }));
    }
    console.error("Supabase products query failed:", error?.message);
  }
  return fallback.map((p) => ({
    id: p.slug, name: p.name, category: p.category, price: p.price, image: p.image,
  }));
}

export const categoriesOf = (products: Product[]) => Array.from(new Set(products.map((p) => p.category)));

export const formatPrice = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export const orderLink = (p: Product) =>
  `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `Hello Jenni, I'd like to order: ${p.name} (${formatPrice(p.price)}).`
  )}`;

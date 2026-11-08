// One-off script: uploads the 23 starter photos and creates the products in Supabase.
// Run with:  npm run seed   (needs .env.local filled in and schema.sql already run)
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Fill in NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local first.");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
const products = JSON.parse(readFileSync("data/products.json", "utf8"));

let order = 0;
for (const p of products) {
  let image_url = null;
  if (p.image) {
    const path = `${p.slug}.jpg`;
    const { error } = await supabase.storage
      .from("product-images")
      .upload(path, readFileSync(`public${p.image}`), { contentType: "image/jpeg", upsert: true });
    if (error) throw error;
    image_url = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
  }
  const { error } = await supabase.from("products").upsert(
    { slug: p.slug, name: p.name, category: p.category, price: p.price, image_url, visible: true, sort_order: order++ },
    { onConflict: "slug" }
  );
  if (error) throw error;
  console.log("done:", p.name);
}
console.log(`\nSeeded ${products.length} products.`);

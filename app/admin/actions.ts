"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { createClient } from "@/lib/supabase/server";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const fail = (back: string, msg: string): never => redirect(`${back}?error=${encodeURIComponent(msg)}`);

export async function login(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  });
  if (error) redirect("/admin/login?error=invalid");
  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveProduct(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const back = id ? `/admin/products/${id}` : "/admin/products/new";

  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const price = Number(formData.get("price"));
  if (!name || !category || !Number.isInteger(price) || price < 0) {
    fail(back, "Please fill in the name, category and a whole-number price.");
  }

  const row: Record<string, unknown> = { name, category, price, visible: formData.get("visible") === "on" };

  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    if (!file.type.startsWith("image/")) fail(back, "Please choose an image file.");
    if (file.size > MAX_IMAGE_BYTES) fail(back, "That photo is over 4MB. Please choose a smaller one.");
    const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    const path = `${Date.now()}-${slugify(name)}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file, { contentType: file.type });
    if (error) fail(back, `Photo upload failed: ${error.message}`);
    row.image_url = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
  }

  if (id) {
    const { error } = await supabase.from("products").update(row).eq("id", id);
    if (error) fail(back, error.message);
  } else {
    row.slug = `${slugify(name)}-${Date.now().toString(36)}`;
    const { error } = await supabase.from("products").insert(row);
    if (error) fail(back, error.message);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function toggleVisible(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id"));
  const visible = formData.get("visible") === "true";
  await supabase.from("products").update({ visible: !visible }).eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteProduct(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("products").delete().eq("id", String(formData.get("id")));
  revalidatePath("/");
  revalidatePath("/admin");
}

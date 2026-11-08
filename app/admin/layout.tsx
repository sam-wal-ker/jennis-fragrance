import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin | Jennis Fragrance", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-5xl flex-1 px-5 py-8">{children}</div>;
}

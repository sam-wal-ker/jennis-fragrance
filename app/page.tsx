import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { BUSINESS, WHATSAPP_URL } from "@/lib/config";
import { categoriesOf, getProducts } from "@/lib/products";

const WHY = [
  ["01", "Matched to you", "Jenni loves helping people find a scent they’ll actually love, whether it’s a signature perfume or a light body mist."],
  ["02", "High quality fragrances", "Perfumes, roll-ons, body sprays, body mists and gift sets, chosen with care."],
  ["03", "Delivered to you", "Order from your phone and have it brought to you. Simple as that."],
];
const STEPS = [
  ["1", "Pick your scent", "Browse the collection and choose what you like."],
  ["2", "Message Jenni", "Tap “Place your order” to chat on WhatsApp. Your choice is already filled in."],
  ["3", "Get it delivered", "Agree the details with Jenni and receive your order."],
];

function Tiles({ items, tileClass }: { items: string[][]; tileClass: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map(([num, title, text]) => (
        <div key={title} className={`rounded-[18px] border border-line p-6 ${tileClass}`}>
          <div className="font-serif text-3xl text-gold">{num}</div>
          <h3 className="mb-2 mt-1.5 font-serif text-xl">{title}</h3>
          <p className="text-sm text-muted">{text}</p>
        </div>
      ))}
    </div>
  );
}

export default async function Home({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const products = await getProducts();
  const categories = categoriesOf(products);
  const shown = category ? products.filter((p) => p.category === category) : products;
  const chip = "rounded-full border px-4 py-2 text-[13px] font-medium";

  return (
    <>
      <header className="sticky top-0 z-20 bg-brand-900 text-cream">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-5">
          <a href="#top" className="flex items-center gap-2.5 font-serif text-xl text-gold">
            <Image src="/brand/logo-mark.png" alt="" width={40} height={42} priority />
            <span>{BUSINESS.name}</span>
          </a>
          <nav className="hidden gap-6 text-sm text-[#e8d6c6] md:flex">
            <a href="#shop">Shop</a>
            <a href="#why">Why Jennis</a>
            <a href="#order">How to order</a>
          </nav>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-5 py-2.5 text-[13px] font-medium text-brand-900">
            Chat with Jenni
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        <div
          className="text-cream"
          style={{ background: "radial-gradient(900px 500px at 78% 40%, #5a2c1f 0%, transparent 70%), linear-gradient(160deg, #2a140d, #4a2219)" }}
        >
          <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 pb-14 pt-12 md:grid-cols-[1.1fr_0.9fr] md:pb-20 md:pt-[72px]">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-gold">Perfumes · Body mists · Gift sets</div>
              <h1 className="my-4 font-serif text-[clamp(36px,6vw,60px)] leading-[1.15]">Find the scent that feels like you.</h1>
              <p className="mb-7 max-w-md text-[#e3cdbd]">
                High quality fragrances, personally selected by Jenni and delivered to you. Not sure what suits you? Tell her what you love and she’ll match you with a scent.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#shop" className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-brand-900">Shop the collection</a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-cream/40 px-6 py-3 text-sm font-medium">
                  Ask Jenni to help me choose
                </a>
              </div>
            </div>
            <Image
              src="/brand/logo-full.png"
              alt="Jennis Fragrance logo"
              width={380}
              height={380}
              priority
              className="mx-auto w-[min(380px,80%)] drop-shadow-[0_10px_40px_rgba(201,161,95,0.25)]"
            />
          </div>
        </div>

        <section id="shop" className="py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-serif text-[clamp(28px,4vw,38px)]">The collection</h2>
            <p className="mb-7 mt-2 text-muted">Tap “Place your order” on any product and it opens a WhatsApp chat with Jenni, ready to send.</p>
            <div className="mb-6 flex flex-wrap gap-2">
              <Link href="/#shop" className={`${chip} ${!category ? "border-accent bg-accent text-on-accent" : "border-line bg-surface"}`}>All</Link>
              {categories.map((c) => (
                <Link
                  key={c}
                  href={`/?category=${encodeURIComponent(c)}#shop`}
                  className={`${chip} ${category === c ? "border-accent bg-accent text-on-accent" : "border-line bg-surface"}`}
                >
                  {c}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {shown.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="border-y border-line bg-surface py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="mb-7 font-serif text-[clamp(28px,4vw,38px)]">Why Jennis Fragrance</h2>
            <Tiles items={WHY} tileClass="bg-page" />
          </div>
        </section>

        <section id="order" className="py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="mb-7 font-serif text-[clamp(28px,4vw,38px)]">How to order</h2>
            <Tiles items={STEPS} tileClass="bg-surface" />
          </div>
        </section>
      </main>

      <footer className="bg-brand-900 px-5 py-12 text-center text-[#e3cdbd]">
        <Image src="/brand/logo-full.png" alt={BUSINESS.name} width={200} height={200} className="mx-auto w-[200px] max-w-[60%]" />
        <p className="mt-2">Orders: {BUSINESS.phoneDisplay}</p>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-30 rounded-full bg-gold px-5 py-3 text-sm font-medium text-brand-900 shadow-lg"
      >
        WhatsApp Jenni
      </a>
    </>
  );
}

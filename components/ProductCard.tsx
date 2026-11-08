import Image from "next/image";
import { Product, formatPrice, orderLink } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-surface transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[4/5] bg-[#e6cdb8]">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1040px) 25vw, (min-width: 760px) 33vw, 50vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <span className="text-[11px] uppercase tracking-[0.12em] text-muted">{product.category}</span>
        <h3 className="mt-1 font-serif text-[17px] leading-snug">{product.name}</h3>
        <p className="mb-auto mt-1.5 font-semibold text-accent">{formatPrice(product.price)}</p>
        <a
          href={orderLink(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 rounded-full bg-accent px-5 py-2.5 text-center text-[13px] font-medium text-on-accent transition hover:opacity-90"
        >
          Place your order
        </a>
      </div>
    </article>
  );
}

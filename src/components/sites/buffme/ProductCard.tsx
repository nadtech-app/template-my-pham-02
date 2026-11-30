"use client";
import { ShoppingCart, Ellipsis } from "lucide-react";
import { useRouter } from "next/navigation";
import { type Card, money, productHref } from "@/lib/data";
import { cn } from "@/lib/utils";
import { addToCart } from "./cart";

export function ProductCard({ p, list = false }: { p: Card; list?: boolean }) {
  const href = productHref(p);
  const router = useRouter();
  return (
    <div className={cn("group relative h-full overflow-hidden bg-white", list && "flex gap-4")}>
      <div className={cn("relative overflow-hidden", list && "w-2/5 shrink-0")}>
        <a href={href} title={p.name} className="block aspect-square">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
        </a>
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full transition duration-300 group-hover:translate-y-0 lg:flex">
          <button
            onClick={() => {
              addToCart(p.id);
              router.push("/gio-hang.html");
            }}
            className="flex flex-1 items-center justify-center gap-1.5 bg-black py-2.5 text-[13px] font-medium text-white hover:bg-[#222]"
          >
            <ShoppingCart className="size-4" /> Thêm vào giỏ
          </button>
          <a href={href} title="Xem chi tiết" className="grid w-11 place-items-center border-l border-white/20 bg-black text-white hover:bg-[#222]">
            <Ellipsis className="size-4" />
          </a>
        </div>
        {p.isNew && <span className="absolute left-2.5 top-2.5 bg-brand px-2 py-0.5 text-xs font-semibold text-white lg:top-5 lg:left-3">NEW</span>}
        {p.hot && <span className="absolute left-2.5 top-9 bg-[#ff9800] px-2 py-0.5 text-xs font-semibold text-white">HOT</span>}
        {p.discount && <span className="absolute right-2.5 top-2.5 bg-sale px-2 py-0.5 text-xs font-semibold text-white lg:top-5 lg:right-3">{p.discount}</span>}
      </div>
      <div className={cn("px-2.5 pb-2.5 pt-4", list && "flex-1 px-0 pt-2 text-left")}>
        <div className={cn("mb-2.5 flex flex-wrap items-baseline justify-center gap-1.5", list && "justify-start")}>
          <span className="font-bold text-black">{money(p.price)}</span>
          {p.oldPrice && <span className="text-[13px] italic line-through">{money(p.oldPrice)}</span>}
        </div>
        <h3 className={cn("clamp-2 text-center font-normal leading-snug text-black", list && "text-left")}>
          <a href={href} title={p.name}>{p.name}</a>
        </h3>
      </div>
    </div>
  );
}

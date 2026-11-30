"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, RotateCcw, Share2, ShieldCheck, Star, Truck, X } from "lucide-react";
import { type Card, type ProductDetail, money } from "@/lib/data";
import { cn } from "@/lib/utils";
import { addToCart } from "./cart";
import { Carousel } from "./Carousel";
import { ProductCard } from "./ProductCard";

const POLICY_ICONS = [RotateCcw, Truck, ShieldCheck];

export function ProductView({ card, d, related }: { card: Card; d: ProductDetail; related: Card[] }) {
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [share, setShare] = useState(false);
  const [added, setAdded] = useState(false);
  const router = useRouter();
  const n = d.gallery.length;
  const url = typeof window === "undefined" ? "" : window.location.href;

  return (
    <>
      <section className="py-[30px] lg:py-10">
        <div className="container-x grid gap-8 xl:grid-cols-2 xl:gap-12">
          <div>
            <div className="relative aspect-square overflow-hidden bg-[#f5f5f5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.gallery[img]} alt={d.name} className="size-full object-cover" />
              {n > 1 && (
                <>
                  <button aria-label="Ảnh trước" onClick={() => setImg((img - 1 + n) % n)} className="absolute left-2.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-black/25 text-white"><ChevronLeft className="size-5" /></button>
                  <button aria-label="Ảnh sau" onClick={() => setImg((img + 1) % n)} className="absolute right-2.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-black/25 text-white"><ChevronRight className="size-5" /></button>
                </>
              )}
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-2.5 sm:grid-cols-5">
              {d.gallery.map((g, i) => (
                <button key={g} onClick={() => setImg(i)} className={cn("aspect-square overflow-hidden border-2", i === img ? "border-black" : "border-transparent")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="mb-5 font-title text-[26px] font-bold leading-tight text-black lg:text-[32px]">{d.name}</h1>
            <p className="mb-4 flex items-center gap-2 text-sm">
              <span className="flex text-[#ffc107]">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</span>
              <a href="#reviewcontent">({d.ratingCount} đánh giá)</a>
            </p>
            <div className="mb-5 flex items-center border-b border-line pb-4 text-sm">
              <span className="mr-4">Mã SP: <b className="font-semibold text-black">{d.code}</b></span>
              <span>Xuất xứ: <b className="font-semibold text-black">{d.origin}</b></span>
              <button onClick={() => setShare(true)} className="ml-auto flex items-center gap-1 uppercase text-[#006bea]"><Share2 className="size-4" />Chia sẻ</button>
            </div>
            <div className="detail-content mb-5" dangerouslySetInnerHTML={{ __html: d.summaryHtml }} />
            <div className="mb-6 flex items-center gap-3">
              <span className="text-[28px] font-bold text-black">{money(card.price)}</span>
              {card.oldPrice && <span className="italic line-through">{money(card.oldPrice)}</span>}
              {card.discount && <span className="bg-sale px-2 py-0.5 text-sm font-semibold text-white">{card.discount}</span>}
            </div>
            <div className="grid grid-cols-[1fr_2fr] items-end gap-3 lg:grid-cols-[1fr_3fr]">
              <div>
                <span className="mb-1 block text-sm">Số lượng:</span>
                <div className="flex h-12 border border-[#dee2e6]">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 text-lg text-black">-</button>
                  <input aria-label="Số lượng" value={qty} onChange={(e) => setQty(Math.min(9999, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))} className="w-full min-w-0 text-center text-black outline-none" />
                  <button onClick={() => setQty(Math.min(9999, qty + 1))} className="w-10 text-lg text-black">+</button>
                </div>
              </div>
              <button onClick={() => { addToCart(card.id, qty); setAdded(true); }} className="h-12 border border-[#ccc] text-base font-medium uppercase text-black hover:border-black">
                {added ? "Đã thêm vào giỏ hàng" : "Thêm vào giỏ hàng"}
              </button>
              <button onClick={() => { addToCart(card.id, qty); router.push("/gio-hang.html"); }} className="col-span-2 h-12 bg-black text-base font-semibold uppercase text-white hover:bg-[#222]">Mua ngay</button>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-black">
              {d.policy.map((p, i) => {
                const Icon = POLICY_ICONS[i] ?? ShieldCheck;
                return <li key={p} className="flex items-center gap-2.5"><Icon className="size-5 text-brand" /><span dangerouslySetInnerHTML={{ __html: p }} /></li>;
              })}
            </ul>
          </div>
        </div>

        <article className="container-x mt-12 max-w-[1032px]">
          <h3 className="mb-5 font-title text-[26px] font-bold text-black">Chi tiết</h3>
          <div className="detail-content" dangerouslySetInnerHTML={{ __html: d.html }} />
          <div id="reviewcontent" className="mt-8 flex flex-wrap items-center gap-6 border-t border-line pt-6">
            <span className="text-4xl font-bold text-black">5</span>
            <div>
              <span className="flex text-[#ffc107]">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</span>
              <span className="text-sm">{d.ratingCount} lượt bình chọn</span>
            </div>
          </div>
        </article>
      </section>

      {related.length > 0 && (
        <section className="pb-10">
          <div className="container-x">
            <p className="box-title mb-5">Sản phẩm liên quan</p>
            <Carousel slide="basis-[calc((100%-15px)/2)] lg:basis-[calc((100%-80px)/5)]" gap="gap-[15px] lg:gap-5">
              {related.map((p) => <ProductCard key={p.id} p={p} />)}
            </Carousel>
          </div>
        </section>
      )}

      {share && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={() => setShare(false)}>
          <div className="w-full max-w-md bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-semibold text-black">Chia sẻ sản phẩm</p>
              <button aria-label="Đóng" onClick={() => setShare(false)}><X className="size-5" /></button>
            </div>
            <div className="mb-5 flex">
              <input readOnly value={url} className="form-input" />
              <button onClick={() => navigator.clipboard?.writeText(url)} className="shrink-0 bg-black px-4 text-sm text-white">Sao chép</button>
            </div>
            <p className="mb-2">Chia sẻ:</p>
            <div className="flex gap-2">
              {[
                ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
                ["Pinterest", `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}`],
                ["X", `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`],
                ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`],
              ].map(([n, h]) => (
                <a key={n} href={h} target="_blank" rel="noopener" className="border border-line px-3 py-1.5 text-sm text-black hover:bg-black hover:text-white">{n}</a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

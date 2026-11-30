"use client";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Grid3x3, List, Plus } from "lucide-react";
import { site, cards as allCards, type Card, type MenuItem } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

const SORTS = ["Mới nhất", "Giá: Tăng dần", "Giá: Giảm dần", "Tên sản phẩm: A đến Z", "Tên sản phẩm: Z đến A"];
const TYPES = ["Giảm giá", "Mới", "HOT"];

function Tree({ items, depth = 0 }: { items: MenuItem[]; depth?: number }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className={cn(depth > 0 && "pl-3")}>
      {items.map((m) => (
        <li key={m.href}>
          <div className="flex items-center justify-between">
            <a href={m.href} className="block py-1.5 text-[15px] font-normal text-[#333] hover:text-brand">{m.title}</a>
            {m.children && (
              <button aria-label="Mở rộng" aria-expanded={open === m.href} onClick={() => setOpen(open === m.href ? null : m.href)} className="grid size-6 place-items-center rounded-full bg-[#f1f1f1]">
                <Plus className={cn("size-3.5 transition", open === m.href && "rotate-45")} />
              </button>
            )}
          </div>
          {m.children && open === m.href && <Tree items={m.children} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

const SideTitle = ({ children }: { children: string }) => <p className="mb-3 font-title text-lg font-bold text-black">{children}</p>;

export function ProductListing({ title, items, all }: { title: string; items: Card[]; all?: boolean }) {
  const [types, setTypes] = useState<number[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [price, setPrice] = useState(0);
  const [sort, setSort] = useState(0);
  const [sortOpen, setSortOpen] = useState(false);
  const [list, setList] = useState(false);
  const [q, setQ] = useState("");

  // ?type=1 (Khuyến mãi menu) and ?q= (header search) arrive as query strings on a static page.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const t = Number(sp.get("type"));
    /* eslint-disable react-hooks/set-state-in-effect */
    if (t) setTypes([t - 1]);
    setQ(sp.get("q")?.trim().toLowerCase() ?? "");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const shown = useMemo(() => {
    const r = site.priceRanges[price];
    let out = (q && all ? allCards : items).filter((c) => {
      if (q && !c.name.toLowerCase().includes(q)) return false;
      if (types.includes(0) && !c.discount) return false;
      if (types.includes(1) && !c.isNew) return false;
      if (types.includes(2) && !c.hot) return false;
      if (brands.length && !brands.includes(c.brand ?? "")) return false;
      const p = c.price ?? 0;
      if (r.from && p < r.from) return false;
      if (r.to && p > r.to) return false;
      return true;
    });
    const cmp: Record<number, (a: Card, b: Card) => number> = {
      0: (a, b) => b.id - a.id,
      1: (a, b) => (a.price ?? 0) - (b.price ?? 0),
      2: (a, b) => (b.price ?? 0) - (a.price ?? 0),
      3: (a, b) => a.name.localeCompare(b.name, "vi"),
      4: (a, b) => b.name.localeCompare(a.name, "vi"),
    };
    out = [...out].sort(cmp[sort]);
    return out;
  }, [items, all, q, types, brands, price, sort]);

  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const box = "size-4 appearance-none border border-[#ccc] checked:border-black checked:bg-black";

  return (
    <section className="py-[30px] lg:py-10">
      <div className="container-x flex flex-col-reverse gap-10 xl:flex-row xl:gap-12">
        <aside className="space-y-8 xl:w-[16.666%] xl:shrink-0">
          <div><SideTitle>Danh mục</SideTitle><Tree items={site.sidebarCategories} /></div>
          <div>
            <SideTitle>Thương hiệu</SideTitle>
            {site.brands.map((b) => (
              <label key={b} className="flex cursor-pointer items-center gap-2 py-1.5 text-[15px] font-normal text-[#333]">
                <input type="checkbox" className={box} checked={brands.includes(b)} onChange={() => setBrands(toggle(brands, b))} />{b}
              </label>
            ))}
          </div>
          <div>
            <SideTitle>Khoảng giá</SideTitle>
            <ul>
              {site.priceRanges.map((r, i) => (
                <li key={r.label}>
                  <button onClick={() => setPrice(i)} className={cn("py-1.5 text-[15px] font-normal text-[#333]", price === i && "font-bold text-black")}>{r.label}</button>
                </li>
              ))}
            </ul>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {site.sidebarBanner && <img src={site.sidebarBanner} alt="" className="hidden h-auto w-full xl:block" />}
        </aside>

        <div className="min-w-0 flex-1">
          <h1 className="mb-6 text-center font-title text-[28px] font-bold text-black xl:text-left xl:text-[32px]">{q && all ? `Tìm kiếm: ${q}` : title}</h1>
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <div className="flex gap-4">
              {TYPES.map((t, i) => (
                <label key={t} className="flex cursor-pointer items-center gap-2 text-[15px] font-normal">
                  <input type="checkbox" className={box} checked={types.includes(i)} onChange={() => setTypes(toggle(types, i))} />{t}
                </label>
              ))}
            </div>
            <div className="relative ml-auto">
              <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-2 bg-[#f1f1f1] px-3 py-1.5 text-sm text-black">
                Xếp theo: <span>{SORTS[sort]}</span><ChevronDown className="size-4" />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full z-20 mt-1 w-56 bg-white py-1 shadow-lg">
                  {SORTS.map((s, i) => (
                    <button key={s} onClick={() => { setSort(i); setSortOpen(false); }} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#f5f5f5]">{s}</button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex">
              <button aria-label="Chế độ xem danh sách" onClick={() => setList(true)} className={cn("grid size-8 place-items-center", list ? "bg-black text-white" : "text-black")}><List className="size-4" /></button>
              <button aria-label="Chế độ xem lưới" onClick={() => setList(false)} className={cn("grid size-8 place-items-center", !list ? "bg-black text-white" : "text-black")}><Grid3x3 className="size-4" /></button>
            </div>
          </div>
          {shown.length ? (
            <div className={cn("grid gap-x-[15px] gap-y-5 lg:gap-5", list ? "md:grid-cols-2" : "grid-cols-2 md:grid-cols-3 xl:grid-cols-4")}>
              {shown.map((p) => <ProductCard key={p.id} p={p} list={list} />)}
            </div>
          ) : (
            <p className="py-6 text-center">Dữ liệu đang được cập nhật, vui lòng quay lại sau!</p>
          )}
        </div>
      </div>
    </section>
  );
}

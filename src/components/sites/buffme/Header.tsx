"use client";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Menu, Plus, Search, ShoppingCart, X } from "lucide-react";
import { site, type MenuItem } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useCart } from "./cart";

function Promo() {
  const [i, setI] = useState(0);
  const n = site.promos.length;
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % n), 4000);
    return () => clearInterval(t);
  }, [n]);
  return (
    <div className="bg-brand text-white">
      <div className="container-x flex h-[38px] items-center justify-between lg:max-w-[1000px]">
        <button aria-label="Trước" onClick={() => setI((i - 1 + n) % n)}><ChevronLeft className="size-4" /></button>
        <p className="truncate px-2 text-center text-[11px] font-semibold lg:text-sm">{site.promos[i]}</p>
        <button aria-label="Sau" onClick={() => setI((i + 1) % n)}><ChevronRight className="size-4" /></button>
      </div>
    </div>
  );
}

function DesktopItem({ m }: { m: MenuItem }) {
  return (
    <li className="group/l1 relative">
      <a href={m.href} className="flex items-center gap-1 px-[15px] py-3 text-base font-medium uppercase text-black hover:text-brand">
        {m.title}
        {m.children && <ChevronDown className="size-4" />}
      </a>
      {m.children && (
        <ul className="invisible absolute left-0 top-full z-30 min-w-[220px] bg-white py-2 opacity-0 shadow-lg transition group-hover/l1:visible group-hover/l1:opacity-100">
          {m.children.map((c) => (
            <li key={c.href} className="group/l2 relative">
              <a href={c.href} className="flex items-center justify-between px-5 py-2 text-[15px] font-normal text-[#222] hover:text-brand">
                {c.title}
                {c.children && <ChevronRight className="size-4" />}
              </a>
              {c.children && (
                <ul className="invisible absolute left-full top-0 min-w-[220px] bg-white py-2 opacity-0 shadow-lg transition group-hover/l2:visible group-hover/l2:opacity-100">
                  {c.children.map((d) => (
                    <li key={d.href}>
                      <a href={d.href} className="block px-5 py-2 text-[15px] font-normal text-[#222] hover:text-brand">{d.title}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function MobileTree({ items, depth = 0 }: { items: MenuItem[]; depth?: number }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className={cn(depth > 0 && "pl-4")}>
      {items.map((m) => (
        <li key={m.href + m.title}>
          <div className="flex items-center justify-between">
            <a href={m.href} className={cn("block flex-1 py-2.5 text-black", depth === 0 ? "font-medium uppercase" : "font-normal")}>{m.title}</a>
            {m.children && (
              <button aria-label="Mở rộng" aria-expanded={open === m.href} onClick={() => setOpen(open === m.href ? null : m.href)} className="grid size-8 place-items-center">
                <Plus className={cn("size-4 transition", open === m.href && "rotate-45")} />
              </button>
            )}
          </div>
          {m.children && open === m.href && <MobileTree items={m.children} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

export function Header() {
  const lines = useCart();
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  return (
    <header className="relative z-40 bg-white">
      <div className="hidden lg:block"><Promo /></div>
      <div className="container-x">
        <div className="grid h-[60px] grid-cols-[1fr_140px_1fr] items-center lg:h-20 lg:grid-cols-[1fr_200px_1fr]">
          <div className="flex items-center gap-3 lg:gap-0">
            <button aria-label="Menu" onClick={() => setMenu(true)} className="lg:hidden"><Menu className="size-6 text-black" /></button>
            <button onClick={() => setSearch(true)} className="flex items-center gap-2 text-[15px] font-normal text-black">
              <Search className="size-6 lg:size-5" strokeWidth={1.75} /><span className="hidden lg:inline">Tìm kiếm</span>
            </button>
          </div>
          <a href="/" title={site.name} className="mx-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo} alt={site.name} className="h-9 w-auto lg:h-10" />
          </a>
          <a href="/gio-hang.html" title="Giỏ hàng" className="ml-auto flex items-center gap-1.5 text-[15px] font-normal text-black">
            <ShoppingCart className="size-6 lg:size-5" strokeWidth={1.75} />
            <span className="hidden lg:inline">Giỏ hàng</span>
            <span className="hidden lg:inline">({count})</span>
            {count > 0 && <span className="grid size-4 place-items-center rounded-full bg-sale text-[10px] text-white lg:hidden">{count}</span>}
          </a>
        </div>
      </div>
      <div className="lg:hidden"><Promo /></div>
      <nav className="hidden lg:block">
        <ul className="flex justify-center">{site.menu.map((m) => <DesktopItem key={m.href} m={m} />)}</ul>
      </nav>

      {/* mobile drawer */}
      <div className={cn("fixed inset-0 z-50 bg-black/50 transition lg:hidden", menu ? "visible opacity-100" : "invisible opacity-0")} onClick={() => setMenu(false)} />
      <aside className={cn("fixed inset-y-0 left-0 z-50 w-[300px] max-w-[85vw] overflow-y-auto bg-white px-5 py-4 transition-transform lg:hidden", menu ? "translate-x-0" : "-translate-x-full")}>
        <div className="mb-3 flex items-center justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo} alt={site.name} className="h-8 w-auto" />
          <button aria-label="Đóng" onClick={() => setMenu(false)}><X className="size-6 text-black" /></button>
        </div>
        <MobileTree items={site.menu} />
      </aside>

      {/* search overlay */}
      {search && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setSearch(false)}>
          <form action="/san-pham.html" onClick={(e) => e.stopPropagation()} className="bg-white py-6">
            <div className="container-x flex max-w-[800px] items-center gap-2">
              <input autoFocus name="q" placeholder="Nhập từ khóa tìm kiếm..." className="form-input h-12 flex-1 text-base" />
              <button className="grid h-12 w-14 place-items-center bg-black text-white" aria-label="Tìm kiếm"><Search className="size-5" /></button>
              <button type="button" aria-label="Đóng" onClick={() => setSearch(false)} className="grid h-12 w-10 place-items-center text-black"><X className="size-6" /></button>
            </div>
          </form>
        </div>
      )}
    </header>
  );
}

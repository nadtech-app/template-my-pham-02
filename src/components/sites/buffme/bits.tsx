import { Fragment } from "react";
import { MoveRight } from "lucide-react";
import type { Crumb, Post } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <div className="bg-[#f5f5f5]">
      <ol className="container-x flex flex-wrap items-center justify-center gap-x-2 py-3 text-[13px] text-[#666]">
        {items.map((c, i) => (
          <Fragment key={c.href + i}>
            {i > 0 && <li aria-hidden>—</li>}
            <li>{i < items.length - 1 ? <a href={c.href} className="hover:text-black">{c.title}</a> : <span>{c.title}</span>}</li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}

export function MoreLink({ href, className }: { href: string; className?: string }) {
  return (
    <a href={href} className={cn("inline-flex items-center gap-1.5 bg-white px-3 py-1.5 text-[15px] font-normal uppercase text-[#333] hover:text-brand", className)}>
      Xem thêm <MoveRight className="size-4" />
    </a>
  );
}

export function NewsCard({ p, heading: H = "h3" }: { p: Post; heading?: "h3" | "h4" }) {
  const href = `/${p.slug}.html`;
  return (
    <article className="h-full">
      <a href={href} title={p.title} className="block aspect-[3/2] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition duration-500 hover:scale-105" />
      </a>
      <div className="relative px-2 pt-6 text-center">
        <p className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-white px-2.5 py-0.5 text-xs uppercase text-black">{p.category}</p>
        <H className="mb-2.5 font-title text-[22px] font-bold leading-tight text-black"><a href={href}>{p.title}</a></H>
        <p className="clamp-4 mb-2.5 text-[15px]">{p.desc}</p>
        <time dateTime={p.datetime} className="text-sm font-medium text-black">{p.date}</time>
      </div>
    </article>
  );
}
